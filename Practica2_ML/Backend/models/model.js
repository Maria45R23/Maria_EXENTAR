import{Schema, model} from "mongoose";

const Esqueleto_de_tabla = new Schema ({
    Producto: String,
    Stock: Number,
    Precio: Number
})
export const Tabla= new model (" Tabla de productos ", Esqueleto_de_tabla)