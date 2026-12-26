// The code on the home page is real: src/snippets/*.fire are programs, *.out is what they print.
//
//   FORGE=/path/to/forge npm run snippets            runs them and writes the .out files
//   FORGE=/path/to/forge npm run snippets -- --check only compares (exit code 1 when one differs)
//
// A program that prints a warning or an error of the compiler fails, too.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "snippets");
const forge = process.env.FORGE || "forge";
const check = process.argv.includes("--check");
let bad = 0;

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".fire")).sort()) {
  const run = spawnSync(forge, ["run", path.join(DIR, file)], { encoding: "utf8", timeout: 60000 });
  if (run.error) { console.error(`cannot run ${forge}: ${run.error.message}`); process.exit(2); }
  const out = run.stdout.replace(/\r\n/g, "\n");
  const outFile = path.join(DIR, file.replace(/\.fire$/, ".out"));
  if (run.status !== 0 || /^(warning|error) /m.test(run.stderr + out)) {
    console.error(`✗ ${file}\n${run.stderr}${out}`); bad++;
  } else if (check && (!fs.existsSync(outFile) || fs.readFileSync(outFile, "utf8") !== out)) {
    console.error(`✗ ${file} prints something else:\n${out}`); bad++;
  } else {
    if (!check) fs.writeFileSync(outFile, out);
    console.log(`✓ ${file}`);
  }
}
process.exit(bad ? 1 : 0);
