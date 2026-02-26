import mongoose from "mongoose";

const auditorioSchema = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    ubicacion: {
        type: String,
        trim: true
    },
    capacidad: {
        type: String,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    }
}, {
    timestamps: true,
    versionKey: false
});

export default mongoose.model("Auditorio", auditorioSchema);