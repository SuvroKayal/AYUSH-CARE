import { describe, expect, it } from "vitest";
import { answerProvenance, buildCaseSheet, detectRedFlags, nextQuestion, prescriptionHash, validateSummary } from "../shared/ayucare";
import { createDraftId, mergeSyncedDrafts } from "../shared/sync";

describe("AYUCARE intake engine", () => {
  it("branches deterministically through the schema", () => {
    expect(nextQuestion({}).id).toBe("complaint");
    expect(nextQuestion({ complaint: "Stomach pain" }).id).toBe("duration");
    expect(nextQuestion({ complaint: "Stomach pain", duration: "About 1 week" }).id).toBe("severity");
  });

  it("explains severe symptom flags without autonomous triage", () => {
    const result = detectRedFlags({ complaint: "Stomach pain", severity: "Severe" });
    expect(result.flagged).toBe(true);
    expect(result.triggers[0]).toContain("Severe");
    expect(result.autonomous).toBe(false);
    expect(result.route).toBe("doctor-queue-attention");
  });

  it("marks document values for review and validates the case sheet", () => {
    const fields = buildCaseSheet({ complaint: "Stomach pain" }, { hemoglobin: "11.2 g/dL" }, { hpi: "Intermittent discomfort" });
    expect(fields.find(field => field.key === "hemoglobin")?.status).toBe("needs-review");
    expect(fields.find(field => field.key === "hpi")?.provenance).toBe("ai-assisted-phrasing");
    expect(fields.find(field => field.key === "duration")?.status).toBe("missing");
    expect(validateSummary(fields)).toBe(true);
  });

  it("merges retried offline drafts idempotently", () => {
    const draft = { id: createDraftId({ complaint: "Stomach pain" }), answers: { complaint: "Stomach pain" }, createdAt: 1 };
    expect(mergeSyncedDrafts([], [draft, draft])).toHaveLength(1);
    expect(mergeSyncedDrafts([draft], [draft])).toHaveLength(1);
  });

  it("labels transcript-backed answers and clinician verification deterministically", () => {
    expect(answerProvenance("complaint", { complaint: "Stomach pain", transcript_complaint: "My stomach hurts" })).toContain("Transcript captured");
    expect(answerProvenance("complaint", { complaint: "Stomach pain" }, true)).toBe("Clinician verified");
  });

  it("produces a stable integrity hash for an unchanged prescription", () => {
    const prescription = { patientId: "p-01", doctorId: "d-01", items: [{ medicine: "Triphala", dosage: "1 tablet", frequency: "Night" }], timestamp: 1700000000000 };
    expect(prescriptionHash(prescription)).toBe(prescriptionHash(prescription));
    expect(prescriptionHash(prescription)).toHaveLength(64);
  });
});
