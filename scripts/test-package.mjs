import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
for (const entry of Object.values(pkg.exports))
  for (const condition of Object.values(entry)) {
    for (const target of Object.values(condition))
      if (!fs.existsSync(target))
        throw new Error("Missing package export: " + target);
  }
for (const entry of ["api", "vanilla", "fragments", "fileproxy", "upload"]) {
  await import(pathToFileURL(path.join(root, "dist", entry + ".js")));
  createRequire(import.meta.url)(path.join(root, "dist", entry + ".cjs"));
}
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "fairu-sdk-consumer-"));
try {
  for (const [extension, target] of [
    ["mts", "api.js"],
    ["cts", "api.cjs"],
  ]) {
    fs.writeFileSync(
      path.join(temporary, "consumer." + extension),
      `
import { createApiClient, type ApiVariables } from ${JSON.stringify(path.join(root, "dist", target))};
const valid: ApiVariables<'controlFairuVideoChannelRadio'> = { id: 'fixture', command: 'PAUSE', revision: 1 };
void createApiClient().execute('controlFairuVideoChannelRadio', valid);
// @ts-expect-error Unknown radio commands must be rejected.
const invalid: ApiVariables<'controlFairuVideoChannelRadio'> = { id: 'fixture', command: 'INVALID', revision: 1 };
`,
    );
  }
  const checked = spawnSync(
    process.execPath,
    [
      "node_modules/typescript/bin/tsc",
      "--noEmit",
      "--strict",
      "--skipLibCheck",
      "--module",
      "NodeNext",
      "--moduleResolution",
      "NodeNext",
      "--target",
      "ES2022",
      ...["mts", "cts"].map((ext) => path.join(temporary, "consumer." + ext)),
    ],
    { stdio: "inherit" },
  );
  if (checked.status !== 0) process.exit(checked.status ?? 1);
  const packed = spawnSync(
    process.env.npm_execpath ? process.execPath : "npm",
    [
      ...(process.env.npm_execpath ? [process.env.npm_execpath] : []),
      "--cache=" + path.join(os.tmpdir(), "fairu-sdk-pack-cache"),
      "pack",
      "--dry-run",
      "--json",
    ],
    { encoding: "utf8" },
  );
  if (packed.status !== 0) throw new Error(packed.stderr);
  const files = JSON.parse(packed.stdout)[0].files.map((file) => file.path);
  if (files.some((file) => /(^|\/)(tests|mocks|fixtures)(\/|$)/.test(file)))
    throw new Error("Test fixtures must not be published");
  console.log(
    "Package exports, ESM/CJS consumer types, runtime imports and test-fixture exclusion pass.",
  );
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
