let peliculas = [];

// Traer info
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("https://japceibal.github.io/japflix_api/movies-data.json");
    peliculas = await response.json();
  } catch (error) {
    console.error("Error al cargar las películas:", error);
  }
});

const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const lista = document.getElementById("lista");

const detalleSuperior = document.getElementById("detalle-superior");
const contenidoDetalle = document.getElementById("contenido-detalle");
const cerrarDetalle = document.getElementById("cerrar-detalle");

// Estrellas
function generarEstrellas(vote) {
  const estrellas = [];
  const puntuacion = Math.round(vote / 2); 

  for (let i = 1; i <= 5; i++) {
    if (i <= puntuacion) {
      estrellas.push('<i class="fa fa-star text-warning"></i>');
    } else {
      estrellas.push('<i class="fa fa-star-o text-secondary"></i>');
    }
  }
  return estrellas.join("");
}

// Buscador
btnBuscar.addEventListener("click", () => {
  const valor = inputBuscar.value.trim().toLowerCase();
  lista.innerHTML = "";

  if (valor === "") {
    alert("Por favor, ingresa un término de búsqueda.");
    return;
  }

  const resultados = peliculas.filter(pelicula =>
    pelicula.title.toLowerCase().includes(valor) ||
    pelicula.genres.map(g => g.name.toLowerCase()).join(" ").includes(valor) ||
    (pelicula.tagline && pelicula.tagline.toLowerCase().includes(valor)) ||
    (pelicula.overview && pelicula.overview.toLowerCase().includes(valor))
  );

  if (resultados.length === 0) {
    lista.innerHTML = "<li class='list-group-item text-light bg-dark' id='sin-resultados'>No se encontraron resultados.</li>";
    return;
  }

  for (let pelicula of resultados) {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "bg-dark", "text-light", "mb-2", "border", "border-secondary");
    li.style.cursor = "pointer";

    li.innerHTML = `
      <h5>${pelicula.title}</h5>
      <p class="text-muted">${pelicula.tagline || "Sin descripción breve"}</p>
      <div>${generarEstrellas(pelicula.vote_average)}</div>
    `;


    li.addEventListener("click", () => mostrarDetalle(pelicula));
    lista.appendChild(li);
  }
});


function mostrarDetalle(pelicula) {
  const year = pelicula.release_date ? new Date(pelicula.release_date).getFullYear() : "Desconocido";

  contenidoDetalle.innerHTML = `
    <h3>${pelicula.title}</h3>
    <p>${pelicula.overview}</p>
    <p><strong>Géneros:</strong> ${pelicula.genres.map(g => g.name).join(", ")}</p>

    <div class="dropdown">
      <button class="btn btn-dark dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
        Más información
      </button>
      <ul class="dropdown-menu">
        <li><span class="dropdown-item">Año: ${year}</span></li>
        <li><span class="dropdown-item">Duración: ${pelicula.runtime || "N/A"} min</span></li>
        <li><span class="dropdown-item">Presupuesto: $${pelicula.budget.toLocaleString()}</span></li>
        <li><span class="dropdown-item">Ganancias: $${pelicula.revenue.toLocaleString()}</span></li>
      </ul>
    </div>
  `;

  
  detalleSuperior.style.display = "block";


  const dropdownEl = contenidoDetalle.querySelector('.dropdown-toggle');
  if (dropdownEl) new bootstrap.Dropdown(dropdownEl);
}

// Cruz de cerrar
cerrarDetalle.addEventListener("click", () => {
  detalleSuperior.style.display = "none";
  contenidoDetalle.innerHTML = "";
});
