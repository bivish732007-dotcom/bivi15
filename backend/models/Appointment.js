// backend/models/Appointment.js
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true }, // யார் login பண்ணாரோ அந்த email
    doctorName: { type: String, required: true },
    department: { type: String, required: true },
    hospitalName: { type: String, required: true },
    date: { type: String, required: true },  // simple string (yyyy-mm-dd)
    time: { type: String, required: true },  // "HH:MM"
    kind: { type: String, default: "New" },  // New / Follow-up
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;