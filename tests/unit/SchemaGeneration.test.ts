// @vitest-environment node
import { afterEach, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const directories: string[] = [];
const candidate = `scalar DateTime
interface Node { id: ID! }
type Item implements Node { id: ID! }
type Clock { server_time_ms: String stream_origin_ms: String }
type Query { shared: Node clock: Clock date: DateTime }
type Mutation { shared: Node deleteFairuSubTenant: Boolean! }`;
function project() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fairu-generation-test-"));
  directories.push(dir);
  for (const sub of [
    "schema",
    "src/graphql/operations/queries",
    "src/graphql/operations/mutations",
    "src/generated",
    "tests/mocks/fixtures",
  ])
    fs.mkdirSync(path.join(dir, sub), { recursive: true });
  fs.copyFileSync(path.join(root, "codegen.ts"), path.join(dir, "codegen.ts"));
  fs.symlinkSync(
    path.join(root, "node_modules"),
    path.join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  fs.writeFileSync(
    path.join(dir, "schema/fairu.graphql"),
    "type Query { old: Int }",
  );
  fs.writeFileSync(path.join(dir, "schema/selection-overrides.json"), "{}");
  fs.writeFileSync(
    path.join(dir, "schema/source.json"),
    JSON.stringify({
      source_repository: "test/schema",
      source_commit: "0".repeat(40),
    }),
  );
  fs.writeFileSync(
    path.join(dir, "tests/mocks/fixtures/api.json"),
    "previous-fixtures",
  );
  fs.writeFileSync(path.join(dir, "candidate.graphql"), candidate);
  return dir;
}
function sync(dir: string, metadata = true) {
  return spawnSync(
    process.execPath,
    [
      path.join(root, "scripts/sync-api.mjs"),
      path.join(dir, "candidate.graphql"),
      ...(metadata ? [path.join(dir, "schema/source.json")] : []),
    ],
    { cwd: dir, encoding: "utf8", timeout: 30000 },
  );
}
afterEach(() => {
  for (const dir of directories.splice(0))
    fs.rmSync(dir, { recursive: true, force: true });
});

it("keeps duplicate roots addressable and emits complete interface/timestamp fixtures", () => {
  const dir = project();
  const result = sync(dir);
  expect(result.status, result.stderr + result.stdout).toBe(0);
  const fixtures = JSON.parse(
    fs.readFileSync(path.join(dir, "tests/mocks/fixtures/api.json"), "utf8"),
  );
  expect(fixtures["query.shared"].data.shared).toEqual({
    __typename: "Item",
    id: "00000000-0000-4000-8000-000000000001",
  });
  expect(fixtures["mutation.shared"].data.shared.id).toBeDefined();
  expect(fixtures.deleteFairuSubTenant.data.deleteFairuSubTenant).toBe(true);
  expect(fixtures.clock.data.clock.server_time_ms).toMatch(/^\d+$/);
  expect(fixtures.date.data.date).toBe("2026-11-28 12:00:00");
  const source = JSON.parse(
    fs.readFileSync(path.join(dir, "schema/source.json"), "utf8"),
  );
  expect(source).toMatchObject({ operations: 5, queries: 3, mutations: 2 });
});

it.each([
  "invalid SDL",
  "codegen failure",
  "missing provenance",
  "publish failure",
])("preserves the previous artifacts on %s", (reason) => {
  const dir = project();
  if (reason === "invalid SDL")
    fs.writeFileSync(path.join(dir, "candidate.graphql"), "type Query {");
  if (reason === "codegen failure")
    fs.writeFileSync(
      path.join(dir, "src/graphql/operations/queries/invalid.graphql"),
      "query Invalid { missingField }",
    );
  if (reason === "publish failure")
    fs.mkdirSync(path.join(dir, "src/api-documents.ts"));
  const result = sync(dir, reason !== "missing provenance");
  expect(result.status).not.toBe(0);
  expect(fs.readFileSync(path.join(dir, "schema/fairu.graphql"), "utf8")).toBe(
    "type Query { old: Int }",
  );
  expect(
    fs.readFileSync(path.join(dir, "tests/mocks/fixtures/api.json"), "utf8"),
  ).toBe("previous-fixtures");
});
