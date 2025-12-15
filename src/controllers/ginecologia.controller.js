let ginecologiaPacientes = [];
const MAX_GINECOLOGIA = 80;

// REGISTRAR
export const registrar = (req, res) => {
  if (ginecologiaPacientes.length >= MAX_GINECOLOGIA) {
    return res.status(400).json({ message: "Máximo 80 pacientes" });
  }

  const paciente = {
    id: ginecologiaPacientes.length + 1,
    ...req.body
  };

  ginecologiaPacientes.push(paciente);

  res.json({ message: "Paciente registrado", paciente });
};

// LISTAR
export const listar = (req, res) => {
  res.json(ginecologiaPacientes);
};

// EDITAR
export const editar = (req, res) => {
  const id = parseInt(req.params.id);
  const paciente = ginecologiaPacientes.find(p => p.id === id);

  if (!paciente) {
    return res.status(404).json({ message: "Paciente no encontrado" });
  }

  Object.assign(paciente, req.body);
  res.json({ message: "Paciente actualizado", paciente });
};

// ELIMINAR
export const eliminar = (req, res) => {
  const id = parseInt(req.params.id);
  ginecologiaPacientes = ginecologiaPacientes.filter(p => p.id !== id);

  res.json({ message: "Paciente eliminado" });
};
