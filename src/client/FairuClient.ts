import {
  Client,
  fetchExchange,
  cacheExchange,
  type Exchange,
  type OperationResult,
  mapExchange,
} from "@urql/core";
import { DEFAULT_CONFIG, type FairuClientConfig } from "./config";
import { FairuError } from "../errors";

/**
 * Create an error handling exchange.
 */
function createErrorExchange(onError?: (error: Error) => void): Exchange {
  return mapExchange({
    onResult: (result: OperationResult) => {
      if (result.error && onError) {
        const fairuError = FairuError.fromCombinedError(result.error);
        onError(fairuError);
      }
      return result;
    },
  });
}

/**
 * Create a urql client configured for the Fairu GraphQL API.
 */
export function createFairuClient(config: FairuClientConfig = {}): Client {
  const url = config.url ?? DEFAULT_CONFIG.url;
  const cacheConfig = { ...DEFAULT_CONFIG.cache, ...config.cache };

  const exchanges: Exchange[] = [];

  // Cache exchange (if enabled)
  if (cacheConfig.enabled) {
    exchanges.push(cacheExchange);
  }

  // Error exchange
  if (config.onError) {
    exchanges.push(createErrorExchange(config.onError));
  }

  // Fetch exchange (must be last)
  exchanges.push(fetchExchange);

  return new Client({
    url,
    fetch:
      config.token || config.getToken
        ? async (input, options) => {
            const token = config.token || (await config.getToken?.());
            const headers = new Headers(options?.headers);
            if (token) headers.set("Authorization", `Bearer ${token}`);
            return fetch(input, { ...options, headers });
          }
        : undefined,
    exchanges,
    requestPolicy: "cache-first",
  });
}

export type { Client };
