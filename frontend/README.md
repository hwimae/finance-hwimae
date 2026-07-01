# Finance Project Frontend

Frontend của Finance Project được xây dựng bằng Next.js App Router.

## Mục tiêu

- Đăng nhập / đăng ký
- Hiển thị tổng quan chi tiêu
- Xem danh mục chi tiêu
- Thiết lập ngân sách
- Làm việc với backend Express tại `/auth/*` và `/finance/*`

## Cài đặt

```bash
npm install
cp .env.example .env.local
```

Trên PowerShell:

```powershell
npm install
Copy-Item .env.example .env.local
```

## Biến môi trường

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Chạy môi trường phát triển

```bash
npm run dev
```

## Build production

```bash
npm run build
npm run start
```

## Kiểm tra chất lượng

```bash
npm run lint
npm run build
```

## Ghi chú

- Frontend này được tách từ UI của `moniagent`, sau đó đã bỏ toàn bộ flow AI.
- Access token được lưu ở client qua `src/lib/auth.ts`.
- API adapter nằm trong `src/lib/api/` và có nhiệm vụ normalize dữ liệu backend về shape UI cần dùng.
