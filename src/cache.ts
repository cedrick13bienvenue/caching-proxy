import fs from 'fs';
import path from 'path';
import { IncomingHttpHeaders } from 'http';

export interface CachedResponse {
  statusCode: number;
  headers: IncomingHttpHeaders;
  body: Buffer;
}

interface PersistedEntry {
  statusCode: number;
  headers: IncomingHttpHeaders;
  body: string; // base64-encoded
}

const CACHE_DIR = path.join(process.cwd(), '.cache');
const CACHE_FILE = path.join(CACHE_DIR, 'responses.json');

function loadStore(): Map<string, PersistedEntry> {
  try {
    const raw = fs.readFileSync(CACHE_FILE, 'utf-8');
    const obj = JSON.parse(raw) as Record<string, PersistedEntry>;
    return new Map(Object.entries(obj));
  } catch {
    return new Map();
  }
}

function saveStore(store: Map<string, PersistedEntry>): void {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const obj = Object.fromEntries(store.entries());
  fs.writeFileSync(CACHE_FILE, JSON.stringify(obj, null, 2), 'utf-8');
}

export function get(key: string): CachedResponse | undefined {
  const store = loadStore();
  const entry = store.get(key);
  if (!entry) return undefined;
  return { ...entry, body: Buffer.from(entry.body, 'base64') };
}

export function set(key: string, value: CachedResponse): void {
  const store = loadStore();
  store.set(key, { ...value, body: value.body.toString('base64') });
  saveStore(store);
}

export function clearCache(): void {
  try {
    fs.unlinkSync(CACHE_FILE);
  } catch {
    // cache file didn't exist — nothing to do
  }
}
