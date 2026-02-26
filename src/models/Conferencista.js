import mongoose from "mongoose";

const conferencistaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    cedula: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        validate: {
            validator: function(v) {
                return v.length === 10 && !isNaN(v);
            },
            message: "La cédula debe tener exactamente 10 números"
        }
    },
    genero: {
        type: String,
        enum: ["Masculino", "Femenino", "Otro"]
    },
    ciudad: {
        type: String,
        trim: true
    },
    direccion: {
        type: String,
        trim: true
    },
fecha_nacimiento: {
    type: Date,
    validate: {
        validator: function(value) {
            const hoy = new Date();
            const fechaMinima = new Date();
            fechaMinima.setFullYear(hoy.getFullYear() - 75);
            const fechaMaxima = new Date();
            fechaMaxima.setFullYear(hoy.getFullYear() - 18);
            return value >= fechaMinima && value <= fechaMaxima;
        },
        message: "La edad debe estar entre 18 y 75 años"
    }
},
    telefono: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                return v.length === 10 && !isNaN(v);
            },
            message: "El teléfono debe tener exactamente 10 números"
        }
    },
    email: {
        type: String,
        trim: true
    },
    empresa: {
        type: String,
        trim: true
    }
}, {
    timestamps: true,
    versionKey: false
});

export default mongoose.model("Conferencista", conferencistaSchema);