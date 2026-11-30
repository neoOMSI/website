export const DEFAULT_FETCH_TIMEOUT_MS = 5000;

export interface FetchOptions {
  origin?: string;
  signal?: AbortSignal;
}

export function parseFetchArgs(
  originOrOptions?: string | FetchOptions,
  signal?: AbortSignal,
): FetchOptions {
  if (typeof originOrOptions === "object" && originOrOptions !== null) {
    return {
      origin: originOrOptions.origin,
      signal: originOrOptions.signal ?? signal,
    };
  }
  return { origin: originOrOptions, signal };
}

export function isAbortError(err: unknown): boolean {
  return err instanceof Error && err.name === "AbortError";
}

export function fetchWithTimeout(
  input: string,
  init: RequestInit = {},
  timeoutMs = DEFAULT_FETCH_TIMEOUT_MS,
): Promise<Response> {
  return fetch(input, {
    ...init,
    signal: init.signal ?? AbortSignal.timeout(timeoutMs),
  });
}

export function respondHeadOrGet(
  request: Request,
  body: BodyInit | null,
  init: ResponseInit = {},
): Response {
  return new Response(request.method === "HEAD" ? null : body, init);
}

export function methodNotAllowed(): Response {
  return new Response(null, {
    status: 405,
    headers: { Allow: "GET, HEAD" },
  });
}
