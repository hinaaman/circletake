import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * unit: pure and fast, no Docker. Colocated as `*.test.ts(x)`.
 * int:  real Postgres + MinIO from docker compose. Colocated as `*.int.test.ts`.
 */
export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "node",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: ["src/**/*.int.test.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "int",
          environment: "node",
          include: ["src/**/*.int.test.ts"],
          fileParallelism: false, // shared DB and bucket
          testTimeout: 20_000,
        },
      },
    ],
  },
});
