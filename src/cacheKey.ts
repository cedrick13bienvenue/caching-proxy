import { IncomingMessage } from 'http';

export function buildCacheKey(req: IncomingMessage): string {
  const method = req.method?.toUpperCase() ?? 'GET';
  const url = req.url ?? '/';
  return `${method}:${url}`;
}
