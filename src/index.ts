import { App } from "@slack/bolt";
import { env } from "./config/env.js";
import { registerCommands } from "./slack/registerCommands.js";

const app = new App({
  token: env.SLACK_BOT_TOKEN,
  signingSecret: env.SLACK_SIGNING_SECRET,
  processBeforeResponse: true
});

registerCommands(app);

async function start(): Promise<void> {
  await app.start(env.PORT);
  console.log(`Locus Slack Deploy Bot running on port ${env.PORT}`);
}

start().catch((error) => {
  console.error("Failed to start bot", error);
  process.exit(1);
});

