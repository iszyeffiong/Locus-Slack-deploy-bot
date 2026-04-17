export interface DeployCommandInput {
  service: string;
  environment: string;
  version?: string;
}

function sanitize(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function parseDeployCommand(
  text: string,
  defaultEnvironment: string
): DeployCommandInput {
  const normalized = sanitize(text);

  if (!normalized) {
    throw new Error(
      "Usage: /deploy <service> [environment] [version]\nExample: /deploy web-prod production v1.3.0"
    );
  }

  const parts = normalized.split(" ");
  const [serviceWithVersion, maybeEnvironment, maybeVersion] = parts;

  let service = serviceWithVersion;
  let version = maybeVersion;

  if (serviceWithVersion.includes("@")) {
    const [parsedService, parsedVersion] = serviceWithVersion.split("@");
    service = parsedService;
    version = parsedVersion;
  }

  return {
    service,
    environment: maybeEnvironment ?? defaultEnvironment,
    version
  };
}

