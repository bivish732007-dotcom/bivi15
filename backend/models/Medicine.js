// backend/models/Medicine.js
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true },
    name: { type: String, required: true },      // medicine name
    dosage: { type: String, required: true },    // 500mg, 1 tablet, etc.
    schedule: { type: String, required: true },  // Morning, Night, etc.
    status: { type: String, default: "Pending" },// Pending / Taken
  },
  { timestamps: true }
);

const Medicine = mongoose.model("Medicine", medicineSchema);

export default Medicine;