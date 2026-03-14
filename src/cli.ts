import minimist from 'minimist';

export interface CliArgs {
  port: number | null;
  origin: string | null;
  clearCache: boolean;
}

export function parseArgs(argv: string[]): CliArgs {
  const parsed = minimist(argv, {
    string: ['origin'],
    number: ['port'],
    boolean: ['clear-cache'],
    alias: { p: 'port', o: 'origin' },
  });

  return {
    port: parsed['port'] ?? null,
    origin: parsed['origin'] ?? null,
    clearCache: parsed['clear-cache'] ?? false,
  };
}
