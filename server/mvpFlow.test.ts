import { describe, expect, it } from "vitest";
import { MVP_STAGES, canEnterStage, nextStage, roleForStage } from "../shared/mvpFlow";

describe("AYUCARE MVP flow contract", () => {
  it("keeps the judging journey in the requested order", () => {
    expect(MVP_STAGES.map(stage => stage.path)).toEqual([
      "/login", "/appointment", "/intake", "/doctor-review", "/consultation",
      "/prescription", "/reports", "/health-locker", "/consent", "/facility",
    ]);
  });

  it("requires the correct demo role for protected stages", () => {
    expect(roleForStage("/doctor-review")).toBe("doctor");
    expect(canEnterStage("/doctor-review", "doctor")).toBe(true);
    expect(canEnterStage("/doctor-review", "patient")).toBe(false);
    expect(canEnterStage("/login", null)).toBe(true);
  });

  it("requires the patient handoff before report review", () => {
    expect(nextStage("/prescription", "doctor")).toBe(null);
    expect(nextStage("/prescription", "patient")).toBe("/reports");
  });
});
