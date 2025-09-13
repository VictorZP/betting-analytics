import { Request, Response, NextFunction } from 'express';
import { notionConfig } from '../config/notion.config';

export const notionAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!notionConfig.apiKey) {
    return res.status(500).json({ error: 'Notion API key is not configured' });
  }
  next();
};