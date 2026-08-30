import { TRPCError } from "@trpc/server";
import type { User } from "../../drizzle/schema";
import {
  canLookupEncounter,
  type AuthenticatedPrincipal,
  type EncounterAccessContext,
  type PlatformRole,
} from "../../shared/platformContracts";

/**
 * The starter auth table only contains the template's user/admin roles. A
 * regular template user is intentionally not promoted to a clinical role until
 * a production domain-role and tenant assignment is configured.
 */
export function principalFromUser(user: User | null): AuthenticatedPrincipal | null {
  if (!user) return null;
  const role: PlatformRole | null = user.role === "admin" ? "system_admin" : null;
  if (!role) return null;
  return { userId: String(user.id), role };
}

export function requireDomainPrincipal(user: User | null) {
  const principal = principalFromUser(user);
  if (!principal) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "A configured domain role and tenant assignment are required for this action.",
    });
  }
  return principal;
}

/**
 * Call this only after the server has loaded the encounter by its opaque token
 * from private persistence. Never build the encounter resource from request
 * body data in a production route.
 */
export function assertEncounterAccess(user: User | null, encounter: EncounterAccessContext, now = Date.now()) {
  const principal = requireDomainPrincipal(user);
  if (!canLookupEncounter(principal, encounter, now)) {
    throw new TRPCError({ code: "FORBIDDEN", message: "You are not authorized to access this encounter." });
  }
  return principal;
}
