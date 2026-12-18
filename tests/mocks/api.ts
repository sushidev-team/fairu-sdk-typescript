import { graphql, HttpResponse } from "msw";
import fixtures from "./fixtures/api.json";

import operations from "../../schema/operations.json";
const byOperation = new Map(
  Object.entries(operations).map(([key, spec]) => [
    spec.operationName,
    fixtures[key as keyof typeof fixtures],
  ]),
);

/** Synthetic responses only: no real credentials, customer identifiers or remote requests. */
export const apiHandlers = [
  graphql.operation(({ operationName }) => {
    const fixture = operationName ? byOperation.get(operationName) : undefined;
    if (fixture) return HttpResponse.json({ data: fixture.data });
  }),
];
