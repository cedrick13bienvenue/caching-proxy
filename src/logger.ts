import { CacheStatus } from './xCache';

export function logRequest(
  method: string,
  url: string,
  statusCode: number,
  cacheStatus: CacheStatus
): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${method} ${url} -> ${statusCode} (${cacheStatus})`);
}
