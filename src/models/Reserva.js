import mongoose from "mongoose";

const reservaSchema = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    id_auditorio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Auditorio",
        required: true
    },
    id_conferencista: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conferencista",
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

export default mongoose.model("Reserva", reservaSchema);