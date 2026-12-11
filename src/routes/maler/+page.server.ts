import { error } from "@sveltejs/kit";
import { AppError } from "#lib/errors/AppError.ts";
import { getTemplates } from "#lib/server/api/templates.ts";
import type { Template } from "#lib/types/template.types.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (event) => {
  try {
    const templates: Template[] = await getTemplates(event);
    return { templates };
  } catch (err) {
    const appError = err instanceof AppError ? err : new AppError("Kunne ikke laste maler");
    return error(502, appError.message ?? appError.title);
  }
};
