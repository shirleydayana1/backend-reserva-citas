import express from "express";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";

connectDB();


import authRoutes from "./routes/auth.routes.js";
import pediatriaRoutes from "./routes/pediatria.routes.js";
import ginecologiaRoutes from "./routes/ginecologia.routes.js";
import consultoriaRoutes from "./routes/consultoria.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

// RUTAS
app.use("/", authRoutes);
app.use("/pediatria", pediatriaRoutes);
app.use("/ginecologia", ginecologiaRoutes);
app.use("/consultoria", consultoriaRoutes);

app.listen(3000, () => {
  console.log(" Servidor corriendo en puerto 3000");
});
