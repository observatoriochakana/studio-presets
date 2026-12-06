const CATEGORIAS = ["Voces", "Étnicos", "Tradicionales"];
const CONTEXTOS = [
  "Voz Masculina", "Voz Femenina", "Voz Infantil", "Voz Grave", "Voz Aguda",
  "Viento / Flauta", "Cuerda Pulsada", "Percusión Grave", 
  "Percusión Aguda", "Metálico / Armónico", "Drone / Trompa"
];

let maquinas = JSON.parse(localStorage.getItem("misMaquinas")) || [
  { id: 1, nombre: "Behringer Virtualizer 3D FX2000", tipo: "Multiefectos" },
  { id: 2, nombre: "Behringer Multicom Pro", tipo: "Compresor" },
  { id: 3, nombre: "Behringer Ultragraph Pro 31-Band", tipo: "Ecualizador" },
  { id: 4, nombre: "Allen & Heath ZED-24", tipo: "Consola" }
];

function obtenerPresetAuto(tipo, ctx) {
  if (tipo === "Ecualizador") {
    return ctx.includes("Grave") || ctx.includes("Drone")
      ? "Corte 40Hz | +3dB en 100Hz | -2dB en 400Hz | +2dB en 5kHz"
      : "HPF 80Hz | -3dB en 250Hz | +3dB en 3.15kHz | +4dB en 10kHz";
  }
  if (tipo === "Compresor") {
    return ctx.includes("Percusión")
      ? "Ratio 4:1 | Attack 15ms | Release 80ms | Threshold -12dB"
      : "Ratio 3:1 | Attack 10ms | Release Auto | Threshold -18dB";
  }
  if (tipo === "Multiefectos") {
    return ctx.includes("Flauta") || ctx.includes("Voz")
      ? "Plate Reverb | Decay 1.8s | Pre-Delay 25ms | Mix 22%"
      : "Ambience Room | Decay 0.9s | Pre-Delay 10ms | Mix 15%";
  }
  return "Gain +25dB | HPF ON (100Hz) | EQ Mid-Sweep 2.5kHz (+2dB)";
}

const VOCES = ["Voz Masculina", "Voz Femenina", "Voz Infantil", "Voz Grave", "Voz Aguda"];
const INSTRUMENTOS = [
  "Viento / Flauta", "Cuerda Pulsada", "Percusión Grave", 
  "Percusión Aguda", "Metálico / Armónico", "Drone / Trompa"
];

let presetsGuardados = JSON.parse(localStorage.getItem("misPresets")) || {};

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

function crearGraficoRack(tipo, ctx) {
  if (tipo === "Ecualizador") {
    const alturas = ctx.includes("Grave") || ctx.includes("Drone") 
      ? [20, 85, 75, 40, 30, 50, 65, 70, 50] 
      :;
    return `<div class="flex items-end gap-1.5 h-12 bg-zinc-950 p-2 rounded border border-zinc-800 mt-2">
      ${alturas.map(h => `<div class="flex-1 bg-zinc-800 h-full rounded-sm flex items-end">
        <div class="w-full bg-amber-500 rounded-sm" style="height:${h}%"></div>
      </div>`).join("")}
    </div>`;
  }
  if (tipo === "Compresor") {
    return `<div class="mt-2 bg-zinc-950 p-2 rounded border border-zinc-800 flex items-center gap-2">
      <span class="text-[10px] text-zinc-400">GR</span>
      <div class="flex-1 h-2 bg-zinc-800 rounded overflow-hidden flex">
        <div class="bg-emerald-500 w-1/2"></div><div class="bg-amber-500 w-1/4"></div><div class="bg-red-500 w-1/6"></div>
      </div>
    </div>`;
  }
  return "";
}
function renderizar() {
  const cat = document.getElementById("filtroCat").value;
  const ctx = document.getElementById("filtroCtx").value;
  const contenedor = document.getElementById("listaMaquinas");
  localStorage.setItem("misMaquinas", JSON.stringify(maquinas));

  contenedor.innerHTML = maquinas.map(m => {
    const clave = `${m.id}_${cat}_${ctx}`;
    const texto = presetsGuardados[clave] || obtenerPresetAuto(m.tipo, ctx);
    const esManual = Boolean(presetsGuardados[clave]);

    return `
    <div class="bg-zinc-900 border-2 border-zinc-800 p-4 rounded-xl shadow-lg">
      <div class="flex justify-between items-center border-b border-zinc-800 pb-2 mb-3">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full ${esManual ? 'bg-amber-400' : 'bg-emerald-500'}"></span>
          <div>
            <span class="text-[10px] uppercase tracking-wider text-zinc-400 block">${m.tipo}</span>
            <h2 class="text-base font-bold text-zinc-100">${m.nombre}</h2>
          </div>
        </div>
        <div class="flex gap-3 text-xs">
          <button onclick="editarPreset(${m.id}, '${cat}', '${ctx}')" class="text-amber-400 hover:underline">✏️ Editar</button>
          <button onclick="quitarMaquina(${m.id})" class="text-red-400 hover:underline">Quitar</button>
        </div>
      </div>
      <div class="bg-black/80 p-3 rounded border border-zinc-800 text-sm text-emerald-400 font-mono">
        ${texto}
      </div>
      ${crearGraficoRack(m.tipo, ctx)}
    </div>`;
  }).join("");
}

function editarPreset(id, cat, ctx) {
  const clave = `${id}_${cat}_${ctx}`;
  const actual = presetsGuardados[clave] || "";
  const nuevo = prompt(`Escribe tu preset personalizado para ${cat} (${ctx}):\n(Déjalo vacío para volver al automático)`, actual);
  if (nuevo === null) return;
  if (nuevo.trim() === "") delete presetsGuardados[clave];
  else presetsGuardados[clave] = nuevo.trim();
  localStorage.setItem("misPresets", JSON.stringify(presetsGuardados));
  renderizar();
}

function agregarMaquina() {
  const nombre = prompt("Nombre de la máquina (ej. Lexicon MX400):");
  if (!nombre) return;
  const tipo = prompt("Tipo: Multiefectos, Compresor, Ecualizador o Consola", "Multiefectos");
  maquinas.push({ id: Date.now(), nombre, tipo });
  renderizar();
}

function quitarMaquina(id) {
  maquinas = maquinas.filter(m => m.id !== id);
  renderizar();
}

iniciarFiltros();
