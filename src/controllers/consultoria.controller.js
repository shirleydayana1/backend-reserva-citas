let consultoriaPacientes = [];
const MAX_CONSULTORIA = 80;

// REGISTRAR
export const registrar = (req, res) => {
  if (consultoriaPacientes.length >= MAX_CONSULTORIA) {
    return res.status(400).json({ message: "Máximo 80 pacientes" });
  }

  const paciente = {
    id: consultoriaPacientes.length + 1,
    ...req.body
  };

  consultoriaPacientes.push(paciente);

  res.json({ message: "Paciente registrado", paciente });
};

// LISTAR
export const listar = (req, res) => {
  res.json(consultoriaPacientes);
};

// BUSCAR (nombre o DNI)
export const buscar = (req, res) => {
  const { q } = req.query;

  const resultado = consultoriaPacientes.filter(p =>
    p.nombre?.toLowerCase().includes(q.toLowerCase()) ||
    p.dni?.includes(q)
  );

  res.json(resultado);
};

// EDITAR
export const editar = (req, res) => {
  const id = parseInt(req.params.id);
  const paciente = consultoriaPacientes.find(p => p.id === id);

  if (!paciente) {
    return res.status(404).json({ message: "Paciente no encontrado" });
  }

  Object.assign(paciente, req.body);
  res.json({ message: "Paciente actualizado", paciente });
};

// ELIMINAR
export const eliminar = (req, res) => {
  const id = parseInt(req.params.id);
  consultoriaPacientes = consultoriaPacientes.filter(p => p.id !== id);

  res.json({ message: "Paciente eliminado" });
};
