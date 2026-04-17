# Locus Slack Deploy Bot (MVP)

Slack bot that triggers deployment requests and pays for API usage through Locus using a shared USDC wallet on Base.

## Stack

- Runtime: Node.js + TypeScript
- Slack integration: `@slack/bolt`
- Locus integration: axios-based client wrapper

## Folder Structure

```txt
src/
  commands/
    deploy.ts
    status.ts
    balance.ts
  config/
    env.ts
  services/
    locusClient.ts
  slack/
    registerCommands.ts
  types/
    locus.ts
  utils/
    commandParser.ts
  index.ts
```

## Environment

1. Copy `.env.example` to `.env`
2. Fill required values:
   - `SLACK_BOT_TOKEN`
   - `SLACK_SIGNING_SECRET`
   - `LOCUS_CLAW_API_KEY`
3. Set Locus endpoints in `.env` to match your account/API routes.

## Local Run

```bash
npm install
npm run dev
```

Default port is `3000`. Slack should be configured to send slash command requests to:

`https://<your-public-url>/slack/events`

Use `ngrok` or Cloudflare Tunnel for local testing.

## Slack App Setup (MVP)

1. Create Slack app from [api.slack.com/apps](https://api.slack.com/apps)
2. Enable slash commands:
   - `/deploy`
   - `/status`
   - `/balance`
3. Set Request URL for all commands to:
   - `https://<your-public-url>/slack/events`
4. Install app to workspace and copy:
   - Bot User OAuth Token (`xoxb-...`)
   - Signing Secret
5. Add app scopes:
   - `commands`
   - `chat:write`

## Command Usage

- `/deploy <service> [environment] [version]`
- `/status <deploymentId>`
- `/balance`

Examples:

- `/deploy api production v1.2.3`
- `/deploy worker@v0.4.1 staging`
- `/status dep_123456`

## Notes on Locus Endpoints

Locus accounts can expose different paths depending on product tier/version. The bot keeps endpoints configurable via env:

- `LOCUS_DEPLOY_ENDPOINT`
- `LOCUS_STATUS_ENDPOINT`
- `LOCUS_BALANCE_ENDPOINT`

The status endpoint supports `{deploymentId}` placeholder.

## Security

- Keep `.env` out of source control.
- Rotate any API key that was shared publicly or in chat logs.
- Apply Locus shared-wallet spend policies for command safety.

