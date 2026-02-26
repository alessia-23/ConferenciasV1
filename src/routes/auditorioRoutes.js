import { Router } from "express";
import {
    crearAuditorio,
    obtenerAuditorios,
    buscarAuditorio,
    actualizarAuditorio,
    eliminarAuditorio
} from "../controllers/auditorioController.js";

import protegerRuta from "../middleware/authMiddleware.js";

const router = Router();

// CRUD
router.post("/crear", protegerRuta, crearAuditorio);
router.get("/listar", protegerRuta, obtenerAuditorios);
router.get("/buscar", protegerRuta, buscarAuditorio);
router.put("/actualizar/:id", protegerRuta, actualizarAuditorio);
router.delete("/eliminar/:id", protegerRuta, eliminarAuditorio);

export default router;