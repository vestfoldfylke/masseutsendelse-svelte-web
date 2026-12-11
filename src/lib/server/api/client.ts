import type { RequestEvent } from "@sveltejs/kit";
import { logger } from "@vestfoldfylke/loglady";
import { AppError } from "#lib/errors/AppError.ts";
import { getAccessTokenValue } from "#lib/server/auth.ts";
import { getMasseutsendelseApiBaseUrl } from "#lib/server/config.ts";
import type { ApiErrorBody } from "#lib/types/api.types.ts";
import { dev } from "$app/env";

type ApiRequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
};

/**
 * Authenticated fetch against the masseutsendelse backend API, using the signed-in user's
 * Easy-Auth-forwarded access token value (see src/lib/server/auth.ts).
 */
export const callApi = async <T>(event: RequestEvent, path: string, options: ApiRequestOptions = {}): Promise<T> => {
  const accessTokenValue: string | null = await getAccessTokenValue(event);
  if (!accessTokenValue && !dev) {
    throw new AppError("Ikke innlogget", "Fant ingen gyldig tilgang for den innloggede brukeren");
  }

  const headers: HeadersInit = !dev ? { authorization: `Bearer ${accessTokenValue}` } : {};
  if (options.body !== undefined) {
    headers["content-type"] = "application/json";
  }

  const url: string = `${getMasseutsendelseApiBaseUrl()}/${path}`;
  const response: Response = await event.fetch(url, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    const errorBody: ApiErrorBody | undefined = await response.json().catch(() => undefined);
    const title: string = errorBody?.error?.title ?? errorBody?.title ?? "Feil ved kall til API";
    const message: string = errorBody?.error?.message ?? errorBody?.message ?? `${path} svarte med status ${response.status}`;
    logger.error("Failed when calling {Url}. Status: {Status}. StatusText: {StatusText}. Title: {Title}. Message: {Message}.", url, response.status, response.statusText, title, message);
    throw new AppError(title, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
