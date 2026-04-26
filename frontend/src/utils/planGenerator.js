/**
 * Plan Generation Utility
 * Sorts patients based on risk and distance
 */

export const generateDailyPlan = (patients) => {
  // Sort priority: HIGH > MEDIUM > LOW
  // Within same risk level, could sort by distance (mocked for now)
  
  const riskPriority = {
    "HIGH": 3,
    "MEDIUM": 2,
    "LOW": 1
  };

  const sortedPatients = [...patients].sort((a, b) => {
    // Sort by risk level first
    const riskA = riskPriority[a.riskLevel] || 0;
    const riskB = riskPriority[b.riskLevel] || 0;
    
    if (riskA !== riskB) {
      return riskB - riskA; // Higher risk first
    }
    
    // If risk is same, sort by distance (mock)
    return (a.distance || 0) - (b.distance || 0);
  });

  return sortedPatients.map((p, index) => ({
    ...p,
    visitOrder: index + 1
  }));
};
