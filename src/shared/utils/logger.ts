const SENSITIVE_KEYS = new Set([
  'password',
  'otp',
  'token',
  'accesstoken',
  'refreshtoken',
  'authorization',
  'secret',
  'apikey',
  'pin',
]);

export function redactSensitive(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(redactSensitive);
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEYS.has(key.toLowerCase())) {
        out[key] = '[REDACTED]';
      } else {
        out[key] = redactSensitive(val);
      }
    }
    return out;
  }
  return value;
}

export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

export class Logger {
  constructor(private readonly context: string) {}

  private log(level: LogLevel, message: string, meta?: unknown): void {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level}] [${this.context}]`;
    if (meta !== undefined) {
      const safeMeta = redactSensitive(meta);
      console.log(`${prefix} ${message}`, JSON.stringify(safeMeta));
    } else {
      console.log(`${prefix} ${message}`);
    }
  }

  info(message: string, meta?: unknown): void {
    this.log('INFO', message, meta);
  }

  warn(message: string, meta?: unknown): void {
    this.log('WARN', message, meta);
  }

  error(message: string, meta?: unknown): void {
    this.log('ERROR', message, meta);
  }

  debug(message: string, meta?: unknown): void {
    if (process.env.DEBUG === 'true') {
      this.log('DEBUG', message, meta);
    }
  }
}
