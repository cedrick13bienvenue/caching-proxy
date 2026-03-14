import { IncomingHttpHeaders } from 'http';

export interface CachedResponse {
  statusCode: number;
  headers: IncomingHttpHeaders;
  body: Buffer;
}

const store = new Map<string, CachedResponse>();

export function get(key: string): CachedResponse | undefined {
  return store.get(key);
}

export function set(key: string, value: CachedResponse): void {
  store.set(key, value);
}

export function clearCache(): void {
  store.clear();
}
