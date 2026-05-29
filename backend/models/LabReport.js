// backend/models/LabReport.js
import mongoose from "mongoose";

const labReportSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true },
    title: { type: String, required: true },     // Report title
    type: { type: String, required: true },      // Blood Test, X-Ray...
    date: { type: String, required: true },      // yyyy-mm-dd
    fileName: { type: String },   
    filePath: { type: String },               // optional file name / link
    notes: { type: String },                     // optional notes
  },
  { timestamps: true }
);

const LabReport = mongoose.model("LabReport", labReportSchema);

export default LabReport;