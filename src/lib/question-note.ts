/** Normalize a verified question-count note into a concise snapshot line. */
export const formatQuestionCountNote = (notes: string | undefined): string | null => {
  if (!notes) return null;
  const presented = notes.match(/\b(\d+)\s+questions?\s+are\s+presented\b/i)?.[1];
  if (!presented) return null;
  const scored =
    notes.match(/\b(\d+)(?:\s+scored)?\s+questions?\s+affect\s+the\s+score/i)?.[1] ??
    notes.match(/\b(\d+)\s+scored\b/i)?.[1];
  if (!scored) return null;
  const unscored =
    notes.match(/\b(\d+)\s+questions?\s+are\s+unscored/i)?.[1] ??
    notes.match(/\b(\d+)\s+are\s+unscored/i)?.[1] ??
    notes.match(/\b(\d+)\s+unscored\b/i)?.[1];
  return unscored
    ? `${presented} questions are presented; ${scored} scored and ${unscored} unscored.`
    : `${presented} questions are presented; ${scored} affect the score.`;
};
