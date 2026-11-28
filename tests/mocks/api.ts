import { graphql, HttpResponse } from "msw";
import fixtures from "./fixtures/api.json";

/** Synthetic responses only: no credentials, production identifiers or remote requests. */
export const apiHandlers = [
  graphql.operation(({ operationName }) => {
    if (!operationName?.startsWith("Api")) return;
    const suffix = operationName.slice(3);
    const name = suffix.charAt(0).toLowerCase() + suffix.slice(1);
    const fixture = fixtures[name as keyof typeof fixtures];
    if (fixture) return HttpResponse.json({ data: fixture.data });
  }),
];
