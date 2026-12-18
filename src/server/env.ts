import { z } from "zod";

/**
 * Server-side environment, validated once at startup.
 * Lives in src/server: never import from client components (route handlers, server components, worker).
 */
const int = (fallback: number) => z.coerce.number().int().positive().default(fallback);

export const envSchema = z
  .object({
    DATABASE_URL: z.url(),

    S3_ENDPOINT: z.url().default("http://localhost:9000"),
    S3_REGION: z.string().default("auto"),
    S3_BUCKET: z.string().min(3).default("circletake"),
    S3_ACCESS_KEY_ID: z.string().min(1),
    S3_SECRET_ACCESS_KEY: z.string().min(1),

    RUNWAY_MODE: z.enum(["mock", "live"]).default("mock"),
    RUNWAYML_API_SECRET: z.string().optional(),
    RUNWAY_MAX_CONCURRENT_VIDEO: int(1),
    RUNWAY_MAX_CONCURRENT_IMAGE: int(2),

    LLM_PROVIDER: z.enum(["mock", "anthropic", "openai"]).default("mock"),
    ANTHROPIC_API_KEY: z.string().optional(),
    OPENAI_API_KEY: z.string().optional(),
    LLM_MODEL: z.string().optional(),

    DEFAULT_BUDGET_CREDITS: int(500),
    BASIC_AUTH_USER: z.string().optional(),
    BASIC_AUTH_PASS: z.string().optional(),
  })
  .superRefine((e, ctx) => {
    if (e.RUNWAY_MODE === "live" && !e.RUNWAYML_API_SECRET) {
      ctx.addIssue({
        code: "custom",
        path: ["RUNWAYML_API_SECRET"],
        message: "required when RUNWAY_MODE=live",
      });
    }
    if (e.LLM_PROVIDER === "anthropic" && !e.ANTHROPIC_API_KEY) {
      ctx.addIssue({
        code: "custom",
        path: ["ANTHROPIC_API_KEY"],
        message: "required when LLM_PROVIDER=anthropic",
      });
    }
    if (e.LLM_PROVIDER === "openai" && !e.OPENAI_API_KEY) {
      ctx.addIssue({
        code: "custom",
        path: ["OPENAI_API_KEY"],
        message: "required when LLM_PROVIDER=openai",
      });
    }
    if (!!e.BASIC_AUTH_USER !== !!e.BASIC_AUTH_PASS) {
      ctx.addIssue({
        code: "custom",
        path: ["BASIC_AUTH_PASS"],
        message: "set both BASIC_AUTH_USER and BASIC_AUTH_PASS, or neither",
      });
    }
  });

export type Env = z.infer<typeof envSchema>;

export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const lines = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`);
    throw new Error(`Invalid environment:\n${lines.join("\n")}\nSee .env.example.`);
  }
  return result.data;
}

let cached: Env | undefined;
export function getEnv(): Env {
  cached ??= parseEnv(process.env);
  return cached;
}
