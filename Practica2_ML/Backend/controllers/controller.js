import {Tabla} from "../models/model.js";

Tabla.create({
    Producto: "Libro",
    Stock: 23,
    Precio: 234
}, 
{
    Producto: "Cuaderno",
    Stock: 3,
    Precio: 30
}, 
{
    Producto: "Goma",
    Stock: 57,
    Precio: 10
})
export const producto = () => console.log ("Llamando al controlador en appp");