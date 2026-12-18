import type { Client } from "@urql/core";
import type { ResultOf, VariablesOf } from "@graphql-typed-document-node/core";
import { getOperationAST, type DocumentNode } from "graphql";
import { createFairuClient } from "./client/FairuClient";
import type { FairuClientConfig } from "./client/config";
import { FairuError } from "./errors";
import { apiDocuments, apiInvalidationTypenames } from "./api-documents";
export { apiDocuments } from "./api-documents";

export type ApiOperationName = keyof typeof apiDocuments;
export type ApiVariables<Name extends ApiOperationName> = VariablesOf<
  (typeof apiDocuments)[Name]
>;
export type ApiResult<Name extends ApiOperationName> = ResultOf<
  (typeof apiDocuments)[Name]
>;

/** Complete typed API surface. The server continues to enforce workspace permissions. */
export class ApiOperations {
  constructor(private readonly client: Client) {}

  async execute<Name extends ApiOperationName>(
    name: Name,
    variables: ApiVariables<Name>,
  ): Promise<ApiResult<Name>> {
    const document: DocumentNode = apiDocuments[name];
    // Conservative invalidation also covers Boolean/scalar mutation results.
    const context = {
      additionalTypenames:
        getOperationAST(document)?.operation === "mutation"
          ? [...apiInvalidationTypenames]
          : ["FairuSdkRead"],
    };
    const result =
      getOperationAST(document)?.operation === "mutation"
        ? await this.client
            .mutation<
              ApiResult<Name>,
              ApiVariables<Name>
            >(document, variables, context)
            .toPromise()
        : await this.client
            .query<
              ApiResult<Name>,
              ApiVariables<Name>
            >(document, variables, context)
            .toPromise();
    if (result.error) throw FairuError.fromCombinedError(result.error);
    if (!result.data) throw new FairuError("The API returned no data.");
    return result.data as ApiResult<Name>;
  }
}

export function createApiClient(config: FairuClientConfig = {}): ApiOperations {
  return new ApiOperations(createFairuClient(config));
}
