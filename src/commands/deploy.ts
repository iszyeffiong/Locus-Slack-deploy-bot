import type { SlackCommandMiddlewareArgs } from "@slack/bolt";
import { env } from "../config/env.js";
import { locusClient } from "../services/locusClient.js";
import { parseDeployCommand } from "../utils/commandParser.js";

export async function deployCommand({
  command,
  ack,
  respond
}: SlackCommandMiddlewareArgs): Promise<void> {
  await ack({
    response_type: "ephemeral",
    text: "Deployment request received. Processing paid deployment through Locus..."
  });

  try {
    const parsed = parseDeployCommand(command.text, env.DEPLOY_DEFAULT_ENV);
    const result = await locusClient.deploy({
      service: parsed.service,
      environment: parsed.environment,
      version: parsed.version,
      requestedBy: command.user_id,
      channelId: command.channel_id,
      teamId: command.team_id
    });

    const lines = [
      `:rocket: Deployment started for *${parsed.service}*`,
      `Environment: \`${parsed.environment}\``,
      parsed.version ? `Version: \`${parsed.version}\`` : undefined,
      `Deployment ID: \`${result.deploymentId}\``,
      `Status: *${result.status}*`,
      result.amountChargedUsdc
        ? `Charged: *${result.amountChargedUsdc} USDC*`
        : undefined,
      result.txHash ? `Payment TX: \`${result.txHash}\`` : undefined
    ].filter(Boolean);

    await respond({
      response_type: "in_channel",
      text: lines.join("\n")
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    await respond({
      response_type: "ephemeral",
      text: `Deployment failed: ${message}`
    });
  }
}

