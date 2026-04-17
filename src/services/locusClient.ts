import axios, { AxiosInstance } from "axios";
import { env } from "../config/env.js";
import type {
  BalanceResponse,
  DeploymentStatusResponse,
  DeployRequest,
  DeployResponse
} from "../types/locus.js";

function endpointPath(endpoint: string): string {
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }
  return endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
}

function axiosErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const payload = error.response?.data;
    if (status) {
      return `Locus API error (${status}): ${JSON.stringify(payload)}`;
    }
    return `Locus API request failed: ${error.message}`;
  }
  return "Unknown Locus API error";
}

class LocusClient {
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: env.LOCUS_API_BASE_URL,
      timeout: 30_000,
      headers: {
        Authorization: `Bearer ${env.LOCUS_CLAW_API_KEY}`,
        "Content-Type": "application/json"
      }
    });
  }

  async deploy(request: DeployRequest): Promise<DeployResponse> {
    try {
      const response = await this.http.post(endpointPath(env.LOCUS_DEPLOY_ENDPOINT), {
        action: "deploy",
        payload: request
      });

      const data = response.data ?? {};
      return {
        deploymentId:
          data.deploymentId ??
          data.id ??
          data.result?.deploymentId ??
          "unknown-deployment-id",
        status: data.status ?? data.result?.status ?? "queued",
        amountChargedUsdc:
          data.amountChargedUsdc ??
          data.payment?.amount ??
          data.result?.payment?.amount,
        txHash: data.txHash ?? data.payment?.txHash ?? data.result?.payment?.txHash,
        providerJobId: data.providerJobId ?? data.result?.providerJobId,
        raw: data
      };
    } catch (error) {
      throw new Error(axiosErrorMessage(error));
    }
  }

  async getStatus(deploymentId: string): Promise<DeploymentStatusResponse> {
    try {
      const endpoint = endpointPath(env.LOCUS_STATUS_ENDPOINT).replace(
        "{deploymentId}",
        encodeURIComponent(deploymentId)
      );
      const response = await this.http.get(endpoint);
      const data = response.data ?? {};

      return {
        deploymentId: data.deploymentId ?? data.id ?? deploymentId,
        status: data.status ?? data.result?.status ?? "unknown",
        stage: data.stage ?? data.result?.stage,
        providerJobId: data.providerJobId ?? data.result?.providerJobId,
        txHash: data.txHash ?? data.payment?.txHash ?? data.result?.payment?.txHash,
        raw: data
      };
    } catch (error) {
      throw new Error(axiosErrorMessage(error));
    }
  }

  async getBalance(): Promise<BalanceResponse> {
    try {
      const response = await this.http.get(endpointPath(env.LOCUS_BALANCE_ENDPOINT));
      const data = response.data ?? {};
      return {
        walletAddress: data.walletAddress ?? data.wallet?.address,
        network: data.network ?? "Base",
        currency: data.currency ?? "USDC",
        available:
          data.available ??
          data.balance ??
          data.wallet?.available ??
          data.wallet?.balance,
        raw: data
      };
    } catch (error) {
      throw new Error(axiosErrorMessage(error));
    }
  }
}

export const locusClient = new LocusClient();

