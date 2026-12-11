import type { RequestEvent } from "@sveltejs/kit";
import { removeKeys } from "#lib/objectUtils.ts";
import type { Template } from "#lib/types/template.types.ts";
import { callApi } from "./client";

const TEMPLATE_CREATE_ONLY_KEYS: string[] = ["createdTimestamp", "createdBy", "createdById", "createdByDepartment", "modifiedTimestamp", "modifiedBy", "modifiedById", "modifiedByDepartment"];

const TEMPLATE_UPDATE_ONLY_KEYS: string[] = [
  "createdTimestamp",
  "createdBy",
  "createdById",
  "modifiedTimestamp",
  "modifiedBy",
  "modifiedById",
  "createdTimestampReadable",
  "modifiedTimestampReadable"
];

export const getTemplates = (event: RequestEvent): Promise<Template[]> => callApi<Template[]>(event, "templates");

export const createTemplate = (event: RequestEvent, template: Template): Promise<void> => callApi<void>(event, "templates", { method: "POST", body: removeKeys(template, TEMPLATE_CREATE_ONLY_KEYS) });

export const updateTemplate = (event: RequestEvent, template: Template & { _id: string }): Promise<void> =>
  callApi<void>(event, `templates/${template._id}`, { method: "PUT", body: removeKeys(template, TEMPLATE_UPDATE_ONLY_KEYS) });
