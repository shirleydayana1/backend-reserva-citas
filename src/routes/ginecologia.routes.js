import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import {
  registrar,
  listar,
  editar,
  eliminar
} from "../controllers/ginecologia.controller.js";

const router = Router();

router.post("/registrar", auth, registrar);
router.get("/pacientes", auth, listar);
router.put("/pacientes/:id", auth, editar);
router.delete("/pacientes/:id", auth, eliminar);

export default router;
