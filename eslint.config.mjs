import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const serverOnly = {
  group: ["@/server", "@/server/*", "**/server/*"],
  message:
    "src/server holds DB, storage and secrets. Import it from route handlers, server components in src/app, or the worker; never from UI components or shared lib.",
};

const noUi = {
  group: ["@/components/*", "@/features/*", "react", "react-dom", "next/*"],
  message: "Server and worker code must not depend on UI or Next.js runtime modules.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // Code that can end up in the browser bundle.
    files: ["src/components/**", "src/features/**", "src/lib/**"],
    rules: { "no-restricted-imports": ["error", { patterns: [serverOnly] }] },
  },
  {
    // Plain Node code shared by the web app's server side and the worker.
    files: ["src/server/**", "src/worker/**"],
    rules: { "no-restricted-imports": ["error", { patterns: [noUi] }] },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "docs/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
