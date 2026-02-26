// Importaciones
import express from 'express';
import cors from 'cors';

// Importación de rutas
import authRoutes from './routes/authRoutes.js';
import conferencistaRoutes from './routes/conferencistaRoutes.js'
import auditorioRoutes from './routes/auditorioRoutes.js'
import reservaRoutes from './routes/reservaRoutes.js'
// Inicialización
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());


// Ruta de prueba
app.get('/', (req, res) => {
res.send('Server on');
});

// Rutas
app.use('/api/auth', authRoutes); // Ruta login y registro
app.use('/api/conferencistas', conferencistaRoutes)
app.use('/api/auditorios',auditorioRoutes)
app.use('/api/reservas',reservaRoutes)

// Exportar app
export default app;