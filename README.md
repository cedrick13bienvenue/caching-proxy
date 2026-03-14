# Caching Proxy

A CLI tool that starts a caching proxy server. It forwards requests to an origin server and caches the responses. Subsequent identical requests are served from cache instead of hitting the origin again.

## Installation

```bash
npm install
npm run build
npm link   # optional: makes `caching-proxy` available globally
```

## Usage

### Start the proxy server

```bash
caching-proxy --port <number> --origin <url>
```

**Example:**

```bash
caching-proxy --port 3000 --origin http://dummyjson.com
```

The proxy will start on `http://localhost:3000` and forward all requests to `http://dummyjson.com`.

```bash
# First request — fetched from origin
curl http://localhost:3000/products
# X-Cache: MISS

# Second request — served from cache
curl http://localhost:3000/products
# X-Cache: HIT
```

### Clear the cache

```bash
caching-proxy --clear-cache
```

This deletes the `.cache/responses.json` file on disk.

## Cache Headers

Every response includes an `X-Cache` header indicating where the response came from:

| Header Value | Meaning |
|---|---|
| `X-Cache: HIT` | Response was served from cache |
| `X-Cache: MISS` | Response was fetched from the origin server |

## How It Works

1. A request comes in to the proxy.
2. The proxy generates a cache key from the HTTP method + URL.
3. If a cached response exists on disk, it is returned immediately with `X-Cache: HIT`.
4. Otherwise the request is forwarded to the origin server, the response is cached to `.cache/responses.json`, and returned with `X-Cache: MISS`.
5. Hop-by-hop headers (`transfer-encoding`, `connection`, etc.) are stripped before caching and forwarding.

## Project Structure

```
src/
  bin/caching-proxy.ts   # CLI entry point
  cli.ts                 # Argument parsing (minimist)
  server.ts              # HTTP proxy server
  forwarder.ts           # Forwards requests to the origin
  cache.ts               # File-based cache store
  cacheKey.ts            # Cache key generation
  headers.ts             # Hop-by-hop header filtering
  xCache.ts              # X-Cache header helper
  logger.ts              # Per-request console logging
dist/                    # Compiled JavaScript output
```

## Scripts

| Command | Description |
|---|---|
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run dev` | Run directly with `ts-node` (no build needed) |
| `npm start` | Run the compiled output |
