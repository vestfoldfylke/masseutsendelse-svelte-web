import { AppError } from "#lib/errors/AppError.ts";
import type { ApiErrorBody } from "#lib/types/api.types.ts";

export const clientApiFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response: Response = await fetch(path, init);

  if (!response.ok) {
    const errorBody: ApiErrorBody | undefined = await response.json().catch(() => undefined);
    throw new AppError(
      errorBody?.error?.title ?? errorBody?.title ?? "Feil ved kall til clientApiFetch",
      errorBody?.error?.message ?? errorBody?.message ?? `${path} svarte med status ${response.status}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
