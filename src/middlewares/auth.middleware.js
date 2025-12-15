import jwt from "jsonwebtoken";

const JWT_SECRET = "clave_super_secreta";

export function auth(req, res, next) {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: "No autorizado" });
  }

  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Token inválido" });
  }
}
