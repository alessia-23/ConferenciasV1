import Conferencista from "../models/Conferencista.js";
import mongoose from "mongoose";

// CREAR
const crearConferencista = async (req, res) => {
    try {
        const {
            nombre, apellido, cedula, genero,
            ciudad, direccion, fecha_nacimiento,
            telefono, email, empresa
        } = req.body;
        if (!nombre || !apellido || !cedula) {
            return res.status(400).json({
                error: "Campos obligatorios incompletos"
            });
        }
        const existe = await Conferencista.findOne({ cedula });
        if (existe) {
            return res.status(400).json({
                error: "La cédula ya está registrada"
            });
        }
        const conferencista = new Conferencista({
            nombre, apellido, cedula, genero,
            ciudad, direccion, fecha_nacimiento,
            telefono, email, empresa
        });
        await conferencista.save();
        res.status(201).json({
            message: "Conferencista creado correctamente",
            conferencista
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: "Error del servidor" });
    }
};

// OBTENER TODOS
const obtenerConferencistas = async (req, res) => {
    try {
        const conferencistas = await Conferencista.find();
        res.json({ conferencistas });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

// BUSCAR POR CEDULA O APELLIDO
const buscarConferencista = async (req, res) => {
    try {
        let { cedula, apellido } = req.query;
        if (!cedula && !apellido) {
            return res.status(400).json({
                error: "Debe enviar cédula o apellido"
            });
        }
        let filtro = {};
        if (cedula) filtro.cedula = cedula.trim();
        if (apellido) filtro.apellido = { $regex: apellido.trim(), $options: "i" };
        const conferencistas = await Conferencista.find(filtro);
        if (conferencistas.length === 0) {
            return res.status(404).json({
                error: "No se encontraron conferencistas"
            });
        }
        res.json({ conferencistas });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

// ACTUALIZAR
const actualizarConferencista = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no válido" });
        }
        const conferencista = await Conferencista.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!conferencista) {
            return res.status(404).json({
                error: "Conferencista no encontrado"
            });
        }
        res.json({
            message: "Conferencista actualizado correctamente",
            conferencista
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                error: "La cédula ya está registrada"
            });
        }
        res.status(500).json({ error: "Error del servidor" });
    }
};

// ELIMINAR
const eliminarConferencista = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no válido" });
        }
        const conferencista = await Conferencista.findByIdAndDelete(id);
        if (!conferencista) {
            return res.status(404).json({
                error: "Conferencista no encontrado"
            });
        }
        res.json({ message: "Conferencista eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

export {
    crearConferencista,
    obtenerConferencistas,
    buscarConferencista,
    actualizarConferencista,
    eliminarConferencista
};