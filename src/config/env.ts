import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  SLACK_BOT_TOKEN: z.string().min(1, "SLACK_BOT_TOKEN is required"),
  SLACK_SIGNING_SECRET: z.string().min(1, "SLACK_SIGNING_SECRET is required"),
  LOCUS_API_BASE_URL: z.string().url().default("https://beta.paywithlocus.com"),
  LOCUS_CLAW_API_KEY: z.string().min(1, "LOCUS_CLAW_API_KEY is required"),
  LOCUS_DEPLOY_ENDPOINT: z.string().min(1, "LOCUS_DEPLOY_ENDPOINT is required"),
  LOCUS_STATUS_ENDPOINT: z
    .string()
    .min(1)
    .default("/api/v1/deployments/{deploymentId}"),
  LOCUS_BALANCE_ENDPOINT: z
    .string()
    .min(1)
    .default("/api/v1/wallet/balance"),
  DEPLOY_DEFAULT_ENV: z.string().default("staging")
});

export const env = envSchema.parse(process.env);

