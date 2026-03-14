#!/usr/bin/env node

import { parseArgs } from '../cli';
import { startServer } from '../server';
import { clearCache } from '../cache';

const args = parseArgs(process.argv.slice(2));

if (args.clearCache) {
  clearCache();
  console.log('Cache cleared.');
  process.exit(0);
}

if (!args.port || !args.origin) {
  console.error('Usage: caching-proxy --port <number> --origin <url>');
  console.error('       caching-proxy --clear-cache');
  process.exit(1);
}

startServer(args.port, args.origin);
