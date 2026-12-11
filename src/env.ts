import { defineEnvVars } from "@sveltejs/kit/env";
import { building } from "$app/env";

// The build's route analysis validates env vars too, but nothing reads them then (no prerendering), so CI can build without them.
const requireNonEmpty =
  (name: string) =>
  (value: string | undefined): string => {
    if (building) {
      return value ?? "";
    }
    if (!value) {
      throw new Error(`Environment variable ${name} is missing or empty. The app cannot start without it.`);
    }
    return value;
  };

const parseCommaSeparatedList = (value: string | undefined): string[] => (value ? value.split(",") : []);

export const variables = defineEnvVars({
  DEV_ENTRA_OBJECT_ID: {
    description: "Entra object id of the user that is mocked as the Easy Auth user when developing locally",
    schema: (value: string | undefined): string | undefined => value
  },
  MASSEUTSENDELSE_API_BASE_URL: {
    description: "Base url to azf-masseutsendelse-api",
    schema: requireNonEmpty("MASSEUTSENDELSE_API_BASE_URL")
  },
  MATRIKKELPROXY_CLIENT_ID: {
    description: "Client id used to contact the Matrikkel API",
    schema: requireNonEmpty("MATRIKKELPROXY_CLIENT_ID")
  },
  EXCLUDED_OWNER_IDS: {
    description: "Comma separated list of owner ids to exclude",
    schema: parseCommaSeparatedList
  }
});
