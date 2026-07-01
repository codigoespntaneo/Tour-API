const API_BASE_URL = "http://127.0.0.1:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'>
      <rect width='100' height='100' fill='#20242c'/>
      <path d='M10 75 L35 40 L50 60 L65 35 L92 75 Z' fill='#2a2e37'/>
    </svg>
  `);

// ================= STATE =================
let mountains = [];
let editingId = null;
let countryFilter = "";

// ================= DOM =================
const $ = (id) => document.getElementById(id);

const form = $("mountainForm");
const nameInput = $("name");
const countryInput = $("country");
const heightInput = $("height");
const imageInput = $("img");

const tableBody = $("mountainTableBody");
const emptyState = $("emptyState");

const requestLog = $("requestLog");

const serverDot = $("serverDot");
const serverStatus = $("serverStatus");

const imagePreviewWrap = $("imagePreviewWrap");
const imagePreview = $("imagePreview");

const submitBtn = $("submitBtn");
const cancelBtn = $("cancelEdit");

// ================= HTTP CLIENT =================
async function api(method, path, body = null) {
  const log = createLog(method, path);
  const start = performance.now();

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });

    const time = Math.round(performance.now() - start);

    let data = null;
    if (res.status !== 204) {
      data = await res.json().catch(() => null);
    }

    if (!res.ok) {
      updateLog(log, "error", res.status, time);
      throw new Error(data?.detail || "Error en servidor");
    }

    updateLog(log, "success", res.status, time);
    return data;

  } catch (err) {
    updateLog(log, "error", "OFF", 0, "Servidor no disponible");
    throw err;
  }
}

// ================= LOG UI =================
function createLog(method, path) {
  const li = document.createElement("li");
  li.className = "log-entry log-entry--pending";

  li.innerHTML = `
    <div class="log-entry__top">
      <span class="log-entry__method log-entry__method--${method}">${method}</span>
      <span class="log-entry__status">…</span>
    </div>
    <div class="log-entry__path">${path}</div>
    <div class="log-entry__meta">enviando…</div>
  `;

  requestLog.prepend(li);
  return li;
}

function updateLog(el, type, status, ms, extra = "") {
  el.className = `log-entry log-entry--${type}`;
  el.querySelector(".log-entry__status").textContent = status;
  el.querySelector(".log-entry__meta").textContent =
    extra ? `${ms} ms · ${extra}` : `${ms} ms`;
}

// ================= SERVER CHECK =================
async function checkServer() {
  try {
    await api("GET", "/");
    serverDot.className = "status-dot status-dot--on";
    serverStatus.textContent = "servidor conectado";
  } catch {
    serverDot.className = "status-dot status-dot--off";
    serverStatus.textContent = "servidor no disponible";
  }
}

// ================= READ =================
async function loadMountains() {
  try {
    const q = countryFilter ? `?country=${countryFilter}` : "";
    mountains = await api("GET", `/mountains/${q}`);
    render();
  } catch {
    tableBody.innerHTML = "";
    emptyState.hidden = false;
  }
}

// ================= RENDER =================
function render() {
  tableBody.innerHTML = "";

  if (!mountains.length) {
    emptyState.hidden = false;
    emptyState.textContent = countryFilter
      ? "No hay resultados para ese país"
      : "No hay montañas aún";
    return;
  }

  emptyState.hidden = true;

  for (const m of mountains) {
    const tr = document.createElement("tr");

    const img = m.img?.trim() || FALLBACK_IMAGE;

    tr.innerHTML = `
      <td class="col-img">
        <img class="row-thumb"
             src="${escape(img)}"
             alt="${escape(m.name)}"
             onerror="this.src='${FALLBACK_IMAGE}'">
      </td>

      <td>${escape(m.name)}</td>
      <td class="col-country">${escape(m.country)}</td>
      <td class="col-height">${format(m.height)}</td>

      <td class="col-actions">
        <button class="btn btn--ghost btn--small" data-action="edit" data-id="${m.id}">
          Editar
        </button>
        <button class="btn btn--danger-outline btn--small" data-action="delete" data-id="${m.id}">
          Eliminar
        </button>
      </td>
    `;

    tableBody.appendChild(tr);
  }
}

// ================= HELPERS =================
function format(h) {
  return `${Math.round(h).toLocaleString("es-ES")} m`;
}

function escape(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

// ================= PREVIEW IMAGE =================
imageInput.addEventListener("input", () => {
  const url = imageInput.value.trim();
  if (!url) return (imagePreviewWrap.hidden = true);

  imagePreview.src = url;
  imagePreviewWrap.hidden = false;
});

imagePreview.addEventListener("error", () => {
  imagePreviewWrap.hidden = true;
});

// ================= CREATE / UPDATE =================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: nameInput.value.trim(),
    country: countryInput.value.trim(),
    height: Number(heightInput.value),
    img: imageInput.value.trim(),
  };

  try {
    if (editingId) {
      await api("PUT", `/mountains/${editingId}/`, payload);
    } else {
      await api("POST", "/mountains/", payload);
    }

    reset();
    await loadMountains();

  } catch (err) {
    alert(err.message);
  }
});

// ================= RESET FORM =================
function reset() {
  form.reset();
  editingId = null;
  submitBtn.textContent = "Añadir montaña";
  cancelBtn.hidden = true;
  imagePreviewWrap.hidden = true;
}

// ================= EDIT =================
tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const id = btn.dataset.id;
  const m = mountains.find(x => String(x.id) === id);
  if (!m) return;

  if (btn.dataset.action === "edit") {
    editingId = m.id;

    nameInput.value = m.name;
    countryInput.value = m.country;
    heightInput.value = m.height;
    imageInput.value = m.img || "";

    imageInput.dispatchEvent(new Event("input"));

    submitBtn.textContent = "Guardar cambios";
    cancelBtn.hidden = false;

  } else if (btn.dataset.action === "delete") {
    if (!confirm("¿Eliminar esta montaña?")) return;

    api("DELETE", `/mountains/${id}/`)
      .then(loadMountains)
      .catch(err => alert(err.message));
  }
});

// ================= FILTER =================
let debounce;

$("countryFilter").addEventListener("input", (e) => {
  clearTimeout(debounce);

  debounce = setTimeout(() => {
    countryFilter = e.target.value.trim();
    loadMountains();
  }, 300);
});

// ================= EVENTS =================
$("refreshBtn").addEventListener("click", loadMountains);
$("clearLog").addEventListener("click", () => (requestLog.innerHTML = ""));
cancelBtn.addEventListener("click", reset);

// ================= INIT =================
(async function init() {
  await checkServer();
  await loadMountains();
})();