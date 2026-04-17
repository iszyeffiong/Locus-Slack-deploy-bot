export interface DeployRequest {
  service: string;
  environment: string;
  version?: string;
  requestedBy: string;
  channelId: string;
  teamId: string;
}

export interface DeployResponse {
  deploymentId: string;
  status: string;
  amountChargedUsdc?: string;
  txHash?: string;
  providerJobId?: string;
  raw?: unknown;
}

export interface DeploymentStatusResponse {
  deploymentId: string;
  status: string;
  stage?: string;
  providerJobId?: string;
  txHash?: string;
  raw?: unknown;
}

export interface BalanceResponse {
  walletAddress?: string;
  network?: string;
  currency?: string;
  available?: string;
  raw?: unknown;
}

