// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildSchema,
  getOperationAST,
  getVariableValues,
  validate,
  executeSync,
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

it("keeps cached reads until a scalar mutation invalidates them", async () => {
  let reads = 0;
  server.use(
    graphql.operation(({ operationName }) => {
      if (operationName === "ApiDeleteFairuFile")
        return HttpResponse.json({ data: { deleteFairuFile: true } });
      reads++;
      return HttpResponse.json({
        data: {
          fairuFile: {
            ...fixtures.fairuFile.data.fairuFile,
            name: reads === 1 ? "Before deletion" : "Refetched",
          },
        },
      });
    }),
  );
  const client = createApiClient({ url: "https://example.test/graphql" });
  const variables = { id: "00000000-0000-4000-8000-000000000001" };
  await client.execute("fairuFile", variables);
  await client.execute("fairuFile", variables);
  expect(reads).toBe(1);
  await client.execute("deleteFairuFile", variables);
  const refreshed = await client.execute("fairuFile", variables);
  expect(reads).toBe(2);
  expect(refreshed.fairuFile?.name).toBe("Refetched");
});

it("authenticates an operation-specific forwarding transport", async () => {
  const { createFairuClient } = await import("../../src/client/FairuClient");
  const transport = vi.fn((input: RequestInfo | URL, options?: RequestInit) =>
    fetch(input, options),
  );
  let authorization: string | null = null;
  server.use(
    graphql.operation(({ request }) => {
      authorization = request.headers.get("authorization");
      return HttpResponse.json({ data: fixtures.fairuFile.data });
    }),
  );
  const client = createFairuClient({
    url: "https://example.test/graphql",
    getToken: async () => "test-forwarded",
    cache: { enabled: false },
  });
  await client
    .query(
      apiDocuments.fairuFile,
      { id: "00000000-0000-4000-8000-000000000001" },
      { fetch: transport },
    )
    .toPromise();
  expect(transport).toHaveBeenCalledOnce();
  expect(authorization).toBe("Bearer test-forwarded");
});

it("keeps one-time creation credentials and effective public advertising in typed results", async () => {
  const client = createApiClient({
    url: "https://example.test/graphql",
    cache: { enabled: false },
  });
  const created = await client.execute(
    "createFairuTenant",
    fixtures.createFairuTenant.variables,
  );
  expect(created.createFairuTenant.api_key).toBeTruthy();
  const raku = await client.execute(
    "createFairuRakuCredential",
    fixtures.createFairuRakuCredential.variables,
  );
  expect(raku.createFairuRakuCredential?.secret_access_key).toBeTruthy();
  const channel = await client.execute(
    "fairuPublicVideoChannel",
    fixtures.fairuPublicVideoChannel.variables,
  );
  expect(
    channel.fairuPublicVideoChannel?.episodes?.[0].advertising?.clips?.[0].src,
  ).toBeTruthy();
  expect(
    fixtures.fairuPublicVideoChannelRadio.data.fairuPublicVideoChannelRadio,
  ).toMatchObject({ status: "playing", current_index: 0 });
});

it("reports an asynchronous credential-provider failure without sending a request", async () => {
  let requests = 0;
  server.use(
    graphql.operation(() => {
      requests++;
      return HttpResponse.json({ data: fixtures.fairuFile.data });
    }),
  );
  const client = createApiClient({
    url: "https://example.test/graphql",
    getToken: async () => {
      throw new Error("Synthetic credential failure");
    },
    cache: { enabled: false },
  });
  await expect(
    client.execute("fairuFile", { id: "00000000-0000-4000-8000-000000000001" }),
  ).rejects.toThrow("Synthetic credential failure");
  expect(requests).toBe(0);
});

it("invalidates reads made directly through an existing urql client as well", async () => {
  const { createFairuClient } = await import("../../src/client/FairuClient");
  const { ApiOperations } = await import("../../src/api");
  let reads = 0;
  server.use(
    graphql.operation(({ operationName }) => {
      if (operationName === "ApiDeleteFairuFile")
        return HttpResponse.json({ data: { deleteFairuFile: true } });
      reads++;
      return HttpResponse.json({
        data: { fairuFile: fixtures.fairuFile.data.fairuFile },
      });
    }),
  );
  const raw = createFairuClient({ url: "https://example.test/graphql" });
  const legacy =
    "query LegacyRead($id: ID!) { fairuFile(id: $id) { __typename id name } }";
  const variables = { id: "00000000-0000-4000-8000-000000000001" };
  await raw.query(legacy, variables).toPromise();
  await raw.query(legacy, variables).toPromise();
  expect(reads).toBe(1);
  await new ApiOperations(raw).execute("deleteFairuFile", variables);
  await raw.query(legacy, variables).toPromise();
  expect(reads).toBe(2);
});

it("reads basic metadata for large assets without a 32-bit size serialization failure", () => {
  const id = "00000000-0000-4000-8000-000000000001";
  const result = executeSync({
    schema,
    document: apiDocuments.fairuFile,
    variableValues: { id },
    rootValue: {
      fairuFile: {
        id,
        name: "large.mp4",
        mime: "video/mp4",
        url: "https://example.test/large.mp4",
        size: 3221225472,
      },
    },
  });
  expect(result.errors).toBeUndefined();
  expect(result.data?.fairuFile).toMatchObject({ id, name: "large.mp4" });
});
