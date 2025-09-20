import fs from 'fs';
import path from 'path';
import winston from 'winston';
import expressWinston from 'express-winston';
import 'winston-daily-rotate-file';

const logsDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

const jsonFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
);

export const requestLogger = expressWinston.logger({
    transports: [
        new winston.transports.File({ filename: path.join(logsDir, 'requests.log'), level: 'info' }),
    ],
    format: jsonFormat,
    meta: true,
    msg: '{{req.method}} {{req.url}} {{res.statusCode}} – {{res.responseTime}}ms',
    expressFormat: false,
    colorize: false,
});

const transport = new winston.transports.DailyRotateFile({
    dirname: logsDir,
    filename: 'error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxFiles: '14d',
    level: 'error',
});

export const errorLogger = expressWinston.errorLogger({
    transports: [transport],
    format: jsonFormat,
});
