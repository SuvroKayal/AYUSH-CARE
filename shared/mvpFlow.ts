export const MVP_STAGES = [
  { path: "/login", label: "Login", role: null },
  { path: "/appointment", label: "Appointment", role: "patient" },
  { path: "/intake", label: "AI intake", role: "patient" },
  { path: "/doctor-review", label: "Doctor review", role: "doctor" },
  { path: "/consultation", label: "Consultation", role: "doctor" },
  { path: "/prescription", label: "Prescription", role: "doctor" },
  { path: "/reports", label: "Report review", role: "patient" },
  { path: "/health-locker", label: "Health Locker", role: "patient" },
  { path: "/consent", label: "Consent", role: "patient" },
  { path: "/facility", label: "Facility dashboard", role: "facility" },
] as const;

export type MvpStagePath = (typeof MVP_STAGES)[number]["path"];
export type MvpRole = "patient" | "doctor" | "facility" | "authority";

export function roleForStage(path: string): MvpRole | null {
  if (path === "/authority" || path === "/admin") return "authority";
  return MVP_STAGES.find(stage => stage.path === path)?.role ?? null;
}

export function stageIndex(path: string) {
  return MVP_STAGES.findIndex(stage => stage.path === path);
}

export function canEnterStage(path: string, role: MvpRole | null) {
  const requiredRole = roleForStage(path);
  return requiredRole === null || requiredRole === role;
}

export function nextStage(path: string, role: MvpRole | null) {
  const current = stageIndex(path);
  const next = MVP_STAGES[current + 1];
  if (!next || !canEnterStage(next.path, role)) return null;
  return next.path;
}
