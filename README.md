# Dự Án Cho Vui

Khung dự án khởi tạo gồm backend Node.js (Express + TypeScript) và frontend React (Vite + TypeScript).

## Cấu trúc thư mục

- `backend/`: Máy chủ API Node.js Express TypeScript, cung cấp endpoint kiểm tra trạng thái `GET /api/health`.
- `frontend/`: Ứng dụng React Vite TypeScript, cấu hình `base: './'` và proxy `/api` sang backend.
- `.env.example`: Mẫu biến môi trường cục bộ.

## Hướng dẫn chạy

### 1. Cài đặt phụ thuộc

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Chạy môi trường phát triển

Mở hai cửa sổ terminal:

```bash
# Terminal 1: Backend (mặc định cổng 3001)
cd backend && npm run dev

# Terminal 2: Frontend (Vite dev server)
cd frontend && npm run dev
```

### 3. Biên dịch và build

```bash
cd backend && npm run typecheck && npm run build
cd ../frontend && npm run typecheck && npm run build
```
