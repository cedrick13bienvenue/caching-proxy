import http, { IncomingMessage } from 'http';
import https from 'https';
import { URL } from 'url';
import { CachedResponse } from './cache';
import { filterHeaders } from './headers';

export function forwardRequest(
  origin: string,
  req: IncomingMessage
): Promise<CachedResponse> {
  return new Promise((resolve, reject) => {
    const targetUrl = new URL((req.url ?? '/'), origin);
    const isHttps = targetUrl.protocol === 'https:';
    const transport = isHttps ? https : http;

    const options: http.RequestOptions = {
      hostname: targetUrl.hostname,
      port: targetUrl.port || (isHttps ? 443 : 80),
      path: targetUrl.pathname + targetUrl.search,
      method: req.method,
      headers: req.headers,
    };

    const proxyReq = transport.request(options, (proxyRes) => {
      const chunks: Buffer[] = [];

      proxyRes.on('data', (chunk: Buffer) => chunks.push(chunk));
      proxyRes.on('end', () => {
        resolve({
          statusCode: proxyRes.statusCode ?? 200,
          headers: filterHeaders(proxyRes.headers),
          body: Buffer.concat(chunks),
        });
      });
    });

    proxyReq.on('error', reject);

    req.pipe(proxyReq);
  });
}
