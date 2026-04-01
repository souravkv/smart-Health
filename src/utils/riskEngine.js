export function riskClass(symptoms) {
  const high = ["bloody diarrhea", "severe dehydration", "persistent vomiting"];
  if (symptoms.some(s => high.includes(s)) || symptoms.length > 4) return "high";
  if (symptoms.includes("fever") &&
      (symptoms.includes("diarrhea") || symptoms.includes("vomiting"))) return "medium";
  return "low";
}
