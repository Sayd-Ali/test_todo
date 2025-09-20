import { Request, Response, NextFunction } from 'express';
import HTTP_STATUS from '../constants/httpStatus';

export default function errorHandler(
    err: any,
    _req: Request,
    res: Response,
    next: NextFunction
) {

  if (res.headersSent) return next(err);

  const status = Number(err?.statusCode) || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = typeof err?.message === 'string' ? err.message : 'Internal Server Error';

  res.status(status).json({ message });
}
