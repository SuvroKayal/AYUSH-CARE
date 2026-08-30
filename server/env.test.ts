import { describe, expect, it } from "vitest";
import { deploymentConfigError } from "./_core/env";

const safeProductionConfig = {
  deploymentMode: "production",
  allowSyntheticData: false,
  asrMode: "PRODUCTION" as const,
  ttsMode: "PRODUCTION" as const,
  ocrMode: "PRODUCTION" as const,
  databaseUrl: "mysql://configured",
  cookieSecret: "configured-secret",
};

describe("deployment configuration guard", () => {
  it("allows the managed synthetic demo to boot without live providers", () => {
    expect(deploymentConfigError({
      ...safeProductionConfig,
      deploymentMode: "demo",
      allowSyntheticData: true,
      asrMode: "DEMO",
      ttsMode: "DEMO",
      ocrMode: "DEMO",
      databaseUrl: "",
      cookieSecret: "",
    })).toBeNull();
  });

  it("fails closed when production mode is explicitly enabled with synthetic data", () => {
    expect(deploymentConfigError({
      ...safeProductionConfig,
      allowSyntheticData: true,
    })).toBe("Synthetic data must be disabled in production.");
  });

  it("fails closed when explicit production mode lacks ASR, TTS, or OCR", () => {
    expect(deploymentConfigError({ ...safeProductionConfig, asrMode: "DEMO" })).toBe("Production deployment requires configured ASR, TTS, and OCR providers.");
    expect(deploymentConfigError({ ...safeProductionConfig, ttsMode: "SANDBOX" })).toBe("Production deployment requires configured ASR, TTS, and OCR providers.");
    expect(deploymentConfigError({ ...safeProductionConfig, ocrMode: "DEMO" })).toBe("Production deployment requires configured ASR, TTS, and OCR providers.");
  });

  it("fails closed when explicit production mode lacks database or session secrets", () => {
    expect(deploymentConfigError({ ...safeProductionConfig, databaseUrl: "" })).toBe("Production deployment requires DATABASE_URL and JWT_SECRET.");
    expect(deploymentConfigError({ ...safeProductionConfig, cookieSecret: "" })).toBe("Production deployment requires DATABASE_URL and JWT_SECRET.");
  });
});
