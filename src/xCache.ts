import { IncomingHttpHeaders } from 'http';

export type CacheStatus = 'HIT' | 'MISS';

export function withXCache(
  headers: IncomingHttpHeaders,
  status: CacheStatus
): IncomingHttpHeaders {
  return { ...headers, 'x-cache': status };
}
