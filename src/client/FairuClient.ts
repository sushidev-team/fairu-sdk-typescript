import {
  Client,
  fetchExchange,
  cacheExchange,
  type Exchange,
  type OperationResult,
  mapExchange,
  makeOperation,
  type OperationContext,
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

  // Authenticate the selected transport, including operation-specific fetch overrides.
  if (config.token || config.getToken) {
    type Transport = NonNullable<OperationContext["fetch"]>;
    const wrappers = new WeakMap<Transport, Transport>();
    const authenticate = (transport: Transport): Transport => {
      const previous = wrappers.get(transport);
      if (previous) return previous;
      const wrapped: Transport = async (input, options) => {
        const token = config.token || (await config.getToken?.());
        const headers = new Headers(options?.headers);
        if (token) headers.set("Authorization", `Bearer ${token}`);
        return transport(input, { ...options, headers });
      };
      wrappers.set(transport, wrapped);
      wrappers.set(wrapped, wrapped);
      return wrapped;
    };
    exchanges.push(
      mapExchange({
        onOperation: (operation) =>
          operation.kind === "teardown"
            ? operation
            : makeOperation(operation.kind, operation, {
                ...operation.context,
                fetch: authenticate(operation.context.fetch ?? fetch),
              }),
      }),
    );
  }

  // Fetch exchange (must be last)
  exchanges.push(fetchExchange);

  return new Client({
    url,
    exchanges,
    requestPolicy: "cache-first",
  });
}

export type { Client };
