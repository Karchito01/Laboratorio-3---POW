// script.js
// Archivo base para el laboratorio.
// NO deben modificar el HTML ni el CSS, solo trabajar aquí.

// API pública: JSONPlaceholder
// Documentación: https://jsonplaceholder.typicode.com/ (solo lectura)
// Ejemplo de endpoint que usaremos:
//   https://jsonplaceholder.typicode.com/posts?userId=1

// Paso 1: Referencias a elementos del DOM (ya tienes los IDs definidos en index.html).
const postForm = document.getElementById("postForm");
const userIdInput = document.getElementById("userIdInput");
const rememberUserCheckbox = document.getElementById("rememberUser");
const statusArea = document.getElementById("statusArea");
const postsList = document.getElementById("postsList");
const clearResultsBtn = document.getElementById("clearResultsBtn");

// Claves para localStorage
const LAST_USER_ID_KEY = "lab_fetch_last_user_id";
const POSTS_DATA_KEY = "lab_fetch_posts_data";


// TODO 1:
// Al cargar la página:
// - Leer de localStorage el último userId usado (si existe) y colocarlo en el input.
//   Si hay valor, marcar el checkbox "rememberUser".
// - Leer de localStorage los posts guardados (si existen) y mostrarlos en la lista.
//   Si hay posts guardados, actualizar el área de estado indicando que se cargaron desde localStorage.
// Pista: window.addEventListener("DOMContentLoaded", ...)
DOMContentLoaded:
window.addEventListener("DOMContentLoaded", () => { 
    this.localStorage.getItem(LAST_USER_ID_KEY) ? (userIdInput.value = this.localStorage.getItem(LAST_USER_ID_KEY), rememberUserCheckbox.checked = true) : null;
    localPosts = localStorage.getItem(POSTS_DATA_KEY);
    if (localPosts) {
        const postsArray = JSON.parse(localPosts);
        showPosts(postsArray);
        statusArea.textContent = "✅ Cargados posts desde localStorage.";
        statusArea.style.color = "#28a745";
    }
});

// TODO 2:
// Manejar el evento "submit" del formulario.
// - Prevenir el comportamiento por defecto.
// - Leer el valor de userId.
// - Validar que esté entre 1 y 10 (o mostrar mensaje de error).
// - Actualizar el área de estado a "Cargando..." con una clase de loading.
// - Llamar a una función que haga la petición fetch a la API.
postForm.addEventListener("submit", (event) =>{
    event.preventDefault();
    const userId = parseInt(userIdInput.value);
    if (isNaN(userId) || userId < 1 || userId > 10) {
        statusArea.textContent = "Error: El userId debe estar entre 1 y 10.";
        statusArea.className = "error";
        return;
    }
    statusArea.textContent = "Cargando...";
    statusArea.className = "loading";
    fetchGetByUserId(userId);

});


// TODO 3:
// Implementar una función async que reciba el userId y:
// - Arme la URL: https://jsonplaceholder.typicode.com/posts?userId=VALOR
// - Use fetch para hacer la petición GET.
// - Valide que la respuesta sea ok (response.ok).
// - Convierta la respuesta a JSON.
// - Actualice el área de estado a "Éxito" o similar.
// - Muestre los resultados en la lista usando otra función (ver TODO 4).
// - Maneje errores (try/catch) y muestre mensaje de error en statusArea.
async function fetchGetByUserId(userId) {
    resultadoFetchAsync = document.getElementById("statusArea");
    try {
        const url = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        if (!url.ok){
            throw new Error("Error a la hora de hacer la peticion");
        }
        const datos = await url.json();
        const primerosTres= datos.slice(0,3);
        resultadoFetchAsync.textContent = `✅ Se obtuvieron los datos exitosamente`;
        resultadoFetchAsync.style.color = "#28a745";
        showPosts(datos);
        if (rememberUserCheckbox.checked) {
            localStorage.setItem(LAST_USER_ID_KEY, userId);
        } else {
            localStorage.removeItem(LAST_USER_ID_KEY);
        }
    } catch (error) {
      // Manejar errores con try/catch
      resultadoFetchAsync.textContent = `❌ Error: ${error.message}`;
      resultadoFetchAsync.style.color = "#dc3545";
    }
};

// TODO 4:
// Crear una función que reciba un arreglo de publicaciones y:
// - Limpie cualquier resultado previo en postsList.
// - Para cada post, cree un <li> con clase "post-item".
// - Dentro agregue un título (h3 o p con clase "post-title") y el cuerpo (p con clase "post-body").
// - Inserte los elementos en el DOM.
// - IMPORTANTE: Después de mostrar los posts, guardarlos en localStorage usando la clave POSTS_DATA_KEY.
//   Recuerda que localStorage solo guarda strings, así que usa JSON.stringify() para convertir el arreglo.
function showPosts(posts) {
    postsList.innerHTML = "";
    posts.forEach(post => {
        const li = document.createElement("li");
        li.className = "post-item";
        const title = document.createElement("h3");
        title.className = "post-title";
        title.textContent = post.title;
        const body = document.createElement("p");
        body.className = "post-body";
        body.textContent = post.body;
        li.appendChild(title);
        li.appendChild(body);
        postsList.appendChild(li);
    });
    localStorage.setItem(POSTS_DATA_KEY, JSON.stringify(posts));
};

// TODO 6:
// Agregar un evento al botón "Limpiar resultados" que:
// - Vacíe la lista de publicaciones.
// - Restablezca el mensaje de estado a "Aún no se ha hecho ninguna petición."
// - Elimine los posts guardados en localStorage (usando la clave POSTS_DATA_KEY).
clearButton = document.querySelector("#clearResultsBtn");
clearButton.addEventListener("click", () => {
    postsList.innerHTML = "";
    text = document.getElementsByClassName("status-message");
    statusArea.textContent = "Aún no se ha hecho ninguna petición.";
    statusArea.className = "status-area";
    statusArea.style.color = "#9ca3af";
    statusArea.style.fontSize = "0.85rem";
    localStorage.removeItem(POSTS_DATA_KEY);
});
