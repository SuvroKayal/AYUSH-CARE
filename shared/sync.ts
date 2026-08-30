export type PendingDraft = { id: string; answers: Record<string, string>; createdAt: number };

export function mergeSyncedDrafts(existing: PendingDraft[], incoming: PendingDraft[]) {
  const byId = new Map(existing.map(draft => [draft.id, draft]));
  for (const draft of incoming) byId.set(draft.id, draft);
  return Array.from(byId.values()).sort((a, b) => a.createdAt - b.createdAt);
}

export function createDraftId(answers: Record<string, string>) {
  return `draft-${Object.keys(answers).sort().map(key => `${key}:${answers[key]}`).join("|")}`;
}
