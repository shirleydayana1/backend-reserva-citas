import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  department: {
    type: String,
    enum: ["pediatria", "ginecologia", "consulta_medica"],
    required: true
  },
  nombre: { type: String, required: true },
  apellidos: { type: String, required: true },
  dni: { type: String, required: true },
  telefono: { type: String, required: true },
  direccion: { type: String, required: true },
  fecha: { type: Date, required: true },
  hora: { type: String, required: true },
  tipo_consulta: {
    type: String,
    enum: ["primera vez", "control", "emergencia", "procedimientos"],
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
