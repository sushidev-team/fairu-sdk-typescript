import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function stageGeneration(root) {
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), "fairu-schema-sync-"));
  for (const directory of [
    "schema",
    "src/generated",
    "src/graphql/operations/queries",
    "src/graphql/operations/mutations",
    "tests/mocks/fixtures",
  ])
    fs.mkdirSync(path.join(stage, directory), { recursive: true });
  fs.copyFileSync(
    path.join(root, "codegen.ts"),
    path.join(stage, "codegen.ts"),
  );
  fs.cpSync(path.join(root, "src/graphql"), path.join(stage, "src/graphql"), {
    recursive: true,
  });
  fs.symlinkSync(
    path.join(root, "node_modules"),
    path.join(stage, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  process.on("exit", () => {
    process.chdir(root);
    fs.rmSync(stage, { recursive: true, force: true });
  });
  process.chdir(stage);
  return stage;
}

export function publishArtifacts(root, stage, files) {
  const prepared = [];
  const applied = [];
  try {
    for (const relative of files) {
      const target = path.join(root, relative);
      const temporary = target + ".sync-" + process.pid;
      if (fs.existsSync(target)) fs.accessSync(target, fs.constants.W_OK);
      const previous = fs.existsSync(target) ? fs.readFileSync(target) : null;
      fs.mkdirSync(path.dirname(target), { recursive: true });
      prepared.push({ target, temporary, previous });
      fs.writeFileSync(temporary, fs.readFileSync(path.join(stage, relative)));
    }
    for (const item of prepared) {
      fs.renameSync(item.temporary, item.target);
      applied.push(item);
    }
  } catch (error) {
    for (const item of applied.reverse()) {
      if (item.previous === null) fs.rmSync(item.target, { force: true });
      else fs.writeFileSync(item.target, item.previous);
    }
    throw error;
  } finally {
    for (const item of prepared) fs.rmSync(item.temporary, { force: true });
  }
}
