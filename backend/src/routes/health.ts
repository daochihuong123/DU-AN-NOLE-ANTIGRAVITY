import { Router } from 'express';
import type { Request, Response } from 'express';

export const healthRouter = Router();

/** Trả về trạng thái hoạt động của máy chủ backend. */
healthRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    project: 'Dự Án Cho Vui',
    timestamp: new Date().toISOString(),
  });
});
