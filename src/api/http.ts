export async function http<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${import.meta.env.VITE_API_ORIGIN}${endpoint}`, {
    ...options,
    headers: {
      "content-type": "application/json",
    },
  });

  if (!res.ok) {
    const message = await safeErrorMessage(res);
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

async function safeErrorMessage(res: Response) {
  try {
    const data = await res.json();
    return data?.message || res.statusText;
  } catch {
    return res.statusText;
  }
}
