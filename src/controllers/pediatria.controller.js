let pediatriaPacientes = [];
const MAX_PACIENTES = 80;

export const registrar = (req, res) => {
  if (pediatriaPacientes.length >= MAX_PACIENTES) {
    return res.status(400).json({ message: "Capacidad máxima alcanzada" });
  }

  const {
    nombre, apellidos, dni, jiron,
    telefono, fecha, hora, tipoControl
  } = req.body;

  if (!nombre || !apellidos || !dni || !jiron || !telefono || !fecha || !hora || !tipoControl) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  const paciente = {
    id: pediatriaPacientes.length + 1,
    ...req.body
  };

  pediatriaPacientes.push(paciente);
  res.json({ message: "Paciente registrado", paciente });
};

export const listar = (req, res) => {
  res.json(pediatriaPacientes);
};

export const editar = (req, res) => {
  const paciente = pediatriaPacientes.find(p => p.id == req.params.id);
  if (!paciente) return res.status(404).json({ message: "No encontrado" });

  Object.assign(paciente, req.body);
  res.json({ message: "Paciente actualizado", paciente });
};

export const eliminar = (req, res) => {
  pediatriaPacientes = pediatriaPacientes.filter(p => p.id != req.params.id);
  res.json({ message: "Paciente eliminado" });
};
