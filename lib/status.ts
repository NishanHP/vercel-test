export interface HealthPayload {
  status: "ok";
  environment: string;
  timestamp: string;
}

export function buildHealthPayload(env?: string): HealthPayload {
  return {
    status: "ok",
    environment: env || "development",
    timestamp: new Date().toISOString(),
  };
}