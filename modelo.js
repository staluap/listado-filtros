/* ACTIVIDAD NF4
Desarrollo Web en Entorno Cliente - iFP 2025/2026
Paula Serrano Torrecillas */

/* VARIABLES MODELO____________________________________________________________________*/
// Creamos un array vacío que almacenará todos los usuarios del JSON
let usuarios = [];


/* FUNCIONES MODELO____________________________________________________________________*/

// FUNCIÓN PARA CARGAR USUARIOS DESDE JSON CON ASYNC/AWAIT
// Introducimos esta función asíncrona en modelo por ser la más cercana a la base de datos o JSON
async function obtenerUsuarios() {
    // Guardamos en la variable respuesta los datos del JSON
    const respuesta = await fetch("usuarios.json");
    // Cuando se cumpla la primera promesa (fetch) devolvemos la respuesta en formato JSON
    return await respuesta.json();
}