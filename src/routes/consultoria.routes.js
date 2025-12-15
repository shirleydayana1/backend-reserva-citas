import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import {
  registrar,
  listar,
  buscar,
  editar,
  eliminar
} from "../controllers/consultoria.controller.js";

const router = Router();

router.post("/registrar", auth, registrar);
router.get("/pacientes", auth, listar);
router.get("/buscar", auth, buscar);
router.put("/pacientes/:id", auth, editar);
router.delete("/pacientes/:id", auth, eliminar);

export default router;
