import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

const base = {
  DATABASE_URL: "postgres://u:p@localhost:5432/db",
  S3_ACCESS_KEY_ID: "k",
  S3_SECRET_ACCESS_KEY: "s",
};

describe("parseEnv", () => {
  it("applies defaults (mock mode everywhere)", () => {
    const env = parseEnv(base);
    expect(env.RUNWAY_MODE).toBe("mock");
    expect(env.LLM_PROVIDER).toBe("mock");
    expect(env.S3_BUCKET).toBe("circletake");
    expect(env.RUNWAY_MAX_CONCURRENT_VIDEO).toBe(1);
    expect(env.DEFAULT_BUDGET_CREDITS).toBe(500);
  });

  it("requires the Runway secret in live mode", () => {
    expect(() => parseEnv({ ...base, RUNWAY_MODE: "live" })).toThrow(/RUNWAYML_API_SECRET/);
  });

  it("requires the provider key for a real LLM", () => {
    expect(() => parseEnv({ ...base, LLM_PROVIDER: "anthropic" })).toThrow(/ANTHROPIC_API_KEY/);
  });

  it("rejects half-configured basic auth", () => {
    expect(() => parseEnv({ ...base, BASIC_AUTH_USER: "a" })).toThrow(/BASIC_AUTH/);
  });
});
