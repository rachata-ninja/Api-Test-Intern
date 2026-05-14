import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const nodeExecutable = process.execPath;
const mountbankBin = path.join(
  rootDir,
  "node_modules",
  "mountebank",
  "bin",
  "mb",
);
const imposterConfig = path.join(rootDir, "mountebank", "books-imposter.json");

const child = spawn(
  nodeExecutable,
  [
    mountbankBin,
    "--configfile",
    imposterConfig,
    "--port",
    "2525",
    "--allowInjection",
    "--loglevel",
    "warn",
  ],
  {
    cwd: rootDir,
    stdio: "inherit",
  },
);

child.on("exit", (code) => {
  process.exitCode = code ?? 0;
});
