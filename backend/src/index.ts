import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createApp } from './app.ts';

/** Nạp biến môi trường từ tệp .env ở thư mục dự án nếu tồn tại. */
function loadLocalEnv(): void {
  const candidates = [resolve(process.cwd(), '.env'), resolve(process.cwd(), '..', '.env')];
  const envPath = candidates.find((candidate) => existsSync(candidate));
  if (!envPath) return;
  process.loadEnvFile(envPath);
}

/** Xác định cổng hợp lệ từ biến môi trường hoặc trả về cổng mặc định. */
function resolvePort(rawPort: string | undefined, fallback = 3001): number {
  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) return fallback;
  return parsed;
}

loadLocalEnv();

const port = resolvePort(process.env.PORT);
const app = createApp();
const server = app.listen(port, () => {
  console.log(`Máy chủ backend Dự Án Cho Vui đang chạy tại http://localhost:${port}`);
});

function shutdown(): void {
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
