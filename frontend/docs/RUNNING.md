# Setup and Run Finance Project Frontend

Tài liệu này mô tả cách cài đặt và chạy ứng dụng frontend của Finance Project.

## Yêu cầu

- Node.js 18 trở lên
- npm
- Backend Express của Finance Project đang chạy tại `http://localhost:4000`

## Cài đặt

1. Di chuyển vào thư mục frontend:
   ```bash
   cd frontend
   ```

2. Cài dependencies:
   ```bash
   npm install
   ```

## Cấu hình

Mặc định frontend gọi API tại `http://localhost:4000`.

Nếu cần đổi URL backend, tạo file `.env.local` trong thư mục `frontend`:

```bash
NEXT_PUBLIC_API_URL=http://your-backend-url:4000
```

## Chạy môi trường phát triển

```bash
npm run dev
```

Ứng dụng sẽ chạy tại [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run build
npm run start
```

## Cấu trúc chính

- `src/app`: các route App Router
- `src/components`: các UI component tái sử dụng
- `src/lib/api`: adapter gọi API `/auth/*` và `/finance/*`
- `src/lib/auth.ts`: lưu access token ở client

## Lỗi thường gặp

### Không chạy được `next` hoặc `eslint`
Hãy chắc chắn đã chạy `npm install` trong thư mục `frontend`.

### Frontend không gọi được backend
1. Kiểm tra backend đã chạy chưa.
2. Kiểm tra `NEXT_PUBLIC_API_URL` trong `.env.local`.
3. Kiểm tra cấu hình CORS của backend nếu bạn đổi domain hoặc port.
