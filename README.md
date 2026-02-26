- crear una carpeta 
- abrirla en vsc 
- inicializar el proyecto de node con npm init -y para hacer el package.json
- instalar las dependencias con : npm install express mongoose dotenv cors bcryptjs jsonwebtoken
- colocar en el package.json un type:module y en script lo siguiente "scripts": 
- {
  "start": "node src/index.js",
  "dev": "node --watch src/index.js"
}
- crear la estructura de las carpetas y demás 
- como debe estar el index 
// Importaciones
import dotenv from 'dotenv';
import app from './server.js';

// Configurar variables de entorno
dotenv.config();

// Puerto
const PORT = process.env.PORT || 3000;

// Levantar servidor
app.listen(PORT, () => {
console.log(`Servidor corriendo en el puerto ${PORT}`);
});

- como debe estar el server
// Importaciones
import express from 'express';
import cors from 'cors';

// Inicialización
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Ruta de prueba
app.get('/', (req, res) => {
res.send('Server on');
});

// Exportar app
export default app;
- colocamos el .env con las respectivas cosas 
- colocar lo del database y así 
- porner la ruta en el incex
- empezar con la creacion de modelos

mkdir src
cd src

mkdir config controllers models routes middleware
touch index.js



RAMAS
# 🔎 Ver en qué rama estás
git branch

# 🌿 Crear una nueva rama
git branch nombre-rama

# 🔄 Cambiar a una rama existente
git checkout nombre-rama

# 🚀 Crear y cambiar a una rama (forma clásica)
git checkout -b nombre-rama

# 🚀 Crear y cambiar a una rama (forma moderna recomendada)
git switch -c nombre-rama

# 🔁 Cambiar a una rama (forma moderna)
git switch nombre-rama

# 📋 Ver todas las ramas (incluye remotas)
git branch -a




# Ver en qué rama estoy
git branch

# Crear una nueva rama
git branch nombre-rama

# Cambiarme a una rama existente
git checkout nombre-rama

# Crear y cambiarme en un solo comando
git checkout -b nombre-rama

# Forma moderna (recomendada) crear y cambiar
git switch -c nombre-rama

# Cambiar a una rama existente (moderno)
git switch nombre-rama

# Ver todas las ramas (incluidas remotas)
git branch -a


<img width="760" height="236" alt="image" src="https://github.com/user-attachments/assets/44393e4d-e6f8-4d50-ba9d-fadea61d11b4" />
git checkout frontend  cambiar de rama

