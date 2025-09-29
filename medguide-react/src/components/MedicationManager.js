import React, { useState, useEffect } from "react";
import { getMedications, addMedication, removeMedication } from "../lib/medicationStore";

function MedicationManager() {
  const [medications, setMedications] = useState([]);
  const [newMed, setNewMed] = useState("");

  useEffect(() => {
    setMedications(getMedications());
  }, []);

  const handleAdd = () => {
    if (!newMed.trim()) return;
    const updated = addMedication(newMed);
    setMedications(updated);
    setNewMed("");
  };

  const handleRemove = (id) => {
    const updated = removeMedication(id);
    setMedications(updated);
  };

  return (
    <div className="p-4 border rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">My Medications</h2>
      <div className="flex mb-3">
        <input
          type="text"
          value={newMed}
          onChange={(e) => setNewMed(e.target.value)}
          placeholder="Enter medication"
          className="flex-grow border px-2 py-1 rounded-l"
        />
        <button
          onClick={handleAdd}
          className="px-3 bg-green-600 text-white rounded-r hover:bg-green-700"
        >
          Add
        </button>
      </div>
      <ul className="list-disc pl-5">
        {medications.map((m) => (
          <li key={m.id} className="flex justify-between items-center mb-1">
            <span>{m.name}</span>
            <button
              onClick={() => handleRemove(m.id)}
              className="text-red-600 hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MedicationManager;
