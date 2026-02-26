import Auditorio from "../models/Auditorio.js";
import mongoose from "mongoose";

// CREAR
const crearAuditorio = async (req, res) => {
    try {
        const { codigo, nombre, ubicacion, capacidad, descripcion } = req.body;
        if (!codigo || !nombre) {
            return res.status(400).json({
                error: "Campos obligatorios incompletos"
            });
        }
        const existe = await Auditorio.findOne({ codigo });
        if (existe) {
            return res.status(400).json({
                error: "El código ya está registrado"
            });
        }
        const auditorio = new Auditorio({
            codigo, nombre, ubicacion, capacidad, descripcion
        });
        await auditorio.save();
        res.status(201).json({
            message: "Auditorio creado correctamente",
            auditorio
        });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

// OBTENER TODOS
const obtenerAuditorios = async (req, res) => {
    try {
        const auditorios = await Auditorio.find();
        res.json({ auditorios });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

// BUSCAR POR CODIGO O NOMBRE
const buscarAuditorio = async (req, res) => {
    try {
        let { codigo, nombre } = req.query;
        if (!codigo && !nombre) {
            return res.status(400).json({
                error: "Debe enviar código o nombre"
            });
        }
        let filtro = {};
        if (codigo) filtro.codigo = codigo.trim();
        if (nombre) filtro.nombre = { $regex: nombre.trim(), $options: "i" };
        const auditorios = await Auditorio.find(filtro);
        if (auditorios.length === 0) {
            return res.status(404).json({
                error: "No se encontraron auditorios"
            });
        }
        res.json({ auditorios });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

// ACTUALIZAR
const actualizarAuditorio = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no válido" });
        }
        const auditorio = await Auditorio.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!auditorio) {
            return res.status(404).json({
                error: "Auditorio no encontrado"
            });
        }
        res.json({
            message: "Auditorio actualizado correctamente",
            auditorio
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                error: "El código ya está registrado"
            });
        }
        res.status(500).json({ error: "Error del servidor" });
    }
};

// ELIMINAR
const eliminarAuditorio = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "ID no válido" });
        }
        const auditorio = await Auditorio.findByIdAndDelete(id);
        if (!auditorio) {
            return res.status(404).json({
                error: "Auditorio no encontrado"
            });
        }
        res.json({ message: "Auditorio eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor" });
    }
};

export {
    crearAuditorio,
    obtenerAuditorios,
    buscarAuditorio,
    actualizarAuditorio,
    eliminarAuditorio
};