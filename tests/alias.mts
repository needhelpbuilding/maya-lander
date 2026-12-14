// Lets Node resolve the app's "@/..." alias and extensionless imports, as tsconfig does.
import * as nodeModule from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// registerHooks exists in Node 24 but not in the project's @types/node@20.
type NextResolve = (specifier: string, context: unknown) => unknown;
const { registerHooks } = nodeModule as unknown as {
  registerHooks(hooks: { resolve(specifier: string, context: { parentURL?: string }, next: NextResolve): unknown }): void;
};

const SRC = path.resolve(import.meta.dirname, "../src");
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith("@/")
      ? path.join(SRC, specifier.slice(2))
      : specifier.startsWith("./") && context.parentURL?.startsWith(pathToFileURL(SRC).href)
        ? path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier)
        : null;
    return base && existsSync(`${base}.ts`) ? next(pathToFileURL(`${base}.ts`).href, context) : next(specifier, context);
  },
});
