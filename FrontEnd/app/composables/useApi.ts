import type { NitroFetchOptions, NitroFetchRequest } from "nitropack";

export const useApi = () => {
  const runtimeConfig = useRuntimeConfig();
  const rawBaseUrl = runtimeConfig.public.protocolsApiUrl as string | undefined;

  if (!rawBaseUrl) {
    throw new Error("protocolsApiUrl is not defined in runtimeConfig");
  }

  const baseUrl = rawBaseUrl.replace(/\/+$/, "") + "/";

  const customFetch = async <T>(
    url: string,
    options?: NitroFetchOptions<NitroFetchRequest>
  ) => {
    return await $fetch<T>(baseUrl + url, {
      ...options,
    });
  };

  return { customFetch };
};