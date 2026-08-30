export type PlatformRole = "patient" | "doctor" | "hospital_admin" | "system_admin";

export type TenantContext = {
  organizationId: string;
  facilityId: string;
  departmentId?: string;
};

export type AuthenticatedPrincipal = {
  userId: string;
  role: PlatformRole;
  tenant?: TenantContext;
};

export type ProtectedResource = {
  ownerUserId?: string;
  tenant?: TenantContext;
};

export function canAccessResource(principal: AuthenticatedPrincipal, resource: ProtectedResource) {
  if (principal.role === "system_admin") return true;
  if (principal.role === "patient") return resource.ownerUserId === principal.userId;
  if (!principal.tenant || !resource.tenant) return false;
  if (principal.tenant.organizationId !== resource.tenant.organizationId) return false;
  if (principal.tenant.facilityId !== resource.tenant.facilityId) return false;
  if (principal.role === "doctor" && principal.tenant.departmentId && resource.tenant.departmentId) {
    return principal.tenant.departmentId === resource.tenant.departmentId;
  }
  return principal.role === "doctor" || principal.role === "hospital_admin";
}

export type EncounterStatus = "created" | "waiting" | "urgent" | "assigned" | "in_consultation" | "completed" | "cancelled" | "expired";

export type EncounterAccessContext = ProtectedResource & {
  encounterId: string;
  token: string;
  status: EncounterStatus;
  assignedDoctorUserId?: string;
  expiresAt?: number;
};

/**
 * Object-level policy for encounter lookup. The UI may use this for affordances,
 * but the server must call the same policy only after loading the encounter by
 * token from its private persistence layer.
 */
export function canLookupEncounter(principal: AuthenticatedPrincipal, encounter: EncounterAccessContext, now = Date.now()) {
  if (!encounter.token || encounter.expiresAt !== undefined && encounter.expiresAt <= now) return false;
  if (["cancelled", "expired"].includes(encounter.status)) return false;
  if (principal.role === "system_admin") return true;
  if (principal.role === "patient") return encounter.ownerUserId === principal.userId;
  if (!canAccessResource(principal, encounter)) return false;
  if (principal.role === "doctor" && encounter.assignedDoctorUserId && encounter.assignedDoctorUserId !== principal.userId) return false;
  return principal.role === "doctor" || principal.role === "hospital_admin";
}

export type ProviderMode = "DEMO" | "SANDBOX" | "PRODUCTION";
export type ProviderResult<T> = { mode: ProviderMode; status: "mocked" | "sent" | "accepted" | "failed"; data?: T; externalReference?: string };

export interface ASRProvider { transcribe(input: { audioKey: string; language: string }): Promise<ProviderResult<{ transcript: string }>>; }
export interface TTSProvider { synthesize(input: { text: string; language: string }): Promise<ProviderResult<{ audioKey: string }>>; }
export interface OCRProvider { extract(input: { documentKey: string; language?: string }): Promise<ProviderResult<{ text: string }>>; }
export interface DocumentClassifier { classify(input: { text: string }): Promise<ProviderResult<{ type: string }>>; }
export interface ClinicalEntityExtractor { extract(input: { text: string }): Promise<ProviderResult<{ entities: Array<{ name: string; value: string; confidence: number }> }>>; }
export interface DocumentNormalizer { normalize(input: { entities: Array<{ name: string; value: string; confidence: number }> }): Promise<ProviderResult<{ entities: Array<{ name: string; value: string; confidence: number }> }>>; }
export interface ABDMProvider { exchange(input: { resourceType: string; payload: unknown; consentId: string }): Promise<ProviderResult<{ transactionId: string }>>; }
export interface HISProvider { submit(input: { encounterId: string; payload: unknown; idempotencyKey: string }): Promise<ProviderResult<{ externalId: string }>>; }

export type WorkspaceRole = "patient" | "doctor" | "facility" | "authority";
export const workspaceNavigation: Record<WorkspaceRole, Array<{ path: string; label: string }>> = {
  patient: [{ path: "/patient", label: "My journey" }, { path: "/health-locker", label: "Health Locker" }, { path: "/consent", label: "Consent" }],
  doctor: [{ path: "/doctor", label: "Token lookup" }, { path: "/doctor-review", label: "OPD review" }, { path: "/consultation", label: "Consultation" }],
  facility: [{ path: "/facility", label: "Facility dashboard" }],
  authority: [{ path: "/authority", label: "Admin dashboard" }],
};

export function navigationForRole(role: WorkspaceRole | null) {
  return role ? workspaceNavigation[role] : [];
}

export function createClientEncounterToken() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(5);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  return `AC-${Array.from(bytes, byte => alphabet[byte % alphabet.length]).join("")}`;
}
