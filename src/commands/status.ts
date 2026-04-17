import type { SlackCommandMiddlewareArgs } from "@slack/bolt";
import { locusClient } from "../services/locusClient.js";

export async function statusCommand({
  command,
  ack,
  respond
}: SlackCommandMiddlewareArgs): Promise<void> {
  await ack();

  const deploymentId = command.text.trim();
  if (!deploymentId) {
    await respond({
      response_type: "ephemeral",
      text: "Usage: /status <deploymentId>"
    });
    return;
  }

  try {
    const status = await locusClient.getStatus(deploymentId);

    const lines = [
      `:information_source: Status for deployment \`${status.deploymentId}\``,
      `State: *${status.status}*`,
      status.stage ? `Stage: \`${status.stage}\`` : undefined,
      status.providerJobId ? `Provider Job: \`${status.providerJobId}\`` : undefined,
      status.txHash ? `Payment TX: \`${status.txHash}\`` : undefined
    ].filter(Boolean);

    await respond({
      response_type: "ephemeral",
      text: lines.join("\n")
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    await respond({
      response_type: "ephemeral",
      text: `Could not fetch deployment status: ${message}`
    });
  }
}

