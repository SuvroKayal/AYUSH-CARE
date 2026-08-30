export type IntakeAnswer = { questionId: string; value: string; source: "patient" | "document" | "ai" };
export type Provenance = "patient-response" | "document-derived-unverified" | "ai-assisted-phrasing";
export type CaseField = { key: string; label: string; value: string; provenance: Provenance; status: "confirmed" | "needs-review" | "missing" };

export const intakeQuestions = [
  { id: "complaint", label: "Chief complaint", options: ["Stomach pain", "Joint pain", "Cough & fever"] },
  { id: "duration", label: "Duration", options: ["1–3 days", "About 1 week", "More than 2 weeks"] },
  { id: "severity", label: "Severity", options: ["Mild", "Moderate", "Severe"] },
  { id: "allergy", label: "Medicine allergies", options: ["None known", "Penicillin", "Other"] },
  { id: "ayush", label: "Appetite / Agni", options: ["Usual", "Reduced", "Increased"] },
] as const;

export function nextQuestion(answers: Record<string, string>) {
  if (answers.complaint === "Cough & fever" && !answers.duration) return intakeQuestions[1];
  return intakeQuestions.find(q => !answers[q.id]) ?? null;
}

export function detectRedFlags(answers: Record<string, string>) {
  const triggers: string[] = [];
  if (answers.severity === "Severe") triggers.push("Severe intensity selected");
  if (answers.complaint === "Cough & fever" && answers.duration === "More than 2 weeks") triggers.push("Cough and fever lasting more than 2 weeks");
  return { flagged: triggers.length > 0, triggers, autonomous: false, route: triggers.length ? "doctor-queue-attention" : "routine-queue" } as const;
}

export function buildCaseSheet(answers: Record<string, string>, documentValues: Record<string, string> = {}, aiPhrasing?: Record<string, string>): CaseField[] {
  const fields: CaseField[] = [
    { key: "complaint", label: "Chief complaint", value: answers.complaint ?? "", provenance: "patient-response", status: answers.complaint ? "confirmed" : "missing" },
    { key: "duration", label: "Duration", value: answers.duration ?? "", provenance: "patient-response", status: answers.duration ? "confirmed" : "missing" },
    { key: "severity", label: "Severity", value: answers.severity ?? "", provenance: "patient-response", status: answers.severity ? "confirmed" : "missing" },
    { key: "allergy", label: "Medicine allergies", value: answers.allergy ?? "", provenance: "patient-response", status: answers.allergy ? "confirmed" : "missing" },
    { key: "ayush", label: "Appetite / Agni", value: answers.ayush ?? "", provenance: "patient-response", status: answers.ayush ? "confirmed" : "missing" },
  ];
  for (const [key, value] of Object.entries(documentValues)) fields.push({ key, label: key, value, provenance: "document-derived-unverified", status: "needs-review" });
  for (const [key, value] of Object.entries(aiPhrasing ?? {})) fields.push({ key, label: key, value, provenance: "ai-assisted-phrasing", status: "needs-review" });
  return fields;
}

export function prescriptionHash(prescription: { patientId: string; doctorId: string; items: Array<{ medicine: string; dosage: string; frequency: string }>; timestamp: number }) {
  const normalized = JSON.stringify({ ...prescription, items: [...prescription.items].sort((a, b) => a.medicine.localeCompare(b.medicine)) });
  let first = 2166136261;
  for (const character of normalized) first = Math.imul(first ^ character.charCodeAt(0), 16777619);
  return Array.from({ length: 8 }, (_, index) => ((first + index * 2654435761) >>> 0).toString(16).padStart(8, "0")).join("");
}

export function validateSummary(fields: CaseField[]) {
  return fields.every(field => field.key && field.label && typeof field.value === "string" && ["confirmed", "needs-review", "missing"].includes(field.status));
}

export function answerProvenance(key: string, answers: Record<string, string>, clinicianVerified = false) {
  if (clinicianVerified) return "Clinician verified";
  if (answers[`transcript_${key}`]) return "Transcript captured · normalized from answer";
  return "Patient reported · normalized from answer";
}
