/**
 * Risk Calculation Engine for MediNest
 * Determines risk level based on health parameters
 */

export const calculateRisk = (data) => {
  const { hb, bp_systolic, bp_diastolic, age, weight, symptoms = [] } = data;
  const reasons = [];
  let riskLevel = "LOW";

  // Hb (Hemoglobin) Logic
  if (hb < 7) {
    riskLevel = "HIGH";
    reasons.push("Critical Anemia (Hb < 7)");
  } else if (hb < 10) {
    if (riskLevel !== "HIGH") riskLevel = "MEDIUM";
    reasons.push("Moderate Anemia (Hb < 10)");
  }

  // Blood Pressure Logic
  if (bp_systolic > 160 || bp_diastolic > 110) {
    riskLevel = "HIGH";
    reasons.push("Severe Hypertension");
  } else if (bp_systolic > 140 || bp_diastolic > 90) {
    if (riskLevel !== "HIGH") riskLevel = "MEDIUM";
    reasons.push("Mild/Moderate Hypertension");
  }

  // Age Logic
  if (age < 18 || age > 35) {
    if (riskLevel === "LOW") riskLevel = "MEDIUM";
    reasons.push(age < 18 ? "Adolescent Pregnancy" : "Advanced Maternal Age");
  }

  // Symptoms Logic
  if (symptoms.includes('Severe Headache') || symptoms.includes('Blurry Vision') || symptoms.includes('Swelling')) {
    riskLevel = "HIGH";
    reasons.push("Preeclampsia Symptoms Detected");
  }

  return {
    level: riskLevel,
    reasons: reasons,
    color: riskLevel === "HIGH" ? "#ef4444" : riskLevel === "MEDIUM" ? "#f59e0b" : "#10b981"
  };
};

export const getRiskBadgeClass = (level) => {
  switch (level) {
    case "HIGH": return "bg-red-100 text-red-800 border-red-200";
    case "MEDIUM": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "LOW": return "bg-green-100 text-green-800 border-green-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};
