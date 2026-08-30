import { describe, expect, it } from "vitest";
import { navigationForRole } from "../shared/platformContracts";

describe("workspace navigation visibility", () => {
  it("keeps navigation scoped to the active role", () => {
    expect(navigationForRole("patient").map(item => item.path)).toEqual(["/patient", "/health-locker", "/consent"]);
    expect(navigationForRole("doctor").map(item => item.path)).toEqual(["/doctor", "/doctor-review", "/consultation"]);
    expect(navigationForRole("facility").map(item => item.path)).toEqual(["/facility"]);
    expect(navigationForRole("authority").map(item => item.path)).toEqual(["/authority"]);
    expect(navigationForRole(null)).toEqual([]);
  });
});
