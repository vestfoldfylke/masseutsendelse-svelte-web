import { EXCLUDED_OWNER_IDS, MASSEUTSENDELSE_API_BASE_URL, MATRIKKELPROXY_CLIENT_ID } from "$app/env/private";

export const getMasseutsendelseApiBaseUrl = (): string => MASSEUTSENDELSE_API_BASE_URL;

export const getMatrikkelProxyClientId = (): string => MATRIKKELPROXY_CLIENT_ID;

export const getExcludedOwnerIds = (): string[] => EXCLUDED_OWNER_IDS;
