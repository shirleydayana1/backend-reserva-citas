// services/appointment.service.js
import Appointment from "../models/Appointment.model.js";

export const crearCita = (data) => {
  return Appointment.create(data);
};
