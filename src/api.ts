import type { Client } from "@urql/core";
import type { ResultOf, VariablesOf } from "@graphql-typed-document-node/core";
import type { DocumentNode } from "graphql";
import operations from "../schema/operations.json";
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

export interface ApiDescriptor {
  kind: string;
  field: string;
  operationName: string;
  args: Record<string, string>;
  required: string[];
  selection: string;
}

const writeTypes = [...apiInvalidationTypenames];
const readTypes = ["FairuSdkRead"];

/** Complete typed API surface. The server continues to enforce workspace permissions. */
export class ApiOperations {
  constructor(private readonly client: Client) {}

  /** Search the local catalog without a network request. */
  static discover(term = "", includeMutations = false): ApiDescriptor[] {
    const search = term.toLowerCase();
    return Object.values(operations)
      .filter(
        (op) =>
          (includeMutations || op.kind === "query") &&
          op.field.toLowerCase().includes(search),
      )
      .map((op) => ({
        ...op,
        args: { ...op.args },
        required: [...op.required],
      }));
  }

  async execute<Name extends ApiOperationName>(
    name: Name,
    variables: ApiVariables<Name>,
  ): Promise<ApiResult<Name>> {
    if (!Object.prototype.hasOwnProperty.call(operations, name))
      throw new TypeError("Unknown Fairu operation");
    const document: DocumentNode = apiDocuments[name];
    const mutation = operations[name].kind === "mutation";
    const context = { additionalTypenames: mutation ? writeTypes : readTypes };
    const result = mutation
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
