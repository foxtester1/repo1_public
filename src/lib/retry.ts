export async function retry<T>(fn: () => Promise<T>, attempts = 3, baseMs = 500): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i += 1) {
    try { return await fn(); } catch (error) { lastError = error; await new Promise((r) => setTimeout(r, baseMs * 2 ** i)); }
  }
  throw lastError;
}
