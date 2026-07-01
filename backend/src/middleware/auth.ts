import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { AuthUser } from '../auth/auth.schema';
import type { BackendDeps } from '../dependencies';
import { forbidden, unauthorized } from '../errors';

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export function requireAuth<
  P = Record<string, string>,
  ResBody = unknown,
  ReqBody = unknown,
  ReqQuery = unknown,
  Locals extends Record<string, any> = Record<string, any>,
>(deps: Pick<BackendDeps, 'prisma' | 'tokenService'>): RequestHandler<P, ResBody, ReqBody, ReqQuery, Locals> {
  return async (req: Request<P, ResBody, ReqBody, ReqQuery, Locals>, _res: Response, next: NextFunction) => {
    const header = req.header('authorization');
    const [scheme, credentials] = header?.split(' ') ?? [];
    const token = scheme?.toLowerCase() === 'bearer' ? credentials : undefined;
    if (!token) {
      next(unauthorized('Unauthorized'));
      return;
    }

    let payload;
    try {
      payload = deps.tokenService.verifyAccessToken(token);
    } catch {
      next(unauthorized('Unauthorized'));
      return;
    }

    try {
      const user = await deps.prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, email: true, name: true, role: true, status: true },
      });
      if (!user || user.status !== 'APPROVED') {
        next(unauthorized('Unauthorized'));
        return;
      }

      req.user = { id: user.id, email: user.email, name: user.name, role: user.role, status: user.status };
      next();
    } catch (error) {
      next(error);
    }
  };
}

export function requireAdmin(): RequestHandler {
  return (req, _res, next) => {
    if (!req.user || req.user.status !== 'APPROVED' || req.user.role !== 'ADMIN') {
      next(forbidden('Admin access required'));
      return;
    }

    next();
  };
}
