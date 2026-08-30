import type { ProviderMode } from "../../shared/platformContracts";

const providerMode = (value: string | undefined): ProviderMode => {
  if (value === "PRODUCTION" || value === "SANDBOX") return value;
  return "DEMO";
};

// The managed container runs NODE_ENV=production for both the safeguarded demo and live deployments.
// Only an explicit AYUSHCARE_ENV=production opt-in may activate live-provider requirements.
const deploymentMode = process.env.AYUSHCARE_ENV ?? "demo";

export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  deploymentMode,
  allowSyntheticData: process.env.AYUSHCARE_ALLOW_SYNTHETIC_DATA === "true" || deploymentMode !== "production",
  asrMode: providerMode(process.env.AYUSHCARE_ASR_MODE),
  ttsMode: providerMode(process.env.AYUSHCARE_TTS_MODE),
  ocrMode: providerMode(process.env.AYUSHCARE_OCR_MODE),
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
};

type DeploymentGuardConfig = {
  deploymentMode: string;
  allowSyntheticData: boolean;
  asrMode: ProviderMode;
  ttsMode: ProviderMode;
  ocrMode: ProviderMode;
  databaseUrl: string;
  cookieSecret: string;
};

export function deploymentConfigError(config: DeploymentGuardConfig): string | null {
  if (config.deploymentMode !== "production") return null;
  if (config.allowSyntheticData) return "Synthetic data must be disabled in production.";
  if ([config.asrMode, config.ttsMode, config.ocrMode].some(mode => mode !== "PRODUCTION")) {
    return "Production deployment requires configured ASR, TTS, and OCR providers.";
  }
  if (!config.databaseUrl || !config.cookieSecret) {
    return "Production deployment requires DATABASE_URL and JWT_SECRET.";
  }
  return null;
}

export function assertSafeDeploymentConfig() {
  const error = deploymentConfigError(ENV);
  if (error) throw new Error(error);
}
