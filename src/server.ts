import http, { IncomingMessage, ServerResponse } from 'http';
import { buildCacheKey } from './cacheKey';
import { get, set } from './cache';
import { forwardRequest } from './forwarder';

export function startServer(port: number, origin: string): void {
  const server = http.createServer(
    async (req: IncomingMessage, res: ServerResponse) => {
      const key = buildCacheKey(req);
      const cached = get(key);

      if (cached) {
        res.writeHead(cached.statusCode, {
          ...cached.headers,
          'X-Cache': 'HIT',
        });
        res.end(cached.body);
        return;
      }

      const upstream = await forwardRequest(origin, req);
      set(key, upstream);

      res.writeHead(upstream.statusCode, {
        ...upstream.headers,
        'X-Cache': 'MISS',
      });
      res.end(upstream.body);
    }
  );

  server.listen(port, () => {
    console.log(`Caching proxy running on http://localhost:${port}`);
    console.log(`Forwarding requests to: ${origin}`);
  });
}
