import { Router } from "express";
import {
    crearReserva,
    obtenerReservas,
    buscarReserva,
    actualizarReserva,
    eliminarReserva
} from "../controllers/reservaController.js";

import protegerRuta from "../middleware/authMiddleware.js";

const router = Router();

// CRUD
router.post("/crear", protegerRuta, crearReserva);
router.get("/listar", protegerRuta, obtenerReservas);
router.get("/buscar", protegerRuta, buscarReserva);
router.put("/actualizar/:id", protegerRuta, actualizarReserva);
router.delete("/eliminar/:id", protegerRuta, eliminarReserva);

export default router;