// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildSchema,
  getOperationAST,
  getVariableValues,
  validate,
} from "graphql";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { graphql, HttpResponse } from "msw";
import {
  apiDocuments,
  createApiClient,
  type ApiOperationName,
  type ApiVariables,
} from "../../src/api";
import fixtures from "../mocks/fixtures/api.json";
import { apiHandlers } from "../mocks/api";
import { server } from "../mocks/server";

const schema = buildSchema(
  readFileSync(resolve("schema/fairu.graphql"), "utf8"),
  { assumeValidSDL: true },
);
beforeEach(() => server.use(...apiHandlers));

describe("current schema and complete synthetic API fixtures", () => {
  it("covers every query and mutation in the versioned schema", () => {
    expect(Object.keys(apiDocuments)).toEqual([
      ...Object.keys(schema.getQueryType()!.getFields()),
      ...Object.keys(schema.getMutationType()!.getFields()),
    ]);
    expect(Object.keys(fixtures)).toEqual(Object.keys(apiDocuments));
  });

  it.each(Object.keys(apiDocuments) as ApiOperationName[])(
    "validates and executes %s without a live backend",
    async (name) => {
      const document = apiDocuments[name];
      const fixture = fixtures[name];
      expect(validate(schema, document).map((error) => error.message)).toEqual(
        [],
      );
      expect(
        getVariableValues(
          schema,
          getOperationAST(document)!.variableDefinitions ?? [],
          fixture.variables,
        ).errors,
      ).toBeUndefined();
      const client = createApiClient({
        url: "https://example.test/graphql",
        cache: { enabled: false },
      });
      expect(
        await client.execute(
          name,
          fixture.variables as ApiVariables<typeof name>,
        ),
      ).toEqual(fixture.data);
    },
  );
});

it("awaits asynchronous tokens and retains request-specific authorization", async () => {
  let token = "first-test-token";
  const received: (string | null)[] = [];
  server.use(
    graphql.operation(({ request }) => {
      received.push(request.headers.get("authorization"));
      return HttpResponse.json({ data: fixtures.fairuFile.data });
    }),
  );
  const getToken = vi.fn(async () => token);
  const client = createApiClient({
    url: "https://example.test/graphql",
    getToken,
    cache: { enabled: false },
  });
  await client.execute("fairuFile", {
    id: "00000000-0000-4000-8000-000000000001",
  });
  token = "next-test-token";
  await client.execute("fairuFile", {
    id: "00000000-0000-4000-8000-000000000002",
  });
  expect(received).toEqual([
    "Bearer first-test-token",
    "Bearer next-test-token",
  ]);
});

it("preserves explicit null inheritance, false and optimistic-control revisions", async () => {
  const sent: Record<string, unknown>[] = [];
  server.use(
    graphql.operation(({ variables, operationName }) => {
      sent.push(variables);
      return HttpResponse.json({
        data:
          operationName === "ApiControlFairuVideoChannelRadio"
            ? fixtures.controlFairuVideoChannelRadio.data
            : fixtures.updateFairuVideoChannelEpisode.data,
      });
    }),
  );
  const client = createApiClient({
    url: "https://example.test/graphql",
    token: "test-only",
    cache: { enabled: false },
  });
  const id = "00000000-0000-4000-8000-000000000001";
  await client.execute("updateFairuVideoChannelEpisode", {
    channel: id,
    id,
    input: { title: "Episode", ad_clips: null, ads_enabled: false },
  });
  await client.execute("controlFairuVideoChannelRadio", {
    id,
    command: "PAUSE",
    revision: 7,
  });
  expect(sent[0]).toMatchObject({
    input: { ad_clips: null, ads_enabled: false },
  });
  expect(sent[1]).toEqual({ id, command: "PAUSE", revision: 7 });
});

it("surfaces permission failures without replaying a mutation", async () => {
  let requests = 0;
  server.use(
    graphql.operation(() => {
      requests++;
      return HttpResponse.json({
        errors: [
          { message: "Forbidden", extensions: { category: "authorization" } },
        ],
      });
    }),
  );
  const client = createApiClient({
    url: "https://example.test/graphql",
    cache: { enabled: false },
  });
  await expect(
    client.execute("controlFairuVideoChannelRadio", {
      id: "00000000-0000-4000-8000-000000000001",
      command: "PAUSE",
      revision: 1,
    }),
  ).rejects.toThrow("Forbidden");
  expect(requests).toBe(1);
});
