import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { producto } from './Backend/controllers/controller.js';

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log("Se conectó a la base de datos"))
.catch((error) => console.log("Error al conectar a la base de datos: ", error));

const app = express (); // Creacion de un servidor local 
app.use(cors()); // cors para seguridad el servidor 
app.listen(4000,() => console.log("Servidor corriendo en el puerto 4000"));
producto ();