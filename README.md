# Finance Project

Ứng dụng quản lý tài chính cá nhân tách riêng từ 2 nguồn mã:

- **Backend**: lấy nền từ `hwimae-web/backend`, sau đó rút gọn thành backend **finance-only** dùng Express + TypeScript + Prisma.
- **Frontend**: lấy nền UI từ `moniagent/frontend`, sau đó chỉnh adapter để làm việc với backend mới và **loại bỏ toàn bộ AI**.

## Phạm vi hiện tại

Finance Project hiện tập trung vào:

- Đăng ký / đăng nhập bằng JWT
- Quản lý danh mục chi tiêu
- Quản lý khoản chi
- Thiết lập ngân sách
- Nhóm tài chính và phân quyền cơ bản
- Tổng quan chi tiêu

Không bao gồm:

- AI chat
- AI advice
- Story/recommendation modules từ dự án cũ

## Cấu trúc thư mục

```text
finance-project/
  backend/   # Express + Prisma + PostgreSQL
  frontend/  # Next.js App Router
  docs/
```

## Yêu cầu môi trường

- Node.js 18+
- pnpm 9+ cho backend
- npm 10+ cho frontend
- PostgreSQL

## 1. Cài backend

```powershell
pnpm --dir backend install
Copy-Item backend/.env.example backend/.env
```

Cập nhật `backend/.env` với giá trị thật của bạn.

### Biến môi trường backend

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/finance_project?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

### Tạo Prisma Client và migration

```powershell
pnpm --dir backend prisma:generate
pnpm --dir backend prisma:migrate -- --name init-finance-project
```

### Chạy backend

```powershell
pnpm --dir backend dev
```

Backend mặc định chạy tại `http://localhost:4000`.

## 2. Cài frontend

```powershell
npm --prefix frontend install
Copy-Item frontend/.env.example frontend/.env.local
```

### Biến môi trường frontend

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Chạy frontend

```powershell
npm --prefix frontend run dev
```

Frontend mặc định chạy tại `http://localhost:3000`.

## 3. Lệnh kiểm tra nhanh

### Backend

```powershell
pnpm --dir backend typecheck
pnpm --dir backend build
pnpm --dir backend test
```

### Frontend

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Lưu ý triển khai

- Backend trả auth token qua `accessToken`; frontend đã có adapter chuyển về shape phù hợp cho UI.
- Frontend gọi API vào các route `/auth/*` và `/finance/*`.
- Tài khoản đăng ký mới trong project này được kích hoạt ngay để phù hợp với bài toán tài chính cá nhân.
- Project này được tạo mới từ mã nguồn gốc, nhưng **không sửa trực tiếp** repo nguồn.
