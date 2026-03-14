import minimist from 'minimist';

export interface CliArgs {
  port: number | null;
  origin: string | null;
  clearCache: boolean;
}

export function parseArgs(argv: string[]): CliArgs {
  const parsed = minimist(argv, {
    string: ['origin', 'port'],
    boolean: ['clear-cache'],
    alias: { p: 'port', o: 'origin' },
  });

  const rawPort = parsed['port'];
  const port = rawPort !== undefined && rawPort !== '' ? parseInt(rawPort, 10) : null;

  return {
    port: port !== null && !isNaN(port) ? port : null,
    origin: parsed['origin'] ?? null,
    clearCache: parsed['clear-cache'] ?? false,
  };
}
