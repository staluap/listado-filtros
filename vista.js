/* ACTIVIDAD NF4
Desarrollo Web en Entorno Cliente - iFP 2025/2026
Paula Serrano Torrecillas */

/* VARIABLES DEL DOM _________________________________________________________________*/

// Nodo de la tabla donde se listan los usuarios
const tabla = document.getElementById("tabla");
// Nodo <p> del DOM que gestiona los mensajes de error
const mensajeError = document.getElementById("mensaje-error");



/* FUNCIONES VISTA____________________________________________________________________*/

// Función que crea la tabla que sirve de listado de usuarios
function mostrarUsuarios(usuarios) {
    // Introducimos en la tabla el HTML de la fila cabecera de tabla (th)
    tabla.innerHTML = `
        <tr>
            <th class="id" id="bt-id">id</th>
            <th class="nombre" id="bt-nombre">nombre</th>
            <th class="apellido" id="bt-apellido">apellido</th>
            <th class="correo">correo</th>
            <th class="foto">foto</th>
        </tr
        `;

    // Comprobamos si el array de usuarios está vacío
    if (!usuarios || usuarios.length === 0) {
        // Creamos una fila de tabla (tr) y lo guardamos en una constante 'fila'
        const fila = document.createElement("tr");
        // Introducimos una fila que ocupe las 5 columnas e indique que no hay usuarios
        fila.innerHTML = `
            <tr>
                <td colspan="5" class="td-nulo">No se han encontrado usuarios</td>
            </tr>
            `;
        // Añadimos la fila a la tabla
        tabla.appendChild(fila);
    } else {
        // Recorremos cada usuario en usuarios y por cada usuario...
        usuarios.forEach((usuario) => {
            // Creamos una fila para la tabla (tr) y lo guardamos en una constante 'fila'
            const fila = document.createElement("tr");
            // Obtenemos el índice o posición del usuario actual
            let index = usuarios.indexOf(usuario);
            // Si el nº de posición es par (su resto al dividir entre 2 es igual a 0 (0,2,4,6...))
            if (index % 2 == 0) {
                // El fondo de la fila es blanco
                fila.style.backgroundColor = 'white';
            // Si el nº de posición equivale a un impar
            } else {
                // El fondo de la fila será gris claro
                fila.style.backgroundColor = 'rgb(230, 230, 230)';
            }
            // Añadimos a la fila que se está generando las columnas con los datos o imágenes
            fila.innerHTML = `
                <td class="id">${usuario.id}</td>
                <td class="nombre">${usuario.nombre}</td>
                <td class="apellido">${usuario.apellido}</td>
                <td class="correo">${usuario.correo}</td>
                <td class="foto"><img class="user-img" src="imagen/${usuario.foto}"/></td>
            `;
            // Añadimos la fila a la tabla
            tabla.appendChild(fila);
        });
    }
}

// Función que muestra por pantalla un buscador oculto
function mostrarBuscador() {
  // Cambiamos el display que es none por defecto a block
  document.getElementById("buscador").style.display = "block";
}