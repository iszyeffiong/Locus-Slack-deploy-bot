import type { SlackCommandMiddlewareArgs } from "@slack/bolt";
import { locusClient } from "../services/locusClient.js";

export async function balanceCommand({
  ack,
  respond
}: SlackCommandMiddlewareArgs): Promise<void> {
  await ack();

  try {
    const balance = await locusClient.getBalance();
    const lines = [
      ":moneybag: Team wallet balance",
      balance.walletAddress ? `Wallet: \`${balance.walletAddress}\`` : undefined,
      `Network: ${balance.network ?? "Base"}`,
      `Currency: ${balance.currency ?? "USDC"}`,
      balance.available ? `Available: *${balance.available}*` : "Available: unknown"
    ].filter(Boolean);

    await respond({
      response_type: "ephemeral",
      text: lines.join("\n")
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    await respond({
      response_type: "ephemeral",
      text: `Could not fetch wallet balance: ${message}`
    });
  }
}

