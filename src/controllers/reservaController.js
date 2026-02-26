import Reserva from "../models/Reserva.js";
import Auditorio from "../models/Auditorio.js";
import Conferencista from "../models/Conferencista.js";
import mongoose from "mongoose";

// CREAR RESERVA
const crearReserva = async (req, res) => {
    try {
        let { codigo, descripcion, id_auditorio, id_conferencista } = req.body;
        if (!codigo || !descripcion || !id_auditorio || !id_conferencista) {
            return res.status(400).json({
                msg: "Campos obligatorios incompletos"
            });
        }
        codigo = codigo.trim();
        // Validar ObjectId
        if (
            !mongoose.Types.ObjectId.isValid(id_auditorio) ||
            !mongoose.Types.ObjectId.isValid(id_conferencista)
        ) {
            return res.status(400).json({
                msg: "ID de auditorio o conferencista no válido"
            });
        }
        // Verificar existencia
        const [existeAuditorio, existeConferencista] = await Promise.all([
            Auditorio.findById(id_auditorio),
            Conferencista.findById(id_conferencista)
        ]);
        if (!existeAuditorio || !existeConferencista) {
            return res.status(404).json({
                msg: "Auditorio o conferencista no encontrados"
            });
        }
        // Validar código único
        const codigoExiste = await Reserva.findOne({ codigo });
        if (codigoExiste) {
            return res.status(400).json({
                msg: "El código de la reserva ya está en uso"
            });
        }
        // Validar duplicado auditorio + conferencista
        const yaExisteReserva = await Reserva.findOne({
            id_auditorio,
            id_conferencista
        });
        if (yaExisteReserva) {
            return res.status(400).json({
                msg: "Ya existe una reserva con este auditorio y conferencista"
            });
        }
        const reserva = await Reserva.create({
            codigo,
            descripcion,
            id_auditorio,
            id_conferencista
        });
        res.status(201).json({
            msg: "Reserva creada correctamente",
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            msg: "Error del servidor al crear reserva"
        });
    }
};

// OBTENER RESERVAS
const obtenerReservas = async (req, res) => {
    try {
        const reservas = await Reserva.find()
            .populate("id_auditorio", "codigo nombre")
            .populate("id_conferencista", "nombre apellido cedula");
        res.json({ reservas });
    } catch (error) {
        res.status(500).json({
            msg: "Error del servidor al obtener reservas"
        });
    }
};

// BUSCAR RESERVA
const buscarReserva = async (req, res) => {
    try {
        let { codigo, auditorio, conferencista } = req.query;
        if (codigo) codigo = codigo.trim();
        if (auditorio) auditorio = auditorio.trim();
        if (conferencista) conferencista = conferencista.trim();
        if (!codigo && !auditorio && !conferencista) {
            return res.status(400).json({
                msg: "Debe enviar al menos un parámetro de búsqueda"
            });
        }
        const filtro = {};
        // Buscar por código
        if (codigo) {
            filtro.codigo = { $regex: codigo, $options: "i" };
        }
        // Buscar por auditorio
        if (auditorio) {
            const auditorios = await Auditorio.find({
                $or: [
                    { codigo: { $regex: auditorio, $options: "i" } },
                    { nombre: { $regex: auditorio, $options: "i" } }
                ]
            });
            const idsAuditorios = auditorios.map(a => a._id);
            filtro.id_auditorio = { $in: idsAuditorios };
        }
        // Buscar por conferencista
        if (conferencista) {
            const conferencistas = await Conferencista.find({
                $or: [
                    { nombre: { $regex: conferencista, $options: "i" } },
                    { apellido: { $regex: conferencista, $options: "i" } },
                    { cedula: { $regex: conferencista, $options: "i" } }
                ]
            });
            const idsConferencistas = conferencistas.map(c => c._id);
            filtro.id_conferencista = { $in: idsConferencistas };
        }
        const reservas = await Reserva.find(filtro)
            .populate("id_auditorio", "codigo nombre")
            .populate("id_conferencista", "nombre apellido cedula");
        if (reservas.length === 0) {
            return res.status(404).json({
                msg: "No se encontraron reservas"
            });
        }
        res.json({ reservas });
    } catch (error) {
        res.status(500).json({
            msg: "Error del servidor al buscar reservas"
        });
    }
};

// ACTUALIZAR RESERVA
const actualizarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ msg: "ID no válido" });
        }
        const reserva = await Reserva.findById(id);
        if (!reserva) {
            return res.status(404).json({ msg: "Reserva no encontrada" });
        }
        let { codigo, descripcion, id_auditorio, id_conferencista } = req.body;
        // Validar código único
        if (codigo) {
            codigo = codigo.trim();
            const codigoExiste = await Reserva.findOne({
                codigo,
                _id: { $ne: id }
            });
            if (codigoExiste) {
                return res.status(400).json({
                    msg: "El código ya está en uso"
                });
            }
            reserva.codigo = codigo;
        }
        // Validar auditorio
        if (id_auditorio) {
            if (!mongoose.Types.ObjectId.isValid(id_auditorio)) {
                return res.status(400).json({
                    msg: "ID de auditorio no válido"
                });
            }
            const existeAuditorio = await Auditorio.findById(id_auditorio);
            if (!existeAuditorio) {
                return res.status(404).json({
                    msg: "Auditorio no encontrado"
                });
            }
            reserva.id_auditorio = id_auditorio;
        }
        // Validar conferencista
        if (id_conferencista) {
            if (!mongoose.Types.ObjectId.isValid(id_conferencista)) {
                return res.status(400).json({
                    msg: "ID de conferencista no válido"
                });
            }
            const existeConferencista = await Conferencista.findById(id_conferencista);
            if (!existeConferencista) {
                return res.status(404).json({
                    msg: "Conferencista no encontrado"
                });
            }
            reserva.id_conferencista = id_conferencista;
        }
        // Validar duplicado
        const yaExiste = await Reserva.findOne({
            id_auditorio: reserva.id_auditorio,
            id_conferencista: reserva.id_conferencista,
            _id: { $ne: id }
        });
        if (yaExiste) {
            return res.status(400).json({
                msg: "Ya existe una reserva con este auditorio y conferencista"
            });
        }
        if (descripcion !== undefined) {
            reserva.descripcion = descripcion;
        }
        await reserva.save();
        res.json({
            msg: "Reserva actualizada correctamente",
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            msg: "Error del servidor al actualizar reserva"
        });
    }
};

// ELIMINAR RESERVA
const eliminarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                msg: "ID no válido"
            });
        }
        const reserva = await Reserva.findByIdAndDelete(id);
        if (!reserva) {
            return res.status(404).json({
                msg: "Reserva no encontrada"
            });
        }
        res.json({
            msg: "Reserva eliminada correctamente"
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error del servidor"
        });
    }
};

export {
    crearReserva,
    obtenerReservas,
    buscarReserva,
    actualizarReserva,
    eliminarReserva
};