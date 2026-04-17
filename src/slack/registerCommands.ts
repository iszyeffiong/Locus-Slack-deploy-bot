import type { App } from "@slack/bolt";
import { balanceCommand } from "../commands/balance.js";
import { deployCommand } from "../commands/deploy.js";
import { statusCommand } from "../commands/status.js";

export function registerCommands(app: App): void {
  app.command("/deploy", deployCommand);
  app.command("/status", statusCommand);
  app.command("/balance", balanceCommand);
}

