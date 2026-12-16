export interface WaitUntilOptions {
  timeoutMs?: number;
  intervalMs?: number;
  message?: string;
}

export async function waitUntil<T>(
  condition: () => Promise<T | null | undefined | false>,
  options: WaitUntilOptions = {}
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? 15_000;
  const intervalMs = options.intervalMs ?? 500;
  const deadline = Date.now() + timeoutMs;
  let lastError: unknown;

  while (Date.now() < deadline) {
    try {
      const result = await condition();
      if (result) {
        return result;
      }
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  const suffix = lastError instanceof Error ? ` (last error: ${lastError.message})` : '';
  throw new Error(options.message ?? `Condition not met within ${timeoutMs}ms${suffix}`);
}
