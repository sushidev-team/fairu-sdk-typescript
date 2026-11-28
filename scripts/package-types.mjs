import fs from "node:fs";
import path from "node:path";

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory()
      ? walk(file)
      : file.endsWith(".d.ts")
        ? [path.relative("dist", file)]
        : [];
  });
}
const declarations = walk("dist");
function imports(source, extension, file) {
  return source.replace(
    /((?:from\s*|import\s*\(\s*|import\s*)['"])(\.[^'"]*)(['"])/g,
    (match, prefix, specifier, suffix) => {
      if (specifier === "." || specifier === "..") specifier += "/index";
      const target = path.resolve(path.dirname(file), specifier);
      if (/\.[cm]?js$/.test(specifier))
        specifier = specifier.replace(/\.[cm]?js$/, "");
      else if (
        !fs.existsSync(target + ".d.ts") &&
        fs.existsSync(path.join(target, "index.d.ts"))
      )
        specifier += "/index";
      return prefix + specifier + extension + suffix;
    },
  );
}
for (const relative of declarations) {
  const file = path.join("dist", relative);
  const source = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, imports(source, ".js", file));
  fs.writeFileSync(
    file.replace(/\.d\.ts$/, ".d.cts"),
    imports(source, ".cjs", file),
  );
}
