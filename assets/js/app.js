/**
 * API REST #1 - Rick and Morty
 *
 * Objetivos:
 * - Obtener personajes desde el endpoint:
 *   https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10
 * - Mostrar lista con: id, name, species, image
 * - Agrupar por species (lista ordenada)
 * - Mostrar ficha individual
 * - Optimización: fetch SOLO la primera vez. Luego usar caché (memoria).
 */

// Endpoint fijo del ejercicio
const ENDPOINT = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";

/**
 * Cache en memoria:
 * - null => aún no hemos cargado nada
 * - []   => lista de personajes ya cargada
 */
let personajesCache = null;

/* ========= DOM ========= */
const btnFetch = document.querySelector("#btnFetch");
const btnListar = document.querySelector("#btnListar");
const btnAgrupar = document.querySelector("#btnAgrupar");
const selectPersonaje = document.querySelector("#selectPersonaje");
const btnFicha = document.querySelector("#btnFicha");
const statusText = document.querySelector("#statusText");
const output = document.querySelector("#output");

/* ========= Helpers UI ========= */
function setStatus(texto) {
  statusText.textContent = `Estado: ${texto}`;
}

function limpiarOutput() {
  output.innerHTML = `<p class="muted">Aquí se mostrará la lista / agrupación / ficha.</p>`;
}

/**
 * Pequeña utilidad: crea elementos
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* =========================================================
   1) Cargar datos (con optimización)
   ========================================================= */

/**
 * Carga los personajes desde la API SOLO si no están en caché.
 * Si ya están en caché, retorna esos datos sin hacer fetch.
 */
async function getPersonajes() {
  // Si ya hay caché, devolvemos eso.
  if (Array.isArray(personajesCache)) {
    console.log("📦 Usando datos desde caché (NO se llama a la API).");
    setStatus("usando caché local (sin fetch)");
    return personajesCache;
  }

  console.log("🌐 Llamando a la API por primera vez...");
  setStatus("cargando desde API…");

  const res = await fetch(ENDPOINT);

  // Manejo básico de error HTTP
  if (!res.ok) {
    throw new Error(`Error HTTP: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  // Guardamos en caché para próximas veces
  personajesCache = data;

  console.log("✅ Datos recibidos y guardados en caché:", personajesCache);
  setStatus("datos cargados desde API y guardados en caché");

  return personajesCache;
}

/* =========================================================
   2) Render: lista de personajes
   ========================================================= */

function renderLista(personajes) {
  limpiarOutput();

  const ul = el("ul", "list");
  personajes.forEach((p) => {
    const li = el("li");
    li.textContent = `ID: ${p.id} - Nombre: ${p.name} - Especie: ${p.species}`;
    ul.appendChild(li);
  });

  output.appendChild(ul);
}

/* =========================================================
   3) Agrupar por especie (ordenado)
   ========================================================= */

/**
 * Agrupa usando reduce:
 * {
 *   "Human": [personaje1, personaje2...],
 *   "Alien": [...]
 * }
 */
function agruparPorEspecie(personajes) {
  return personajes.reduce((acc, p) => {
    const key = p.species || "Unknown";
    if (!acc[key]) acc[key] = [];
    acc[key].push(p);
    return acc;
  }, {});
}

function renderAgrupadoPorEspecie(personajes) {
  limpiarOutput();

  const grupos = agruparPorEspecie(personajes);

  // Ordenamos las especies alfabéticamente
  const especiesOrdenadas = Object.keys(grupos).sort((a, b) => a.localeCompare(b));

  especiesOrdenadas.forEach((especie) => {
    // Ordenamos personajes por nombre dentro de cada especie (opcional pero bonito)
    const items = grupos[especie].slice().sort((a, b) => a.name.localeCompare(b.name));

    const box = el("div", "group");
    const h3 = el("h3", null, especie);
    box.appendChild(h3);

    const ul = el("ul", "list");
    items.forEach((p) => {
      const li = el("li");
      li.textContent = `- ${p.name} (ID: ${p.id})`;
      ul.appendChild(li);
    });

    box.appendChild(ul);
    output.appendChild(box);
  });
}

/* =========================================================
   4) Ficha individual
   ========================================================= */

function renderFicha(personaje) {
  limpiarOutput();

  const card = el("div", "card-persona");

  const img = document.createElement("img");
  img.src = personaje.image;
  img.alt = `Imagen de ${personaje.name}`;

  const info = el("div", "kv");
  info.appendChild(el("div", null, `ID: ${personaje.id}`));
  info.appendChild(el("div", null, `Nombre: ${personaje.name}`));
  info.appendChild(el("div", null, `Especie: ${personaje.species}`));

  card.appendChild(img);
  card.appendChild(info);

  output.appendChild(card);
}

/* =========================================================
   5) Poblar select para ficha
   ========================================================= */

function poblarSelect(personajes) {
  selectPersonaje.innerHTML = ""; // limpiamos
  const opt0 = document.createElement("option");
  opt0.value = "";
  opt0.textContent = "Selecciona un personaje…";
  selectPersonaje.appendChild(opt0);

  personajes.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = String(p.id);
    opt.textContent = `${p.id} - ${p.name}`;
    selectPersonaje.appendChild(opt);
  });

  selectPersonaje.disabled = false;
  btnFicha.disabled = false;
}

/* =========================================================
   Eventos de botones
   ========================================================= */

btnFetch.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderLista(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al cargar datos");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});

/**
 * Mostrar lista local:
 * - si no hay caché aún, cargamos (una vez) y mostramos
 * - si ya hay caché, mostramos sin fetch
 */
btnListar.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderLista(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al mostrar lista");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});

btnAgrupar.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderAgrupadoPorEspecie(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al agrupar");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});

btnFicha.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    const id = Number(selectPersonaje.value);

    if (!id) {
      output.innerHTML = `<p>⚠️ Selecciona un personaje primero.</p>`;
      return;
    }

    const personaje = personajes.find((p) => p.id === id);

    if (!personaje) {
      output.innerHTML = `<p>⚠️ No se encontró el personaje con ID ${id}.</p>`;
      return;
    }

    renderFicha(personaje);
  } catch (err) {
    console.error(err);
    setStatus("error al mostrar ficha");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});