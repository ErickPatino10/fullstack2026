// Requerir modulos
import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import router from "./routers/veterinario_routes.js"; // <-- Ajusta el nombre si tu carpeta o archivo se llama distinto

// Inicializadores
const app = express();

// Configuraciones
dotenv.config();

// Middlewares
app.use(express.json());
app.use(cors())

// Rutas
app.use("/api", router);

// Configuraciones globales
app.set("port", process.env.PORT || 3000);

// Exportar la instancia express mediante la variable app
export default app;
