import { AppError } from "#lib/errors/AppError.ts";
import { updateTemplate } from "#lib/server/api/templates.ts";
import type { RequestHandler } from "./$types";

export const PUT: RequestHandler = async (event) => {
  const template = await event.request.json();

  try {
    await updateTemplate(event, { ...template, _id: event.params.id });
    return Response.json({ ok: true });
  } catch (err) {
    const appError = err instanceof AppError ? err : new AppError("Kunne ikke oppdatere mal", err instanceof Error ? err.message : undefined);
    return Response.json({ title: appError.title, message: appError.message }, { status: 502 });
  }
};
