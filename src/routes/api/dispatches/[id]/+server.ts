import { AppError } from "#lib/errors/AppError.ts";
import { getDispatchById, updateDispatch } from "#lib/server/api/dispatches.ts";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async (event) => {
  try {
    const dispatch = await getDispatchById(event, event.params.id);
    return Response.json(dispatch);
  } catch (err) {
    const appError = err instanceof AppError ? err : new AppError("Kunne ikke laste utsendelse", err instanceof Error ? err.message : undefined);
    return Response.json({ title: appError.title, message: appError.message }, { status: 502 });
  }
};

export const PUT: RequestHandler = async (event) => {
  const dispatch = await event.request.json();

  try {
    await updateDispatch(event, { ...dispatch, _id: event.params.id });
    return Response.json({ ok: true });
  } catch (err) {
    const appError = err instanceof AppError ? err : new AppError("Kunne ikke oppdatere utsendelse", err instanceof Error ? err.message : undefined);
    return Response.json({ title: appError.title, message: appError.message }, { status: 502 });
  }
};
