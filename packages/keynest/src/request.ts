const apiUrl = "https://api-keynest.devclubxnst.com";

// Calls the Keynest API and returns the "data" of its { message, data } reply.
export async function requestData<T>(
  path: string,
  options: RequestInit,
  failure: string,
): Promise<T> {
  const url = `${apiUrl}${path}`;
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error(`${failure}: could not reach ${url}`, { cause: error });
  }

  // A server that is down usually answers with an HTML page instead of JSON.
  const body = (await response.json().catch(() => null)) as {
    message?: string;
    data?: T | null;
  } | null;

  if (!response.ok || !body?.data) {
    const reason = body?.message ?? `HTTP ${response.status} from ${url}`;
    throw new Error(`${failure}: ${reason}`);
  }

  return body.data;
}
