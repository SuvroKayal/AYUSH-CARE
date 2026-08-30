import { describe, expect, it } from "vitest";
import { canLookupEncounter } from "../shared/platformContracts";
import { principalFromUser } from "./services/authorization";

const baseEncounter = {
  encounterId: "enc-1",
  token: "AC-AB234",
  ownerUserId: "patient-1",
  status: "waiting" as const,
  tenant: { organizationId: "org-1", facilityId: "facility-1", departmentId: "dept-1" },
};

function user(role: "user" | "admin", id = 1) {
  return { id, openId: `open-${id}`, role } as any;
}

describe("domain authorization", () => {
  it("does not promote a template user to a clinical domain role", () => {
    expect(principalFromUser(user("user"))).toBeNull();
  });

  it("maps only the authenticated template admin to a system admin principal", () => {
    expect(principalFromUser(user("admin", 7))).toEqual({ userId: "7", role: "system_admin" });
  });

  it("requires an owner match for patients", () => {
    expect(canLookupEncounter({ userId: "patient-1", role: "patient" }, baseEncounter)).toBe(true);
    expect(canLookupEncounter({ userId: "patient-2", role: "patient" }, baseEncounter)).toBe(false);
  });

  it("rejects expired and terminal encounters even for a system admin", () => {
    expect(canLookupEncounter({ userId: "7", role: "system_admin" }, { ...baseEncounter, status: "expired" })).toBe(false);
    expect(canLookupEncounter({ userId: "7", role: "system_admin" }, { ...baseEncounter, expiresAt: 100 }, 101)).toBe(false);
  });
});
