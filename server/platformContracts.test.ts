import { describe, expect, it } from "vitest";
import { canAccessResource } from "../shared/platformContracts";
import { createEncounterToken, isOpaqueEncounterToken } from "./services/tokens";

describe("platform authorization contracts", () => {
  it("keeps patient records owner-scoped", () => {
    const patient = { userId: "patient-a", role: "patient" as const };
    expect(canAccessResource(patient, { ownerUserId: "patient-a" })).toBe(true);
    expect(canAccessResource(patient, { ownerUserId: "patient-b" })).toBe(false);
  });

  it("keeps clinical staff inside their tenant", () => {
    const doctor = { userId: "doctor-a", role: "doctor" as const, tenant: { organizationId: "org-a", facilityId: "fac-a", departmentId: "dept-a" } };
    expect(canAccessResource(doctor, { tenant: { organizationId: "org-a", facilityId: "fac-a", departmentId: "dept-a" } })).toBe(true);
    expect(canAccessResource(doctor, { tenant: { organizationId: "org-b", facilityId: "fac-b", departmentId: "dept-a" } })).toBe(false);
    expect(canAccessResource(doctor, { tenant: { organizationId: "org-a", facilityId: "fac-a", departmentId: "dept-b" } })).toBe(false);
  });

  it("creates opaque non-sensitive encounter tokens", () => {
    const tokens = new Set(Array.from({ length: 1000 }, () => createEncounterToken()));
    expect(tokens.size).toBe(1000);
    for (const token of tokens) expect(isOpaqueEncounterToken(token)).toBe(true);
  });
});
