import fs from "node:fs";
import { spawnSync } from "node:child_process";
import ts from "typescript";
import {
  buildSchema,
  isListType,
  isEnumType,
  isScalarType,
  isNonNullType,
  isObjectType,
  isInterfaceType,
  isUnionType,
  getNamedType,
  astFromValue,
  print,
  parse,
} from "graphql";
const sourcePath = process.argv[2] ?? "schema/fairu.graphql";
const source = fs.readFileSync(sourcePath, "utf8");
fs.mkdirSync("schema", { recursive: true });
fs.writeFileSync("schema/fairu.graphql", source);
const schema = buildSchema(source, { assumeValidSDL: true });
const roots = [
  ["query", schema.getQueryType()],
  ["mutation", schema.getMutationType()],
];
function selection(type, depth = 0) {
  const t = getNamedType(type);
  if (isUnionType(t)) return " { __typename }";
  if (!isObjectType(t) && !isInterfaceType(t)) return "";
  const names = [
    "id",
    "name",
    "title",
    "status",
    "url",
    "success",
    "message",
    "count",
    "total",
    "currentPage",
    "lastPage",
    "perPage",
    "hasMorePages",
    "channel_id",
    "revision",
    "program_revision",
    "program_update",
    "loop",
    "shuffle",
    "server_time_ms",
    "stream_origin_ms",
    "position_seconds",
    "elapsed_seconds",
    "duration_seconds",
    "current_index",
    "current_title",
    "listener_count",
    "listener_url",
    "share_url",
    "state_url",
    "stream_url",
    "expires_at",
    "episode_id",
    "kind",
    "artwork_url",
    "offset_seconds",
  ];
  const fields = names.filter(
    (n) =>
      t.getFields()[n] &&
      !t
        .getFields()
        [
          n
        ].args.some((a) => isNonNullType(a.type) && a.defaultValue === undefined) &&
      !isObjectType(getNamedType(t.getFields()[n].type)) &&
      !isInterfaceType(getNamedType(t.getFields()[n].type)) &&
      !isUnionType(getNamedType(t.getFields()[n].type)),
  );
  if (depth < 2)
    for (const n of ["data", "items", "radio", "paginatorInfo"]) {
      const f = t.getFields()[n];
      if (
        f &&
        !f.args.some(
          (a) => isNonNullType(a.type) && a.defaultValue === undefined,
        )
      )
        fields.push(n + selection(f.type, depth + 1));
    }
  return ` { ${fields.length ? fields.join(" ") : "__typename"} }`;
}
const catalog = {};
const documents = { query: [], mutation: [] };
const imports = [];
const mappings = [];
for (const [kind, root] of roots)
  for (const field of Object.values(root.getFields())) {
    const name = "Api" + field.name[0].toUpperCase() + field.name.slice(1);
    const defs = field.args.map(
      (a) =>
        `$${a.name}: ${a.type}${a.defaultValue !== undefined ? " = " + print(astFromValue(a.defaultValue, a.type)) : ""}`,
    );
    const args = field.args.map((a) => `${a.name}: $${a.name}`);
    const select = selection(field.type);
    const doc = `${kind} ${name}${defs.length ? "(" + defs.join(", ") + ")" : ""} {\n  ${field.name}${args.length ? "(" + args.join(", ") + ")" : ""}${select}\n}`;
    documents[kind].push(doc);
    imports.push(name + "Document");
    mappings.push(`  ${field.name}: ${name}Document,`);
    catalog[field.name] = {
      kind,
      args: Object.fromEntries(field.args.map((a) => [a.name, String(a.type)])),
      required: field.args
        .filter((a) => isNonNullType(a.type) && a.defaultValue === undefined)
        .map((a) => a.name),
      selection: select.trim(),
    };
  }
const root = process.cwd();
for (const kind of ["query", "mutation"])
  fs.writeFileSync(
    root +
      `/src/graphql/operations/${kind === "query" ? "queries" : "mutations"}/api.graphql`,
    "# Generated from the checked-in Fairu schema. Run npm run schema:sync after updating it.\n\n" +
      documents[kind].join("\n\n") +
      "\n",
  );
fs.writeFileSync(
  "schema/operations.json",
  JSON.stringify(catalog, null, 2) + "\n",
);
console.log(
  "API operations:",
  Object.keys(catalog).length,
  "queries",
  documents.query.length,
  "mutations",
  documents.mutation.length,
);

const id = "00000000-0000-4000-8000-000000000001";
function scalar(type, name) {
  if (type.name === "Boolean") return name === "success";
  if (["Int", "Float"].includes(type.name)) return 1;
  if (type.name === "ID") return id;
  if (type.name === "Date") return "2026-11-28";
  if (type.name === "DateTime") return "2026-11-28T12:00:00Z";
  if (/JSON|Mixed|WorkflowStructure/.test(type.name)) return {};
  if (name === "token") return "a".repeat(64);
  if (/url$/.test(name)) return "https://example.test/" + name;
  return "Fixture " + name;
}
function input(type, name, depth = 0) {
  if (isNonNullType(type)) return input(type.ofType, name, depth);
  if (isListType(type)) return [];
  if (isEnumType(type)) return type.getValues()[0].value;
  if (isScalarType(type)) return scalar(type, name);
  if (depth > 8) return null;
  return Object.fromEntries(
    Object.values(type.getFields())
      .filter((f) => isNonNullType(f.type) && f.defaultValue === undefined)
      .map((f) => [f.name, input(f.type, f.name, depth + 1)]),
  );
}
function output(type, selection, name) {
  if (isNonNullType(type)) return output(type.ofType, selection, name);
  if (isListType(type)) return [output(type.ofType, selection, name)];
  if (isEnumType(type)) return type.getValues()[0].name;
  if (isScalarType(type)) return scalar(type, name);
  if (isUnionType(type) || isInterfaceType(type)) {
    const t = schema.getPossibleTypes(type)[0];
    return { __typename: t.name };
  }
  const result = {};
  for (const s of selection?.selections ?? []) {
    if (s.name.value === "__typename") result.__typename = type.name;
    else {
      const f = type.getFields()[s.name.value];
      result[s.name.value] = output(f.type, s.selectionSet, s.name.value);
    }
  }
  return result;
}
const fixtures = {};
for (const [name, spec] of Object.entries(catalog)) {
  const root =
    spec.kind === "query" ? schema.getQueryType() : schema.getMutationType();
  const field = root.getFields()[name];
  const selection = spec.selection
    ? parse(`query { sample ${spec.selection} }`).definitions[0].selectionSet
        .selections[0].selectionSet
    : null;
  fixtures[name] = {
    variables: Object.fromEntries(
      field.args.map((a) => [a.name, a.defaultValue ?? input(a.type, a.name)]),
    ),
    data: { [name]: output(field.type, selection, name) },
  };
}
const text = JSON.stringify(fixtures, null, 2) + "\n";
fs.writeFileSync("tests/mocks/fixtures/api.json", text);

console.log("Synthetic fixtures:", Object.keys(fixtures).length);

const generated = spawnSync(
  process.execPath,
  ["node_modules/@graphql-codegen/cli/cjs/bin.js", "--config", "codegen.ts"],
  { stdio: "inherit" },
);
if (generated.status !== 0) process.exit(generated.status ?? 1);
const file = ts.createSourceFile(
  "graphql.ts",
  fs.readFileSync("src/generated/graphql.ts", "utf8"),
  ts.ScriptTarget.Latest,
  true,
);
const symbols = new Map();
for (const statement of file.statements) {
  if (!ts.isVariableStatement(statement)) continue;
  for (const declaration of statement.declarationList.declarations) {
    let value = declaration.initializer;
    while (value && ts.isAsExpression(value)) value = value.expression;
    if (!value || !ts.isObjectLiteralExpression(value)) continue;
    const property = (node, key) =>
      node.properties.find(
        (p) =>
          ts.isPropertyAssignment(p) &&
          p.name.getText(file).replace(/^['"]|['"]$/g, "") === key,
      )?.initializer;
    const definitions = property(value, "definitions");
    if (!definitions || !ts.isArrayLiteralExpression(definitions)) continue;
    for (const definition of definitions.elements) {
      if (!ts.isObjectLiteralExpression(definition)) continue;
      const kind = property(definition, "kind");
      const name = property(definition, "name");
      if (
        !kind ||
        !ts.isStringLiteral(kind) ||
        kind.text !== "OperationDefinition" ||
        !name ||
        !ts.isObjectLiteralExpression(name)
      )
        continue;
      const operation = property(name, "value");
      if (operation && ts.isStringLiteral(operation))
        symbols.set(operation.text, declaration.name.getText(file));
    }
  }
}
const names = Object.keys(catalog).map(
  (field) => "Api" + field.charAt(0).toUpperCase() + field.slice(1),
);
const found = names.map((name) => {
  const symbol = symbols.get(name);
  if (!symbol) throw new Error("Missing generated document " + name);
  return symbol;
});
const mapping =
  "// Generated by scripts/sync-api.mjs from schema/fairu.graphql.\nimport {\n" +
  found.map((name) => "  " + name + ",").join("\n") +
  "\n} from './generated/graphql';\n\nexport const apiDocuments = {\n" +
  Object.keys(catalog)
    .map(
      (field, index) =>
        "  " + JSON.stringify(field) + ": " + found[index] + ",",
    )
    .join("\n") +
  "\n} as const;\n";
fs.writeFileSync("src/api-documents.ts", mapping);
const formatted = spawnSync(
  process.execPath,
  [
    "node_modules/prettier/bin/prettier.cjs",
    "--write",
    "src/api-documents.ts",
    "schema/operations.json",
    "tests/mocks/fixtures/api.json",
  ],
  { stdio: "inherit" },
);
if (formatted.status !== 0) process.exit(formatted.status ?? 1);
