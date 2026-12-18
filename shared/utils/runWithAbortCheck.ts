// Выполняет operation, с проверкой прерывания, выкидывает исключение, если прервана до или после operation
export async function runWithAbortCheck<T>(operation: () => Promise<T>, signal?: AbortSignal): Promise<T> {
  signal?.throwIfAborted();

  const result = await operation();

  signal?.throwIfAborted();

  return result;
}