// Simple local storage store for medications
const STORAGE_KEY = "medguide_medications";

/**
 * Get all medications from localStorage
 */
export function getMedications() {
  try {
    const meds = localStorage.getItem(STORAGE_KEY);
    return meds ? JSON.parse(meds) : [];
  } catch (err) {
    console.error("Error reading medications:", err);
    return [];
  }
}

/**
 * Save medications array to localStorage
 */
export function saveMedications(medications) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(medications));
  } catch (err) {
    console.error("Error saving medications:", err);
  }
}

/**
 * Add a new medication
 */
export function addMedication(name) {
  const meds = getMedications();
  const newMed = { id: Date.now(), name };
  const updated = [...meds, newMed];
  saveMedications(updated);
  return updated;
}

/**
 * Remove medication by id
 */
export function removeMedication(id) {
  const meds = getMedications();
  const updated = meds.filter(m => m.id !== id);
  saveMedications(updated);
  return updated;
}
