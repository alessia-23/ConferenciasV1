import { Router } from "express";
import {
    crearConferencista,
    obtenerConferencistas,
    buscarConferencista,
    actualizarConferencista,
    eliminarConferencista
} from "../controllers/conferencistaController.js";

import protegerRuta from "../middleware/authMiddleware.js";

const router = Router();

// CRUD
router.post("/crear", protegerRuta, crearConferencista);
router.get("/listar", protegerRuta, obtenerConferencistas);
router.get("/buscar", protegerRuta, buscarConferencista);
router.put("/actualizar/:id", protegerRuta, actualizarConferencista);
router.delete("/eliminar/:id", protegerRuta, eliminarConferencista);

export default router;