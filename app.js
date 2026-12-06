const CATEGORIAS = ["Voces", "Étnicos", "Tradicionales"];
const VOCES = ["Voz Masculina", "Voz Femenina", "Voz Infantil", "Voz Grave", "Voz Aguda"];
const INSTRUMENTOS = ["Viento / Flauta", "Cuerda Pulsada", "Percusión Grave", "Percusión Aguda", "Metálico / Armónico", "Drone / Trompa"];

let maquinas = JSON.parse(localStorage.getItem("misMaquinas")) || [
  { id: 1, nombre: "Behringer Virtualizer 3D FX2000", tipo: "Multiefectos" },
  { id: 2, nombre: "Behringer Multicom Pro", tipo: "Compresor" },
  { id: 3, nombre: "Behringer Ultragraph Pro 31-Band", tipo: "Ecualizador" },
  { id: 4, nombre: "Allen & Heath ZED-24", tipo: "Consola" }
];
let presetsGuardados = JSON.parse(localStorage.getItem("misPresets")) || {};

function obtenerPresetAuto(tipo, ctx) {
  if (tipo === "Ecualizador") {
    return (ctx.includes("Grave") || ctx.includes("Drone"))
      ? "Corte 40Hz | +3dB en 100Hz | -2dB en 400Hz | +2dB en 5kHz"
      : "HPF 80Hz | -3dB en 250Hz | +3dB en 3.15kHz | +4dB en 10kHz";
  }
  if (tipo === "Compresor") {
    return ctx.includes("Percusión")
      ? "Ratio 4:1 | Attack 15ms | Release 80ms | Threshold -12dB"
      : "Ratio 3:1 | Attack 10ms | Release Auto | Threshold -18dB";
  }
  if (tipo === "Multiefectos") {
    return (ctx.includes("Flauta") || ctx.includes("Voz"))
      ? "Plate Reverb | Decay 1.8s | Pre-Delay 25ms | Mix 22%"
      : "Ambience Room | Decay 0.9s | Pre-Delay 10ms | Mix 15%";
  }
  return "Gain +25dB | HPF ON (100Hz) | EQ Mid-Sweep 2.5kHz (+2dB)";
}
function iniciarFiltros() {
  document.getElementById("filtroCat").innerHTML = CATEGORIAS.map(c => `<option value="${c}">${c}</option>`).join("");
  actualizarContextos();
}

function actualizarContextos() {
  const cat = document.getElementById("filtroCat").value;
  const lista = cat === "Voces" ? VOCES : INSTRUMENTOS;
  document.getElementById("filtroCtx").innerHTML = lista.map(i => `<option value="${i}">${i}</option>`).join("");
  renderizar();
}

function crearGrafico(tipo, ctx) {
  if (tipo !== "Ecualizador") return "";
  const esGrave = ctx.includes("Grave") || ctx.includes("Drone");
  const alturas = esGrave
    ? Array.of(10,15,25,55,75,85,80,70,55,45,35,30,32,40,48,50,52,55,58,62,65,68,70,68,62,55,50,45,40,35,30)
    : Array.of(10,10,12,18,30,45,50,48,40,32,28,30,38,48,55,60,65,72,78,82,80,75,70,74,80,85,82,75,65,55,45);

  const barras = alturas.map(h => `<div class="eq-col"><div class="eq-fill" style="height:${h}%"></div></div>`).join("");
  return `
    <div class="eq-wrap">
      <div class="eq-zero"></div>
      <div class="eq-bars">${barras}</div>
      <div class="eq-labels">
        <span>20Hz</span><span>63Hz</span><span>160Hz</span><span>400Hz</span><span>1kHz</span><span>2.5k</span><span>6.3k</span><span>20kHz</span>
      </div>
    </div>`;
}

function renderizar() {
  const cat = document.getElementById("filtroCat").value;
  const ctx = document.getElementById("filtroCtx").value;
  localStorage.setItem("misMaquinas", JSON.stringify(maquinas));

  document.getElementById("listaMaquinas").innerHTML = maquinas.map(m => {
    const clave = `${m.id}_${cat}_${ctx}`;
    const texto = presetsGuardados[clave] || obtenerPresetAuto(m.tipo, ctx);
    const colorLed = presetsGuardados[clave] ? "#fbbf24" : "#10b981";
    return `
      <div class="card">
        <div class="card-top">
          <div style="display:flex;align-items:center">
            <span class="led" style="background:${colorLed}"></span>
            <div><span class="tipo">${m.tipo}</span><span class="nombre">${m.nombre}</span></div>
          </div>
          <div class="acciones">
            <button style="color:#fbbf24" onclick="editarPreset(${m.id}, '${cat}', '${ctx}')">✏️ Editar</button>
            <button style="color:#f87171" onclick="quitarMaquina(${m.id})">Quitar</button>
          </div>
        </div>
        <div class="preset-box">${texto}</div>
        ${crearGrafico(m.tipo, ctx)}
      </div>`;
  }).join("");
}

function editarPreset(id, cat, ctx) {
  const clave = `${id}_${cat}_${ctx}`;
  const nuevo = prompt(`Preset para ${cat} - ${ctx}:\n(Vacío = automático)`, presetsGuardados[clave] || "");
  if (nuevo === null) return;
  if (nuevo.trim() === "") delete presetsGuardados[clave];
  else presetsGuardados[clave] = nuevo.trim();
  localStorage.setItem("misPresets", JSON.stringify(presetsGuardados));
  renderizar();
}

function agregarMaquina() {
  const nombre = prompt("Nombre de la máquina:");
  if (!nombre) return;
  const tipo = prompt("Escribe: Multiefectos, Compresor, Ecualizador o Consola", "Multiefectos");
  maquinas.push({ id: Date.now(), nombre, tipo });
  renderizar();
}

function quitarMaquina(id) {
  maquinas = maquinas.filter(m => m.id !== id);
  renderizar();
}

iniciarFiltros();
