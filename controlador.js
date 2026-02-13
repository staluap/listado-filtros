/* ACTIVIDAD NF4
Desarrollo Web en Entorno Cliente - iFP 2025/2026
Paula Serrano Torrecillas */

/* VARIABLES CONTROLADOR  ____________________________________________________________________*/
//contadores de clicks que se aplican a tres columnas de cabecera de tabla, para afectar al orden de forma ascendente, descentente y volver a default
let clicksNombre = 0;
let clicksApellido = 0;
let clicksId = 0;

/* FUNCIONES CONTROLADOR  ____________________________________________________________________*/

// Función que controla vista y modelo para mostrar información con cierto aspecto
async function cargarUsuarios() {
  // Intentamos realizar las siguientes acciones:
  try {
    // Accedemos a la función-modelo que nos permite acceder a los datos
    usuarios = await obtenerUsuarios();
    // Una vez se cumplan las sentencias anteriores (con await) aplicamos la función-vista mostrar usuarios con los datos recogidos
    mostrarUsuarios (usuarios);
    // Además mostramos el buscador que queda oculto hasta que haya usuarios cargados y pueda usarse
    mostrarBuscador();

  // Si la carga falla enviamos un mensaje de error
  } catch (error) {
    // Introducimos el mensaje de error el el p
    mensajeError.innerText = "ERROR: Fallo en la carga de usuarios";
    // registra el error por consola
    console.error(error);
  }
}

// Función que permite filtrar usuarios según un input
function filtrarUsuarios() {
  // introducimos en una variable 'texto' el valor o contenido de campo de texto con id "filtro" (nuestro buscador)
  let texto = document.getElementById("filtro").value;
  // creamos una variable que guardará el resultado de filtrar cada usuario cuyo id contenga la cadena de texto mostrada, guardando los que coincidan
  let filtrados = usuarios.filter(u =>
    u.id.includes(texto)
  );
  // Usamos la función vista mostrarUsuarios para mostrar sólo los filtrados
  mostrarUsuarios(filtrados);
}

// Función que permite ordenar en base a el nombre
function ordenarUsuariosNombre () {
  usuarios = usuarios.sort ((a, b) => a.nombre.localeCompare(b.nombre))
  mostrarUsuarios(usuarios);
}

// Función que permite ordenar en base a el apellido
function ordenarUsuariosApellido () {
  usuarios = usuarios.sort ((a, b) => a.apellido.localeCompare(b.apellido))
  mostrarUsuarios(usuarios);
}

// Función que permite ordenar en base al id
function ordenarUsuariosId() {
  usuarios = usuarios.sort((a, b) => a.id - b.id);
  mostrarUsuarios(usuarios);
}

// Función que permite ordenar los usuarios al revés del orden actual
function invertirUsuarios() {
  usuarios = usuarios.reverse()
  mostrarUsuarios(usuarios);
}


/* PROCESAMIENTO __________________________________________________________________ */


// Indicamos que al hacer click en el botón "Cargar usuarios" se acciones el método/función "cargarUsuarios"
document.getElementById("bt-carga").addEventListener("click", cargarUsuarios);

// Indicamos que al modificar el input del campo de texto con id filtro, se accione filtrarUsuarios
document.getElementById("filtro").addEventListener("input", filtrarUsuarios);

// Hacemos un event listener que compruebe si se hace click en un th de los que funcionan como filtro
document.body.addEventListener('click', (e) => {

  // Si el target (elemento pulsado) es nombre
  if (e.target.id === 'bt-nombre') {
    // aumenta los clicks de nombre y reseteamos los demás
    clicksNombre++;
    clicksApellido = 0;
    clicksId = 0;
    // Si es el primer click
     if (clicksNombre === 1) {
        // Ordenamos por nombre alfabéticamente los usuarios y marcamos el th como filtro actual
        ordenarUsuariosNombre();
        document.getElementById("bt-nombre").style.backgroundColor = 'black';
        document.getElementById("bt-nombre").textContent = "nombre ▲";
    // Si es el segundo click
    } else if (clicksNombre === 2) {
        // Revertimos el orden por nombre alfabético del primer click
        invertirUsuarios();
        document.getElementById("bt-nombre").style.backgroundColor = 'black';
        document.getElementById("bt-nombre").textContent = "nombre ▼";
    // Si es el tercer click
    } else if (clicksNombre === 3) {
      // Recargamos el json para recuperar el orden por defecto
      cargarUsuarios();
      // Reseteamos los clicks
      clicksNombre = 0;
    }
  }
  // Si el target (elemento pulsado) es apellido
  // Repetimos la estructura pero para este elemento
  else if (e.target.id === 'bt-apellido') {
    clicksApellido++;
    clicksNombre = 0;
    clicksId = 0;
     if (clicksApellido === 1) {
        ordenarUsuariosApellido();
        document.getElementById("bt-apellido").style.backgroundColor = 'black';
        document.getElementById("bt-apellido").textContent = "apellido ▲";
    } else if (clicksApellido === 2) {
        invertirUsuarios();
        document.getElementById("bt-apellido").style.backgroundColor = 'black';
        document.getElementById("bt-apellido").textContent = "apellido ▼";
    } else if (clicksApellido === 3) {
      cargarUsuarios();
      clicksApellido = 0;
    }
  }
  // Si el target (elemento pulsado) es id
  // Repetimos la estructura pero para este elemento
  else if (e.target.id === 'bt-id') {
    clicksId++;
    clicksApellido = 0;
    clicksNombre = 0;
     if (clicksId === 1) {
        ordenarUsuariosId();
        document.getElementById("bt-id").style.backgroundColor = 'black';
        document.getElementById("bt-id").textContent = "id ▲";
    } else if (clicksId === 2) {
        invertirUsuarios();
        document.getElementById("bt-id").style.backgroundColor = 'black';
        document.getElementById("bt-id").textContent = "id ▼";
    } else if (clicksId === 3) {
      cargarUsuarios();
      clicksId = 0;
    }
  }
});
