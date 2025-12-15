import jwt from "jsonwebtoken";

const USER = {
  email: "Jhanet@gmail.com",
  password: "75734881"
};

const JWT_SECRET = "clave_super_secreta";

// LOGIN
export const login = (req, res) => {
  const { email, password } = req.body;

  if (email !== USER.email || password !== USER.password) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const token = jwt.sign(
    { email: USER.email },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 2 * 60 * 60 * 1000
  });

  res.json({ message: "Login exitoso" });
};

// LOGOUT
export const logout = (req, res) => {
  res.clearCookie("accessToken");
  res.json({ message: "Sesión cerrada" });
};
