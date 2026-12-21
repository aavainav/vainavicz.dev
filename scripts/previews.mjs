import { execSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Builds the preview pages the projects frame, and copies them into the web app's public folder. Today that is
// atom.forms' alone: packages/examples/02-preview, built to previews/atom-forms/, with its main.tsx written to the
// atom-forms project's source.ts, so the file the workspace shows is the one the preview runs.

/** The portfolio's root, the folder above this script's. */
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** atom.forms' checkout: ATOM_FORMS_DIR, else the atom.forms folder beside this one. */
const atomForms = resolve(process.env.ATOM_FORMS_DIR ?? join(root, "..", "atom.forms"));
const page = join(atomForms, "packages", "examples", "02-preview");

if (!existsSync(join(page, "package.json"))) {
    throw new Error(`There is no preview page at ${page}: set ATOM_FORMS_DIR to atom.forms' checkout.`);
}

// the page, built; it loads atom.forms' packages from their dist/, so those are built first (yarn build there)
execSync("yarn build-preview", { cwd: page, stdio: "inherit" });

// copied over whatever was there, so a file the build no longer makes doesn't linger
const target = join(root, "packages", "web", "public", "previews", "atom-forms");
rmSync(target, { force: true, recursive: true });
cpSync(join(page, "dist"), target, { recursive: true });

// the page's startup, as the text the workspace shows beside it: escaped for a template string, in this order
const version = execSync("git describe --always --dirty", { cwd: atomForms, encoding: "utf8" }).trim();
const main = readFileSync(join(page, "src", "main.tsx"), "utf8").replaceAll("\r\n", "\n").trimEnd();
const escaped = main.replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("${", "\\${");

writeFileSync(join(root, "packages", "app", "projects", "atom-forms", "src", "source.ts"), [
    "/**",
    " * The text of `atom-forms/main.tsx`: the startup of atom.forms' preview page, `packages/examples/02-preview/src/main.tsx`",
    ` * at ${version}. Written by \`yarn previews\`, so a change belongs in atom.forms.`,
    " */",
    `export const source = \`${escaped}\`;`,
    ""
].join("\n"));

console.log(`atom.forms ${version}: the preview copied to ${target}, and its main.tsx to source.ts.`);
