import http, { IncomingMessage, ServerResponse } from 'http';
import { buildCacheKey } from './cacheKey';
import { get, set } from './cache';
import { forwardRequest } from './forwarder';
import { withXCache } from './xCache';
import { logRequest } from './logger';

export function startServer(port: number, origin: string): void {
  const server = http.createServer(
    async (req: IncomingMessage, res: ServerResponse) => {
      const key = buildCacheKey(req);
      const cached = get(key);

      if (cached) {
        logRequest(req.method ?? 'GET', req.url ?? '/', cached.statusCode, 'HIT');
        res.writeHead(cached.statusCode, withXCache(cached.headers, 'HIT'));
        res.end(cached.body);
        return;
      }

      try {
        const upstream = await forwardRequest(origin, req);
        set(key, upstream);
        logRequest(req.method ?? 'GET', req.url ?? '/', upstream.statusCode, 'MISS');
        res.writeHead(upstream.statusCode, withXCache(upstream.headers, 'MISS'));
        res.end(upstream.body);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        res.writeHead(502, { 'Content-Type': 'text/plain' });
        res.end(`Bad Gateway: ${message}`);
      }
    }
  );

  server.listen(port, () => {
    console.log(`Caching proxy running on http://localhost:${port}`);
    console.log(`Forwarding requests to: ${origin}`);
  });
}
