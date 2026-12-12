let esPro = localStorage.getItem("studioRackPro") === "true";

// 👇 Reemplaza estos 2 enlaces por los mismos links de pago/donación que usas en Kimün App
const LINK_PAGO_PRO = "https://link.mercadopago.cl/edicioneschakana2026";
const LINK_DONACION = "https://link.mercadopago.cl/edicioneschakana2026";
const CLAVE_ACTIVACION_PRO = "tierra12345";

function actualizarBadgePro() {
  const btn = document.getElementById("btnProHeader");
  if (!btn) return;
  if (esPro) {
    btn.innerHTML = "✅ PRO Activo";
    btn.style.color = "#34d399";
    btn.style.borderColor = "#10b981";
  }
}

function verificarPro(funcionNombre) {
  if (esPro) return true;
  abrirModalPro(funcionNombre);
  return false;
}

function abrirModalPro(funcionBloqueada = "") {
  const modal = document.getElementById("modalPro");
  modal.classList.remove("hidden");
  document.getElementById("contenidoPro").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #78350f;padding-bottom:10px;margin-bottom:12px;">
      <h2 style="color:#fbbf24;font-size:1.1rem;margin:0;">👑 StudioRack Pro & Donaciones</h2>
      <button onclick="document.getElementById('modalPro').classList.add('hidden')" class="btn-sec" style="color:#f87171;">✖</button>
    </div>

    ${funcionBloqueada ? `<div style="background:#451a03;border:1px solid #f59e0b;color:#fde68a;padding:8px;border-radius:6px;font-size:0.8rem;margin-bottom:12px;">🔒 <b>"${funcionBloqueada}"</b> es una función exclusiva de la versión PRO.</div>` : ''}

    <div style="font-size:0.84rem;color:#e7e5e4;line-height:1.45;margin-bottom:14px;">
      <b style="color:#22d3ee;">La versión gratuita incluye:</b> Modo Estudio, Racks base, Categorías y Subcategorías.<br><br>
      <b style="color:#fbbf24;">Desbloquea TODO con StudioRack PRO:</b>
      <ul style="margin:6px 0 0 18px;padding:0;color:#d6d3d1;">
        <li>🎤 <b>Modo Concierto</b> completo</li>
        <li>🎙️ <b>Microfonía</b> inteligente y <b>🔊 Amplis / PA</b></li>
        <li>📋 <b>Patch List</b> multipista, Roles (Secundario/Coro) y Gain Staging</li>
        <li>💾 Edición de presets, agregar equipos y respaldos</li>
      </ul>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
      <a href="${LINK_PAGO_PRO}" target="_blank" class="btn-add" style="text-align:center;text-decoration:none;padding:10px 8px;">💳 Adquirir PRO</a>
      <a href="${LINK_DONACION}" target="_blank" class="btn-sec" style="text-align:center;text-decoration:none;padding:10px 8px;border-color:#22d3ee;color:#22d3ee;">☕ Hacer Donación</a>
    </div>

    <div style="background:#120904;border:1px solid #5c280b;border-radius:8px;padding:10px;margin-bottom:10px;">
      <div style="font-size:0.78rem;color:#22d3ee;margin-bottom:6px;">📩 Solicito mi código, mi correo es:</div>
      <div style="display:flex;gap:6px;">
        <input type="email" id="inputCorreoSolicitud" placeholder="tu-correo@ejemplo.com" style="padding:7px;font-size:0.85rem;background:#1e1008;color:#fef3c7;border:1px solid #92400e;border-radius:6px;flex:1;">
        <button onclick="solicitarCodigoPro()" class="btn-sec" style="border-color:#22d3ee;color:#22d3ee;font-weight:bold;">Enviar</button>
      </div>
    </div>

    <div style="background:#120904;border:1px solid #5c280b;border-radius:8px;padding:10px;">
      <div style="font-size:0.78rem;color:#fcd34d;margin-bottom:6px;">🔑 ¿Ya tienes tu código de activación?</div>
      <div style="display:flex;gap:6px;">
        <input type="text" id="inputClavePro" placeholder="Ingresa tu código..." style="padding:7px;font-size:0.85rem;">
        <button onclick="activarCodigoPro()" class="btn-add">Activar</button>
      </div>
    </div>`;
}

function solicitarCodigoPro() {
  const correo = document.getElementById("inputCorreoSolicitud").value.trim();
  if (!correo || !correo.includes("@")) {
    return alert("⚠️ Por favor ingresa un correo electrónico válido.");
  }
  const asunto = encodeURIComponent("Solicitud Código StudioRack Pro");
  const cuerpo = encodeURIComponent(`Enviar código de activación para StudioRack Pro\n\nMi correo es: ${correo}`);
  window.location.href = `mailto:edicioneschakana@https://gmail.com{asunto}&body=${cuerpo}`;
}

function activarCodigoPro() {
  const val = document.getElementById("inputClavePro").value.trim().toUpperCase();
  if (val === CLAVE_ACTIVACION_PRO) {
    esPro = true;
    localStorage.setItem("studioRackPro", "true");
    document.getElementById("modalPro").classList.add("hidden");
    actualizarBadgePro();
    renderizar();
    alert("🎉 ¡StudioRack PRO desbloqueado! Todas las funciones están activas.");
  } else {
    alert("❌ Código incorrecto. Verifica tu comprobante de pago.");
  }
}


let entornoActual = localStorage.getItem("miEntorno") || "Estudio";

function cambiarEntorno(modo) {
  if (modo === "Concierto" && !verificarPro("Modo Concierto")) return;

  entornoActual = modo;
  localStorage.setItem("miEntorno", modo);
  document.getElementById("btnEstudio").classList.toggle("active", modo === "Estudio");
  document.getElementById("btnConcierto").classList.toggle("active", modo === "Concierto");
  renderizar();
  renderizarAmplis();
}

const CATEGORIAS = ["Voces", "Étnicos", "Tradicionales"];
const ROLES = ["Principal", "Secundario", "Coro"];
const VOCES = ["Voz Masculina", "Voz Femenina", "Voz Infantil", "Voz Grave", "Voz Aguda"];
const INSTRUMENTOS_ETNICOS = ["Viento / Flauta", "Cuerda Pulsada", "Percusión Grave", "Percusión Aguda", "Metálico / Armónico", "Drone / Trompa"];
const INSTRUMENTOS_TRAD = ["Viento / Flauta", "Cuerda Pulsada", "Teclado / Sintetizador", "Percusión Grave", "Percusión Aguda", "Metálico / Armónico", "Drone / Trompa"];

let maquinas = JSON.parse(localStorage.getItem("misMaquinas")) || [
  { id: 1, nombre: "Behringer Virtualizer 3D FX2000", tipo: "Multiefectos" },
  { id: 2, nombre: "Behringer Multicom Pro", tipo: "Compresor" },
  { id: 3, nombre: "Behringer Ultragraph Pro 31-Band", tipo: "Ecualizador" },
  { id: 4, nombre: "Allen & Heath ZED-24", tipo: "Consola" },
  { id: 5, nombre: "Behringer U-Phoria UMC1820 (8ch)", tipo: "Interfaz" },
  { id: 6, nombre: "Tascam US-2x2 (2ch)", tipo: "Interfaz" }
];

let presetsGuardados = JSON.parse(localStorage.getItem("misPresets")) || {};

const CURVAS_EQ = {
  "Voz Masculina":    { txt: "HPF 80Hz | +2dB en 125Hz | -3dB en 315Hz | +3dB en 3.15kHz | +2dB en 10kHz", b: Array.of(10,12,18,35,62,65,55,40,30,32,42,50,55,58,60,62,68,75,78,72,65,60,64,68,65,58,50,45,40,35,30) },
  "Voz Femenina":     { txt: "HPF 100Hz | -2dB en 250Hz | +3dB en 2.5kHz | +4dB en 8kHz | +3dB en 12.5kHz", b: Array.of(8,8,10,15,28,45,50,45,35,32,38,48,55,60,65,72,78,80,75,70,72,78,85,82,78,70,62,55,48,40,35) },
  "Voz Infantil":     { txt: "HPF 120Hz | +2dB en 400Hz | -2dB en 2kHz | +3dB en 10kHz", b: Array.of(5,5,8,10,18,35,48,52,58,62,58,52,50,50,48,42,38,40,48,55,62,68,75,80,78,70,60,52,45,38,30) },
  "Voz Grave":        { txt: "HPF 63Hz | -4dB en 160Hz | +2dB en 800Hz | +4dB en 4kHz", b: Array.of(12,18,30,45,40,30,25,30,42,52,58,62,65,62,58,62,70,78,82,78,70,65,62,60,55,50,45,40,35,30,25) },
  "Voz Aguda":        { txt: "HPF 100Hz | +3dB en 200Hz | -3dB en 3.15kHz | +2dB en 12kHz", b: Array.of(8,8,10,15,30,55,68,65,55,48,45,48,50,48,42,35,30,32,40,48,55,60,65,70,68,62,55,48,42,35,30) },
  "Viento / Flauta":  { txt: "HPF 100Hz | -3dB en 400Hz | +2dB en 1.6kHz | +4dB en 10kHz (Aire)", b: Array.of(8,8,10,15,28,45,50,45,38,30,32,42,52,60,65,68,65,60,58,62,68,75,82,88,85,78,68,58,50,42,35) },
  "Cuerda Pulsada":   { txt: "HPF 80Hz | +3dB en 125Hz | -4dB en 315Hz | +3dB en 5kHz", b: Array.of(10,12,18,35,68,72,58,38,25,28,40,50,55,58,60,62,65,68,72,78,75,70,68,70,68,62,55,48,42,35,30) },
    "Teclado / Sintetizador": { txt: "HPF 63Hz | -2dB en 315Hz (Limpieza) | +2dB en 2.5kHz | +3dB en 10kHz", b: Array.of(12,18,35,55,58,52,45,35,30,35,45,50,52,55,58,62,68,72,70,65,62,65,70,74,72,65,58,50,45,38,32) },
  "Percusión Grave":  { txt: "Corte 31Hz | +5dB en 63Hz | -4dB en 250Hz | +3dB en 2.5kHz (Ataque)", b: Array.of(15,25,55,88,92,75,45,28,25,35,45,50,52,55,60,68,72,68,60,55,50,48,45,42,38,35,30,28,25,22,20) },
  "Percusión Aguda":  { txt: "HPF 160Hz | -3dB en 500Hz | +3dB en 4kHz | +5dB en 12.5kHz (Brillo)", b: Array.of(5,5,5,8,10,15,25,40,45,35,32,40,48,52,58,65,72,78,80,78,82,88,92,90,85,78,68,58,50,42,35) },
  "Metálico / Armónico": { txt: "HPF 125Hz | -4dB en 1kHz | -3dB en 3.15kHz | +4dB en 10kHz", b: Array.of(5,5,8,12,20,38,50,52,48,42,35,28,30,38,45,42,32,35,48,58,65,72,80,85,82,75,65,55,48,40,32) },
  "Drone / Trompa":   { txt: "Corte 31Hz | +4dB en 80Hz | +3dB en 160Hz | -3dB en 500Hz | +2dB en 2kHz", b: Array.of(12,20,45,78,85,80,72,58,42,32,35,45,55,62,65,62,58,52,48,45,42,40,38,35,32,30,28,25,22,20,18) }
};

function obtenerPresetAuto(tipo, ctx, rol = null) {
  const r = rol || document.getElementById("filtroRol")?.value || "Principal";

  if (tipo === "Ecualizador") {
    const base = CURVAS_EQ[ctx]?.txt || "HPF 80Hz | Plano 0dB";
    if (r === "Secundario") return base + " | [-2dB en 3kHz p/ abrir espacio]";
    if (r === "Coro") return "HPF 130Hz | -3dB en 300Hz | -2dB en 3.15kHz | +2dB en 10kHz (Empaste)";
    return base;
  }
  if (tipo === "Compresor") {
    if (r === "Coro") return "Ratio 2.5:1 | Attack 15ms | Release 100ms | Threshold -16dB (Suave)";
    if (r === "Secundario") return "Ratio 3:1 | Attack 12ms | Release 90ms | Threshold -17dB";
    return ctx.includes("Percusión") ? "Ratio 4:1 | Attack 15ms | Release 80ms | Threshold -12dB"
      : ctx.includes("Voz") ? "Ratio 3.5:1 | Attack 8ms | Release Auto | Threshold -18dB (Al frente)"
      : "Ratio 3:1 | Attack 18ms | Release 110ms | Threshold -16dB";
  }
  if (tipo === "Multiefectos") {
    if (r === "Coro") return "Hall / Chorus Stereo | Decay 2.4s | Pre-Delay 10ms | Mix 32% (Profundidad)";
    if (r === "Secundario") return "Plate / Room | Decay 1.6s | Pre-Delay 15ms | Mix 24%";
    return ctx.includes("Flauta") || ctx.includes("Voz") ? "Plate Reverb | Decay 1.8s | Pre-Delay 28ms | Mix 18% (Claridad)"
      : ctx.includes("Percusión") ? "Ambience Room | Decay 0.7s | Pre-Delay 8ms | Mix 12%"
      : "Hall Stereo | Decay 2.0s | Pre-Delay 30ms | Mix 18%";
  }
  const panTip = r === "Principal" ? "PAN Centro" : r === "Secundario" ? "PAN L/R 35%" : "PAN L/R 60%";
  return (ctx.includes("Grave") || ctx.includes("Drone")
    ? "Gain +22dB | HPF OFF | Low +2dB"
    : "Gain +25dB | HPF ON (100Hz) | EQ Mid +2dB") + ` | ${panTip}`;
}

let bpmActual = 100;
let ultimoTap = 0;

function calcularTiemposBPM(bpm) {
  const negra = Math.round(60000 / bpm);
  const corcheaPuntillo = Math.round(negra * 0.75);
  const preDelay = Math.round(negra / 16);
  return `⏱️ 1/4: <b>${negra}ms</b> | 3/16: <b>${corcheaPuntillo}ms</b> | Pre-Delay: <b>${preDelay}ms</b>`;
}

function cambiarBPM(val) {
  bpmActual = Math.max(40, Math.min(240, parseInt(val) || 100));
  const el = document.getElementById("resultadoBPM");
  if (el) el.innerHTML = calcularTiemposBPM(bpmActual);
}

function tapTempo() {
  const ahora = Date.now();
  if (ultimoTap && (ahora - ultimoTap) < 2000) {
    const nuevoBpm = Math.round(60000 / (ahora - ultimoTap));
    const input = document.getElementById("inputBPM");
    if (input) input.value = nuevoBpm;
    cambiarBPM(nuevoBpm);
  }
  ultimoTap = ahora;
}

function crearGrafico(tipo, ctx) {
  if (tipo === "Multiefectos") {
    return `
      <div style="background:#120904;border:1px solid #5c280b;border-radius:6px;padding:8px;margin-top:8px;font-size:0.78rem;">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
          <span style="color:#fcd34d;">🥁 BPM:</span>
          <input id="inputBPM" type="number" value="${bpmActual}" oninput="cambiarBPM(this.value)" style="width:65px;padding:4px;font-size:0.85rem;">
          <button onclick="tapTempo()" class="btn-sec" style="padding:4px 10px;font-size:0.78rem;">👆 TAP</button>
        </div>
        <div id="resultadoBPM" style="color:#22d3ee;font-family:monospace;">${calcularTiemposBPM(bpmActual)}</div>
      </div>`;
  }
  if (tipo !== "Ecualizador") return "";
  const alturas = CURVAS_EQ[ctx]?.b || Array(31).fill(50);
  const barras = alturas.map(h => `<div class="eq-col"><div class="eq-fill" style="height:${h}%"></div></div>`).join("");
  return `
    <div class="eq-wrap">
      <div class="eq-zero"></div>
      <div class="eq-bars">${barras}</div>
      <div style="display:flex;justify-content:space-between;font-size:9px;color:#71717a;font-family:monospace;margin-top:6px;">
        <span>20Hz</span><span>63Hz</span><span>160Hz</span><span>400Hz</span><span>1kHz</span><span>2.5k</span><span>6.3k</span><span>20kHz</span>
      </div>
    </div>
    <details style="margin-top:8px;font-size:0.78rem;color:#fcd34d;background:#120904;border:1px solid #5c280b;border-radius:6px;padding:6px 8px;cursor:pointer;">
      <summary>🚨 Guía Rápida Anti-Acople / Limpieza (31 Bandas)</summary>
      <div style="color:#d6d3d1;margin-top:6px;line-height:1.45;">
        • <b>Zumbido / Acople grave (Bombo/Guitarra):</b> Bajar <b>100Hz - 160Hz</b><br>
        • <b>Sonido encajonado / Barro:</b> Atenuar <b>315Hz - 500Hz</b><br>
        • <b>Chillido de flauta o voz nasal:</b> Cortar <b>2.5kHz - 3.15kHz</b><br>
        • <b>Silbido agudo de condensador:</b> Bajar <b>6.3kHz - 8kHz</b>
      </div>
    </details>`;
}

function abrirModalFeedback() {
  const modal = document.getElementById("modalFeedback");
  const area = document.getElementById("textoFeedback");
  modal.classList.remove("hidden");
  if (!area.value.trim()) area.value = "Problema o sugestión: ";
  area.focus();
}

function enviarFeedback() {
  const texto = document.getElementById("textoFeedback").value.trim();
  if (!texto || texto === "Problema o sugestión:") {
    return alert("⚠️ Por favor escribe tu problema o sugestión antes de enviar.");
  }
  const asunto = encodeURIComponent("Feedback StudioRack Pro");
  const cuerpo = encodeURIComponent(texto);
  document.getElementById("modalFeedback").classList.add("hidden");
  window.location.href = `mailto:edicioneschalkana@https://gmail.com{asunto}&body=${cuerpo}`;
}

function iniciarFiltros() {
  document.getElementById("filtroCat").innerHTML = CATEGORIAS.map(c => `<option value="${c}">${c}</option>`).join("");
  document.getElementById("filtroRol").innerHTML = ROLES.map(r => `<option value="${r}">${r}</option>`).join("");
  actualizarContextos();
}

function actualizarContextos() {
  const cat = document.getElementById("filtroCat").value;
  const lista = cat === "Voces" ? VOCES : cat === "Étnicos" ? INSTRUMENTOS_ETNICOS : INSTRUMENTOS_TRAD;
  document.getElementById("filtroCtx").innerHTML = lista.map(i => `<option value="${i}">${i}</option>`).join("");
  renderizar();
}

let equipoMesaId = parseInt(localStorage.getItem("equipoMesaId")) || 4;
let pistasMesa = JSON.parse(localStorage.getItem("pistasMesa")) || [];
let editandoPistaIdx = null;

function seleccionarMesa(id) {
  equipoMesaId = parseInt(id);
  localStorage.setItem("equipoMesaId", equipoMesaId);
  renderizar();
}

function obtenerCanalesEquipo(m) {
  const n = m.nombre.toLowerCase();
  if (n.includes("2x2")) return 2;
  if (n.includes("1820") || n.includes("8ch")) return 8;
  if (n.includes("zed") || n.includes("24")) return 24;
  if (m.tipo === "Compresor") return 4;
  return 2; // EQ Gráfico Dual 31-Band y Multiefectos Estéreo = 2 canales
}

let checksHechos = JSON.parse(localStorage.getItem("checksSoundcheck")) || {};

function toggleCheck(id) {
  checksHechos[id] = !checksHechos[id];
  localStorage.setItem("checksSoundcheck", JSON.stringify(checksHechos));
  renderizar();
}

function reiniciarChecks() {
  checksHechos = {};
  localStorage.setItem("checksSoundcheck", JSON.stringify(checksHechos));
  renderizar();
}

function calcularGainStaging(p) {
  const esLinea = p.mic === "Línea / DI";
  const esCond = p.phantom;
  const esFuerte = p.ctx.includes("Percusión") || p.ctx.includes("Trompa");
  const hpf = (p.ctx.includes("Grave") || p.ctx.includes("Drone") || p.ctx.includes("Teclado")) ? "HPF OFF" : "HPF 100Hz ON";

  if (esLinea) return `🎚️ GAIN: 9 en punto (0dB) | ${hpf}`;
  if (esCond) return esFuerte ? `🎚️ GAIN: 10 en punto (+15dB / Pad) | ${hpf}` : `🎚️ GAIN: 11 en punto (+25dB) | ${hpf}`;
  return esFuerte ? `🎚️ GAIN: 11 en punto (+22dB) | ${hpf}` : `🎚️ GAIN: 2 en punto (+40dB) | ${hpf}`;
}

function generarChecklistSoundcheck(mesaActiva) {
  if (pistasMesa.length === 0) return "";
  let tareas = [];
  const con48 = pistasMesa.filter(p => p.phantom).map(p => "CH" + p.ch);
  if (con48.length) tareas.push({ id: "t48", txt: `Activar Phantom +48V en: ${con48.join(", ")}` });

  const conIns = pistasMesa.filter(p => p.insert).map(p => "CH" + p.ch);
  if (conIns.length) tareas.push({ id: "tins", txt: `Verificar cables Y-Insert en: ${conIns.join(", ")}` });

  const condEnMon = pistasMesa.filter(p => p.phantom && p.mon && p.mon !== "Sin Monitor").map(p => "CH" + p.ch);
  if (condEnMon.length) tareas.push({ id: "tmon", txt: `⚠️ Cuidado acople: Condensador en Monitor (${condEnMon.join(", ")}) — bajar 2.5kHz en AUX` });

  tareas.push({ id: "tgain", txt: `Probar ganancia PFL (picos a 0dB) en ${mesaActiva.nombre}` });

  return `
    <details style="margin-top:10px;background:#140a05;border:1px solid #92400e;border-radius:6px;padding:7px 9px;font-size:0.78rem;">
      <summary style="color:#22d3ee;font-weight:bold;cursor:pointer;">✅ Checklist Prueba de Sonido (${tareas.filter(t => checksHechos[t.id]).length}/${tareas.length})</summary>
      <div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">
        ${tareas.map(t => `
          <label style="display:flex;align-items:center;gap:6px;color:${checksHechos[t.id] ? '#71717a' : '#fef3c7'};text-decoration:${checksHechos[t.id] ? 'line-through' : 'none'};cursor:pointer;">
            <input type="checkbox" ${checksHechos[t.id] ? 'checked' : ''} onchange="toggleCheck('${t.id}')"> ${t.txt}
          </label>`).join("")}
        <button onclick="reiniciarChecks()" class="btn-sec" style="align-self:flex-start;font-size:0.7rem;padding:3px 8px;margin-top:4px;">Reiniciar lista</button>
      </div>
    </details>`;
}

function renderizar() {
  const cat = document.getElementById("filtroCat").value;
  const ctx = document.getElementById("filtroCtx").value;
  localStorage.setItem("misMaquinas", JSON.stringify(maquinas));
  localStorage.setItem("pistasMesa", JSON.stringify(pistasMesa));

  const mesas = maquinas.filter(m => m.tipo === "Consola" || m.tipo === "Interfaz");
  if (mesas.length && !mesas.some(m => m.id === equipoMesaId)) equipoMesaId = mesas[0].id;
  const mesaActiva = mesas.find(m => m.id === equipoMesaId) || { id: 4, nombre: "Allen & Heath ZED-24", tipo: "Consola" };
  const maxMesa = obtenerCanalesEquipo(mesaActiva);
  const libresMesa = Math.max(0, maxMesa - pistasMesa.length);

  const ordenadas = [...pistasMesa].sort((a, b) => a.ch - b.ch);
  const filasPistas = ordenadas.map((p) => {
    const idxReal = pistasMesa.indexOf(p);
    const rol = p.rol || "Principal";
    const iguales = ordenadas.filter(x => x.ctx === p.ctx && (x.rol || "Principal") === rol);
    const pos = iguales.indexOf(p);
    let panTxt = "C (Centro)";
    let panPos = 50;
    if (iguales.length > 1) {
      const apertura = rol === "Coro" ? 65 : rol === "Secundario" ? 45 : 35;
      const esIzq = pos % 2 === 0;
      panTxt = esIzq ? `L ${apertura}%` : `R ${apertura}%`;
      panPos = esIzq ? (50 - apertura / 2) : (50 + apertura / 2);
    }

    return `
    <div style="background:#0c0603;border:1px solid #5c280b;border-radius:6px;padding:8px 10px;margin-top:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div style="font-size:0.84rem;flex:1;">
          <strong style="color:#22d3ee;">CH ${String(p.ch).padStart(2, '0')}</strong> • <b style="color:#fef3c7;">${p.ctx}</b> <span style="color:#fbbf24;font-size:0.74rem;">[${rol}]</span> <span style="font-size:0.7rem;color:#a1a1aa;">(${p.cat})</span>
          <div style="font-size:0.75rem;color:#34d399;font-family:monospace;margin-top:2px;">
            🎙️ ${p.mic} • 🔌 ${p.conector} ${p.phantom ? '| ⚡+48V' : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:5px;">
            <span style="font-size:9px;color:#a1a1aa;font-family:monospace;">PAN: <b style="color:#fcd34d;">${panTxt}</b></span>
            <div style="flex:1;max-width:110px;height:6px;background:#27150a;border-radius:3px;position:relative;border:1px solid #5c280b;">
              <div style="position:absolute;top:-2px;left:calc(${panPos}% - 4px);width:8px;height:8px;border-radius:50%;background:#22d3ee;box-shadow:0 0 4px #22d3ee;"></div>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button onclick="abrirFormPista(${idxReal})" style="background:none;border:none;color:#fbbf24;cursor:pointer;font-size:0.85rem;">✏️</button>
          <button onclick="quitarPistaMesa(${idxReal})" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:0.85rem;">✖</button>
        </div>
      </div>
      <div style="font-size:0.72rem;color:#22d3ee;font-family:monospace;margin-top:3px;">
        ${calcularGainStaging(p)} ${p.mon && p.mon !== 'Sin Monitor' ? `• 🔊 ${p.mon} ${p.phantom ? '<span style="color:#f87171;">(⚠️Riesgo Acople)</span>' : ''}` : ''}
      </div>
      ${p.insert ? `<div style="margin-top:5px;padding:4px 6px;background:#1c0f07;border-left:2px solid #f59e0b;font-size:0.72rem;color:#fcd34d;font-family:monospace;">🎚️ Insert: ${obtenerPresetAuto("Compresor", p.ctx, rol)}</div>` : ''}
    </div>`;

  }).join("");

  const tarjetaMesa = `
    <div class="card">
      <div class="card-top" style="flex-wrap:wrap;gap:8px;">
        <div style="flex:1;min-width:200px;">
          <span class="tipo">${mesaActiva.tipo} Activa • ${maxMesa} CH Total (${libresMesa} disponibles)</span>
          <select onchange="seleccionarMesa(this.value)" style="margin-top:4px;font-weight:bold;padding:6px;">
            ${mesas.map(m => `<option value="${m.id}" ${m.id === mesaActiva.id ? 'selected' : ''}>${m.nombre}</option>`).join("")}
          </select>
        </div>
        <button class="btn-add" onclick="abrirFormPista(null)">+ Pista</button>
      </div>
      <div id="formPistaMesa" class="hidden" style="background:#140a05;border:1px solid #f59e0b;border-radius:8px;padding:10px;margin-bottom:10px;"></div>
      <div class="preset-box" style="margin-bottom:8px;">${obtenerPresetAuto(mesaActiva.tipo, ctx)}</div>
      <div style="font-size:0.78rem;color:#fcd34d;margin-bottom:4px;">🎛️ Pistas ocupadas (${pistasMesa.length}/${maxMesa}):</div>
      ${filasPistas || '<div style="font-size:0.78rem;color:#a1a1aa;font-style:italic;">Sin pistas asignadas. Pulsa "+ Pista" para agregar.</div>'}
      ${generarChecklistSoundcheck(mesaActiva)}
    </div>`;

  const otrasMaquinas = maquinas.filter(m => m.tipo !== "Consola" && m.tipo !== "Interfaz").sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  const pistasConComp = ordenadas.filter(p => p.insert).slice(0, 4);
  const pistasConFx = ordenadas.filter(p => p.fx);

  function obtenerRutaConexion(m) {
    if (m.tipo === "Compresor") return `🔌 <b>Conexión:</b> Jack <b>INSERT</b> (${pistasConComp.map(p => 'CH' + p.ch).join(', ') || 'ninguno'}) en <b>${mesaActiva.nombre}</b> → Cables Y-TRS a <b>${m.nombre}</b>.`;
    if (m.tipo === "Multiefectos") return `🔌 <b>Conexión:</b> Salida <b>AUX / FX SEND</b> de <b>${mesaActiva.nombre}</b> → Input L (Mono) de <b>${m.nombre}</b> | Output L/R → Stereo Return.`;
    if (m.tipo === "Ecualizador") return `🔌 <b>Conexión General (Master):</b> <b>MAIN OUT L/R</b> de <b>${mesaActiva.nombre}</b> → Input CH 1-2 de <b>${m.nombre}</b> → Monitores / PA.`;
    return `🔌 <b>Conexión:</b> Bus de <b>${mesaActiva.nombre}</b> → Input L/R de <b>${m.nombre}</b>.`;
  }

  const htmlOtras = otrasMaquinas.map(m => {
    const clave = `${m.id}_${cat}_${ctx}`;
    const texto = presetsGuardados[clave] || obtenerPresetAuto(m.tipo, ctx);
    const colorLed = presetsGuardados[clave] ? "#fbbf24" : "#10b981";
    const totalCh = obtenerCanalesEquipo(m);
    const usadosCh = m.tipo === "Compresor" ? pistasConComp.length : m.tipo === "Ecualizador" ? 2 : (m.tipo === "Multiefectos" && pistasConFx.length > 0) ? 2 : 0;
    const libresCh = Math.max(0, totalCh - usadosCh);

    const bloqueComp = m.tipo === "Compresor" ? `
      <div style="margin-top:8px;border-top:1px solid #5c280b;padding-top:6px;">
        <div style="font-size:0.75rem;color:#fcd34d;margin-bottom:4px;">🎚️ Pistas en Insert (${usadosCh}/${totalCh} ocupados):</div>
        ${pistasConComp.length ? pistasConComp.map((p, i) => `
          <div style="background:#0c0603;border:1px solid #451a03;border-radius:4px;padding:5px 8px;margin-top:4px;font-size:0.75rem;">
            <strong style="color:#22d3ee;">IN ${i + 1} ← CH ${String(p.ch).padStart(2, '0')} (${p.ctx} [${p.rol || 'Principal'}])</strong>
            <div style="color:#34d399;font-family:monospace;">${obtenerPresetAuto("Compresor", p.ctx, p.rol)}</div>
          </div>`).join("") : '<div style="font-size:0.74rem;color:#a1a1aa;font-style:italic;">Activa "Compresor en Insert" en las pistas de la Consola.</div>'}
      </div>` : "";

    const bloqueFx = m.tipo === "Multiefectos" ? `
      <div style="margin-top:8px;border-top:1px solid #5c280b;padding-top:6px;">
        <div style="font-size:0.75rem;color:#22d3ee;margin-bottom:4px;">✨ Pistas enviadas por AUX / FX (${pistasConFx.length}):</div>
        ${pistasConFx.length ? pistasConFx.map(p => `
          <div style="background:#0c0603;border:1px solid #451a03;border-radius:4px;padding:5px 8px;margin-top:4px;font-size:0.75rem;">
            <strong style="color:#fcd34d;">AUX SEND ← CH ${String(p.ch).padStart(2, '0')} (${p.ctx} [${p.rol || 'Principal'}])</strong>
            <div style="color:#34d399;font-family:monospace;">${obtenerPresetAuto("Multiefectos", p.ctx, p.rol)}</div>
          </div>`).join("") : '<div style="font-size:0.74rem;color:#a1a1aa;font-style:italic;">Activa "Enviar a Multiefectos" en las pistas de la Consola.</div>'}
      </div>` : "";

    return `
      <div class="card">
        <div class="card-top">
          <div style="display:flex;align-items:center">
            <span class="led" style="background:${colorLed}"></span>
            <div>
              <span class="tipo">${m.tipo} • ${totalCh} CH Total (${libresCh} disponibles)</span>
              <span class="nombre">${m.nombre}</span>
            </div>
          </div>
          <div class="acciones">
            <button style="color:#fbbf24" onclick="editarPreset(${m.id}, '${cat}', '${ctx}')">✏️ Editar</button>
            <button style="color:#f87171" onclick="quitarMaquina(${m.id})">Quitar</button>
          </div>
        </div>
        <div style="font-size:0.75rem;color:#e7e5e4;background:#1a0d06;border-left:3px solid #22d3ee;padding:6px 8px;border-radius:4px;margin-bottom:8px;">
          ${obtenerRutaConexion(m)}
        </div>
        <div class="preset-box">${texto}</div>
        ${crearGrafico(m.tipo, ctx)}
        ${bloqueComp}
        ${bloqueFx}
      </div>`;
  }).join("");

  document.getElementById("listaMaquinas").innerHTML = tarjetaMesa + htmlOtras;
  renderizarMicros();
}

function abrirFormPista(idx) {
    if (!verificarPro("Edición y Gestión PRO")) return;

  editandoPistaIdx = idx;
  const mesa = maquinas.find(m => m.id === equipoMesaId) || { nombre: "ZED-24" };
  const maxCh = obtenerCanalesEquipo(mesa);
  const otrasPistas = pistasMesa.filter((_, i) => i !== idx);
  const ocupados = otrasPistas.map(p => p.ch);

  let canalesLibres = [];
  for (let c = 1; c <= maxCh; c++) if (!ocupados.includes(c)) canalesLibres.push(c);
  if (canalesLibres.length === 0) return alert("Todos los canales de este equipo están ocupados.");

  const grupoMics = entornoActual === "Estudio" ? "Condensador (Estudio)" : "Dinámico (Concierto)";
  const micsDisponibles = micros
    .filter(m => m.cat === grupoMics)
    .map(m => {
      const usados = otrasPistas.filter(p => p.mic === m.nombre).length;
      const stock = m.nombre.includes("x3") ? 3 : m.nombre.includes("x2") ? 2 : 1;
      return { ...m, libres: stock - usados, stock };
    })
    .filter(m => m.libres > 0)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

  const insertsOcupados = otrasPistas.filter(p => p.insert).length;
  const compLleno = insertsOcupados >= 4;

  const actual = idx !== null ? pistasMesa[idx] : { ch: canalesLibres[0], cat: "Voces", rol: "Principal", ctx: "Voz Masculina", mic: micsDisponibles[0]?.nombre || "Línea / DI", insert: false, fx: false };
  const panel = document.getElementById("formPistaMesa");
  panel.classList.remove("hidden");
  window._micsFormCache = micsDisponibles;

  panel.innerHTML = `
    <div style="font-size:0.74rem;color:#22d3ee;margin-bottom:6px;">
      📊 Libres: <b>${canalesLibres.length} CH</b> | <b>${micsDisponibles.length} Mics (${entornoActual})</b> | <b>${4 - insertsOcupados} Insert Comp</b>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:6px;">
      <select id="pCh">${canalesLibres.map(c => `<option value="${c}" ${c === actual.ch ? 'selected' : ''}>CH ${String(c).padStart(2, '0')}</option>`).join("")}</select>
      <select id="pCat" onchange="actualizarSubPista()">${CATEGORIAS.map(c => `<option value="${c}" ${c === actual.cat ? 'selected' : ''}>${c}</option>`).join("")}</select>
      <select id="pRol" onchange="actualizarPreviewInsert()">${ROLES.map(r => `<option value="${r}" ${r === (actual.rol || 'Principal') ? 'selected' : ''}>${r}</option>`).join("")}</select>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
      <select id="pCtx" onchange="actualizarPreviewInsert()"></select>
      <select id="pMic"></select>
    </div>
<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:6px;">
      <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;color:${compLleno ? '#71717a' : '#fcd34d'};cursor:${compLleno ? 'not-allowed' : 'pointer'};">
        <input type="checkbox" id="pInsert" ${actual.insert ? 'checked' : ''} ${compLleno ? 'disabled' : ''} onchange="actualizarPreviewInsert()">
        🎚️ ${compLleno ? 'Multicom Pro lleno (4/4 canales ocupados)' : `Compresor en Insert (${insertsOcupados}/4 usados)`}
      </label>
      <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;color:#22d3ee;cursor:pointer;">
        <input type="checkbox" id="pFx" ${actual.fx ? 'checked' : ''} onchange="actualizarPreviewInsert()">
        ✨ Enviar a Multiefectos (AUX / FX Send)
      </label>
      <select id="pMon" style="font-size:0.78rem;padding:5px;margin-top:2px;">
        ${["Sin Monitor", "MON 1 (Voz Principal)", "MON 2 (Cuerdas/Vientos)", "MON 3 (Percusión/Batería)"].map(m => `<option value="${m}" ${m === (actual.mon || 'Sin Monitor') ? 'selected' : ''}>🔊 ${m}</option>`).join("")}
      </select>
    </div>
    <div id="previewInsertConsola" class="hidden" style="font-size:0.75rem;color:#34d399;background:#090503;padding:6px;border-radius:4px;margin-bottom:8px;font-family:monospace;"></div>
    <div style="display:flex;justify-content:flex-end;gap:6px;">
      <button class="btn-sec" onclick="document.getElementById('formPistaMesa').classList.add('hidden')">Cancelar</button>
      <button class="btn-add" onclick="guardarPistaMesa()">Guardar Pista</button>
    </div>`;

  actualizarSubPista(actual.ctx, actual.mic);
  actualizarPreviewInsert();
}
function actualizarSubPista(ctxSel = null, micSel = null) {
  const cat = document.getElementById("pCat").value;
  const lista = cat === "Voces" ? VOCES : cat === "Étnicos" ? INSTRUMENTOS_ETNICOS : INSTRUMENTOS_TRAD;
  document.getElementById("pCtx").innerHTML = lista.map(x => `<option value="${x}" ${x === ctxSel ? 'selected' : ''}>${x}</option>`).join("");

  const opLinea = cat === "Voces" ? "" : `<option value="Línea / DI" ${micSel === 'Línea / DI' ? 'selected' : ''}>Línea / DI (TRS)</option>`;
  const opMics = (window._micsFormCache || []).map(m => `<option value="${m.nombre}" ${micSel === m.nombre ? 'selected' : ''}>${m.nombre} [${m.libres}/${m.stock} disp.]</option>`).join("");
  document.getElementById("pMic").innerHTML = opLinea + opMics || '<option value="Sin micrófonos">Sin micrófonos libres</option>';

  actualizarPreviewInsert();
}

function actualizarPreviewInsert() {
  const chkIns = document.getElementById("pInsert").checked;
  const chkFx = document.getElementById("pFx").checked;
  const box = document.getElementById("previewInsertConsola");
  const ctx = document.getElementById("pCtx").value;
  const rol = document.getElementById("pRol").value;
  box.classList.toggle("hidden", !chkIns && !chkFx);
  let msgs = [];
  if (chkIns) msgs.push(`🎚️ Insert: ${obtenerPresetAuto("Compresor", ctx, rol)}`);
  if (chkFx) msgs.push(`✨ AUX FX: ${obtenerPresetAuto("Multiefectos", ctx, rol)}`);
  box.innerHTML = msgs.join("<br>");
}

function guardarPistaMesa() {
  const ch = parseInt(document.getElementById("pCh").value);
  const cat = document.getElementById("pCat").value;
  const rol = document.getElementById("pRol").value;
  const ctx = document.getElementById("pCtx").value;
  const mic = document.getElementById("pMic").value;
  const insert = document.getElementById("pInsert").checked;
  const fx = document.getElementById("pFx").checked;
  const mon = document.getElementById("pMon").value;

  const objMic = micros.find(m => m.nombre === mic);
  const conector = mic === "Línea / DI" ? "LINE (TRS 1/4\")" : insert ? "MIC (XLR) + INSERT (Cable Y)" : "MIC (XLR)";
  const dato = { ch, cat, rol, ctx, mic, insert, fx, mon, conector, phantom: Boolean(objMic?.opciones.includes("+48V")) };

  if (editandoPistaIdx !== null) pistasMesa[editandoPistaIdx] = dato;
  else pistasMesa.push(dato);
  renderizar();
}

function quitarPistaMesa(idx) {
  pistasMesa.splice(idx, 1);
  renderizar();
}

function editarPreset(id, cat, ctx) {
    if (!verificarPro("Edición y Gestión PRO")) return;

  const clave = `${id}_${cat}_${ctx}`;
  const nuevo = prompt(`Preset para ${cat} - ${ctx}:\n(Vacío = automático)`, presetsGuardados[clave] || "");
  if (nuevo === null) return;
  if (nuevo.trim() === "") delete presetsGuardados[clave];
  else presetsGuardados[clave] = nuevo.trim();
  localStorage.setItem("misPresets", JSON.stringify(presetsGuardados));
  renderizar();
}

function agregarMaquina() {
    if (!verificarPro("Edición y Gestión PRO")) return;

  const nombre = prompt("Nombre y modelo de la máquina (ej. dbx 266xs, Lexicon MX400, Behringer UMC1820):");
  if (!nombre || !nombre.trim()) return;
  const n = nombre.toLowerCase();
  let tipo = "";
  if (n.includes("eq") || n.includes("graph") || n.includes("band") || n.includes("fbq")) tipo = "Ecualizador";
  else if (n.includes("comp") || n.includes("dbx") || n.includes("266") || n.includes("166") || n.includes("limit") || n.includes("gate")) tipo = "Compresor";
  else if (n.includes("fx") || n.includes("verb") || n.includes("delay") || n.includes("lexicon") || n.includes("tc ") || n.includes("midiverb")) tipo = "Multiefectos";
  else if (n.includes("interfaz") || n.includes("umc") || n.includes("tascam") || n.includes("focusrite") || n.includes("2x2")) tipo = "Interfaz";
  else if (n.includes("mix") || n.includes("consol") || n.includes("allen") || n.includes("mackie") || n.includes("soundcraft") || n.includes("zed")) tipo = "Consola";
  else {
    const op = prompt("Elige el tipo (solo el número):\n1 = Multiefectos\n2 = Compresor\n3 = Ecualizador\n4 = Consola / Interfaz", "1");
    tipo = { "1": "Multiefectos", "2": "Compresor", "3": "Ecualizador", "4": "Consola" }[op] || "Multiefectos";
  }
  maquinas.push({ id: Date.now(), nombre: nombre.trim(), tipo });
  renderizar();
}

function quitarMaquina(id) {
    if (!verificarPro("Edición y Gestión PRO")) return;

  maquinas = maquinas.filter(m => m.id !== id);
  renderizar();
}

let micros = JSON.parse(localStorage.getItem("misMicros")) || [
  { id: 101, cat: "Condensador (Estudio)", nombre: "Behringer B1 Cardioide", usos: "Voz Principal, Coros, Guitarra Acústica, Vientos", opciones: "+48V Phantom | Pad -10dB | Low-Cut 100Hz" },
  { id: 102, cat: "Condensador (Estudio)", nombre: "Behringer C1 Cardioide", usos: "Voz, Guitarra Acústica, Percusión Menor", opciones: "+48V Phantom | Cardioide fijo" },
  { id: 103, cat: "Condensador (Estudio)", nombre: "Behringer C2 (Par Estéreo)", usos: "Overheads, Cuerdas Pulsadas, Ambiente, Flautas", opciones: "+48V Phantom | Pad -10dB | Low-Cut 120Hz" },
  { id: 104, cat: "Condensador (Estudio)", nombre: "AKG P120 Cardioide", usos: "Voz, Amplificadores, Percusión, Vientos", opciones: "+48V Phantom | Pad -20dB | Bass-Cut 300Hz" },
  { id: 105, cat: "Condensador (Estudio)", nombre: "Apextone Ambiental Apsm320e", usos: "Ambiente de Sala, Coros Grupales, Ensambles Étnicos", opciones: "+48V Phantom | Captación Amplia" },
  { id: 201, cat: "Dinámico (Concierto)", nombre: "Sennheiser XS1", usos: "Voz Coros, Locución, Presentaciones", opciones: "Switch Mute ON/OFF | Cardioide" },
  { id: 202, cat: "Dinámico (Concierto)", nombre: "Sennheiser Evolution e935", usos: "Voz Principal en Vivo, Metales", opciones: "Cardioide | Alta resistencia al acople" },
  { id: 203, cat: "Dinámico (Concierto)", nombre: "Sennheiser Evolution e945 (x2)", usos: "Voz Solista Potente, Escenarios Ruidosos", opciones: "Supercardioide | Máximo rechazo lateral" },
  { id: 204, cat: "Dinámico (Concierto)", nombre: "Sennheiser eW100 G2 Inalámbrico", usos: "Voz Principal Móvil, Animación, Teatro", opciones: "UHF | Sensibilidad AF -18dB | Squelch" },
  { id: 205, cat: "Dinámico (Concierto)", nombre: "Line-Tech WHS2 Cintillo Inalámbrico", usos: "Voz Manos Libres, Danza, Flauta / Vientos", opciones: "Inalámbrico | Gain Bodypack | Posición lateral" },
  { id: 206, cat: "Dinámico (Concierto)", nombre: "Samson DK707 (Kit Batería)", usos: "Bombo, Caja, Toms, Percusión Étnica Grave/Aguda", opciones: "7 Piezas | Pinzas de aro | Condensadores OH (+48V)" },
  { id: 207, cat: "Dinámico (Concierto)", nombre: "Superlux PRA218B (Bombo)", usos: "Bombo, Cajón Peruano, Kultrún / Percusión Grave", opciones: "Supercardioide | Realce Sub-Graves 50Hz" }
];

function agregarMic() {
  const nombre = prompt("Modelo del micrófono o Kit (ej. Shure SM58, Samson DK707):");
  if (!nombre || !nombre.trim()) return;
  const n = nombre.toLowerCase();

  const esKit = n.includes("dk707") || n.includes("kit") || confirm(
    `¿"${nombre.trim()}" es un KIT de batería/percusión?\n\n` +
    "👉 [ACEPTAR] = Sí, es un Kit (crea fichas individuales)\n" +
    "👉 [CANCELAR] = No, es un micrófono individual"
  );

  if (esKit) {
    const base = Date.now();
    micros.push(
      { id: base + 1, cat: "Dinámico (Concierto)", nombre: `${nombre.trim()} - Q71 (Bombo)`, usos: "Bombo, Cajón Peruano, Kultrún / Percusión Grave", opciones: "Supercardioide | Realce Sub-Graves" },
      { id: base + 2, cat: "Dinámico (Concierto)", nombre: `${nombre.trim()} - Q72 (Caja)`, usos: "Caja / Redoblante, Percusión Aguda", opciones: "Supercardioide | Alta presión sonora" },
      { id: base + 3, cat: "Dinámico (Concierto)", nombre: `${nombre.trim()} - Q73 (Toms x3)`, usos: "Toms, Congas, Bongós, Percusión Étnica", opciones: "Supercardioide | Pinzas de aro" },
      { id: base + 4, cat: "Dinámico (Concierto)", nombre: `${nombre.trim()} - C02 (Overheads x2)`, usos: "Platos, Ambiente Batería, Cuerdas Pulsadas, Flautas", opciones: "+48V Phantom | Par Estéreo (En vivo)" }
    );
    renderizarMicros();
    return;
  }

  const cant = Math.max(1, parseInt(prompt(`¿Cuántas unidades físicas tienes de "${nombre.trim()}"?`, "1")) || 1);
  const etiquetaCant = cant > 1 ? ` (x${cant})` : "";

  const marcasCond = ["condensador", "at20", "nt1", "nt2", "u87", "c414", "c214", "b1", "b2", "c1", "c2", "c3", "p120", "p220", "p420", "mxl", "se2200", "rode", "neumann", "ambiental", "overhead"];
  const esCond = marcasCond.some(p => n.includes(p)) || confirm(
    "SELECCIONA EL ENTORNO DEL MICRÓFONO:\n\n" +
    "👉 [ACEPTAR] = 🎙️ ESTUDIO (Condensador)\n" +
    "👉 [CANCELAR] = 🎤 CONCIERTO (Dinámico)"
  );

  const esBombo = n.includes("bombo") || n.includes("beta 52") || n.includes("d112") || n.includes("e602") || n.includes("pra218");
  const esInalambrico = n.includes("inalambrico") || n.includes("inalámbrico") || n.includes("ew") || n.includes("cintillo") || n.includes("slx") || n.includes("ulx");

  micros.push({
    id: Date.now(),
    cat: esCond ? "Condensador (Estudio)" : "Dinámico (Concierto)",
    nombre: nombre.trim() + etiquetaCant,
    usos: esBombo ? "Bombo, Cajón Peruano, Percusión Grave" : esInalambrico ? "Voz Principal Móvil, Teatro, Danza, Vientos" : esCond ? "Voz Principal, Coros, Cuerdas Acústicas, Vientos" : "Voz en Vivo, Amplificadores, Percusión",
    opciones: esBombo ? "Supercardioide | Realce Sub-Graves" : esInalambrico ? "UHF | Ajuste Sensibilidad AF | Squelch" : esCond ? "+48V Phantom | Pad -10dB | Low-Cut 100Hz" : "Cardioide | Alta resistencia al acople"
  });
  renderizarMicros();
}

function obtenerAjusteMic(m, ctx) {
  const esFuerte = ctx.includes("Percusión") || ctx.includes("Trompa") || ctx.includes("Metálico");
  const esAgudoOVoz = ctx.includes("Voz") || ctx.includes("Flauta") || ctx.includes("Aguda");

  if (m.nombre.includes("B1")) {
    return esFuerte ? "✅ ACTIVAR: +48V | Pad -10dB ON | Low-Cut OFF"
      : esAgudoOVoz ? "✅ ACTIVAR: +48V | Pad OFF | Low-Cut 100Hz ON"
      : "✅ ACTIVAR: +48V | Pad OFF | Low-Cut OFF (Plano)";
  }
  if (m.nombre.includes("C2")) {
    return esFuerte ? "✅ ACTIVAR: +48V | Pad -10dB ON | Low-Cut OFF (Par X/Y)"
      : "✅ ACTIVAR: +48V | Pad OFF | Low-Cut 120Hz ON (Estéreo)";
  }
  if (m.nombre.includes("P120")) {
    return esFuerte ? "✅ ACTIVAR: +48V | Pad -20dB ON | Bass-Cut OFF"
      : ctx.includes("Aguda") || ctx.includes("Infantil") ? "✅ ACTIVAR: +48V | Pad OFF | Bass-Cut 300Hz ON"
      : "✅ ACTIVAR: +48V | Pad OFF | Bass-Cut OFF";
  }
    if (m.nombre.includes("C02")) {
    return "✅ ACTIVAR: +48V Phantom ON | Par Estéreo (40-50cm)";
  }
  if (m.opciones.includes("+48V")) {
    return "✅ ACTIVAR: +48V Phantom ON | Distancia: " + (esFuerte ? "30-40 cm" : "15-20 cm");
  }
  if (m.nombre.includes("eW100") || m.nombre.includes("WHS2")) {
    return esFuerte ? "⚙️ AJUSTE: Sensibilidad -24dB / -30dB (Evitar saturación)"
      : "⚙️ AJUSTE: Sensibilidad -12dB / -18dB | Squelch Medio";
  }

  if (m.nombre.includes("PRA218B") || m.nombre.includes("Q71")) {
    return "✅ USAR: Cápsula Bombo (5cm del parche, ángulo 45°)";
  }
  if (m.nombre.includes("Q72") || m.nombre.includes("Q73")) {
    return "✅ USAR: Cápsulas Toms/Caja (2 dedos sobre el aro)";
  }
  return `⚙️ CONFIG: ${m.opciones} | ${esFuerte ? "Alejar 25cm" : "Cercano 10-15cm"}`;
}

function cambiarVista(vista) {
  if (vista !== "racks" && !verificarPro("Pestaña " + vista.toUpperCase())) return;

  ["Racks", "Micros", "Amplis", "Patch"].forEach(v => {
    document.getElementById("vista" + v).classList.toggle("hidden", v.toLowerCase() !== vista);
    document.getElementById("tab" + v).classList.toggle("active", v.toLowerCase() === vista);
  });
  document.getElementById("barraFiltros").classList.toggle("hidden", vista === "patch" || vista === "amplis");
  if (vista === "patch") renderizarPatch();
  if (vista === "amplis") renderizarAmplis();
}

function esMicIdeal(m, ctx) {
  const u = (m.usos + " " + m.nombre).toLowerCase();
  if (ctx.includes("Voz")) return u.includes("voz") || u.includes("coro") || u.includes("locución");
  if (ctx.includes("Flauta")) return u.includes("viento") || u.includes("flauta") || u.includes("ambiente");
  if (ctx.includes("Cuerda")) return u.includes("cuerda") || u.includes("guitarra") || u.includes("ambiente");
  if (ctx.includes("Teclado")) return u.includes("amplificador") || u.includes("ambiente") || u.includes("c2");
  if (ctx.includes("Drone")) return u.includes("bombo") || u.includes("grave") || u.includes("b1") || u.includes("p120") || u.includes("c2") || u.includes("viento");
  if (ctx.includes("Percusión Grave")) return u.includes("bombo") || u.includes("grave") || u.includes("toms") || u.includes("p120");
 if (ctx.includes("Percusión Aguda") || ctx.includes("Metálico")) return u.includes("caja") || u.includes("platos") || u.includes("percusión") || u.includes("metal");
  return true;
}

function renderizarMicros() {
  localStorage.setItem("misMicros", JSON.stringify(micros));
  const cat = document.getElementById("filtroCat")?.value || "Voces";
  const ctx = document.getElementById("filtroCtx")?.value || "Voz Masculina";
  const soloIdeales = document.getElementById("chkIdeales")?.checked;
  const grupos = entornoActual === "Estudio" ? ["Condensador (Estudio)"] : ["Dinámico (Concierto)"];

  document.getElementById("seccionMicrofonia").innerHTML = grupos.map(g => {
    let lista = micros.filter(m => m.cat === g).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    if (soloIdeales) lista = lista.filter(m => esMicIdeal(m, ctx));
    if (lista.length === 0) return "";
    return `
      <h3 style="color:#fcd34d; font-size:0.82rem; text-transform:uppercase; letter-spacing:1px; margin:14px 0 8px;">${g}</h3>
      ${lista.map(m => {
        const clave = `mic_${m.id}_${cat}_${ctx}`;
        const texto = presetsGuardados[clave] || obtenerAjusteMic(m, ctx);
        const colorTexto = presetsGuardados[clave] ? "#fbbf24" : "#34d399";
        return `
        <div class="card" style="padding:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:#fef3c7; font-size:0.95rem;">${m.nombre}</strong>
            <div>
              <button onclick="editarMic(${m.id}, '${cat}', '${ctx}')" style="background:none; border:none; color:#fbbf24; cursor:pointer; font-size:0.8rem; margin-right:6px;">✏️ Editar</button>
              <button onclick="quitarMic(${m.id})" style="background:none; border:none; color:#f87171; cursor:pointer; font-size:0.8rem;">Quitar</button>
            </div>
          </div>
          <div style="font-size:0.78rem; color:#d6d3d1; margin-top:4px;">🎯 <b>Uso:</b> ${m.usos}</div>
          <div style="font-size:0.78rem; color:${colorTexto}; background:#120904; border:1px solid #5c280b; padding:6px 8px; border-radius:4px; margin-top:6px; font-family:monospace;">
            ${texto}
          </div>
        </div>`;
      }).join("")}`;
  }).join("") || `<p style="text-align:center;color:#a1a1aa;font-size:0.9rem;">No hay micrófonos ideales para este contexto en modo ${entornoActual}.</p>`;
}

function editarMic(id, cat, ctx) {
  const clave = `mic_${id}_${cat}_${ctx}`;
  const nuevo = prompt(`Nota para ${cat} - ${ctx}:\n(Vacío = automático)`, presetsGuardados[clave] || "");
  if (nuevo === null) return;
  if (nuevo.trim() === "") delete presetsGuardados[clave];
  else presetsGuardados[clave] = nuevo.trim();
  localStorage.setItem("misPresets", JSON.stringify(presetsGuardados));
  renderizarMicros();
}

function quitarMic(id) {
  micros = micros.filter(m => m.id !== id);
  renderizarMicros();
}

let totalPistas = parseInt(localStorage.getItem("totalPistas")) || 8;
let pistasData = JSON.parse(localStorage.getItem("pistasData")) || {};

function cambiarTotalPistas(n) {
  totalPistas = Math.max(1, Math.min(32, parseInt(n) || 8));
  localStorage.setItem("totalPistas", totalPistas);
  renderizarPatch();
}

function actualizarPista(ch, campo, valor) {
  if (!pistasData[ch]) pistasData[ch] = { cat: "Voces", ctx: "Voz Masculina", fuente: "Línea / Instrumento", ins: false };
  pistasData[ch][campo] = valor;
  if (campo === "cat") pistasData[ch].ctx = (valor === "Voces" ? VOCES : INSTRUMENTOS_ETNICOS)[0];
  localStorage.setItem("pistasData", JSON.stringify(pistasData));
  renderizarPatch();
}

function obtenerConexionVisual(p) {
  const esLinea = p.fuente === "Línea / Teclado / DI";
  const esCond = micros.find(m => m.nombre === p.fuente)?.opciones.includes("+48V");
  return {
    mic: !esLinea,
    line: esLinea,
    ins: Boolean(p.ins),
    phantom: Boolean(esCond),
    cable: p.ins ? "XLR + Cable Y-Insert (TRS)" : esLinea ? "Plug TRS 1/4\" Balanceado" : "Cable XLR-XLR Canon"
  };
}

let escenasVisuales = JSON.parse(localStorage.getItem("misEscenasVisuales")) || {};

function renderizarPatch() {
  localStorage.setItem("misEscenasVisuales", JSON.stringify(escenasVisuales));
  const nombres = Object.keys(escenasVisuales);
  const selEscenas = nombres.length ? `<select onchange="cargarEscenaVisual(this.value)" style="margin-bottom:10px;font-size:0.82rem;"><option value="">📂 Cargar escena (${nombres.length})...</option>${nombres.map(n => `<option>${n}</option>`).join("")}</select>` : "";

  let html = "";
  for (let ch = 1; ch <= totalPistas; ch++) {
    const p = pistasData[ch] || { cat: "Voces", ctx: "Voz Masculina", fuente: "Línea / Teclado / DI", ins: false };
    const listaCtx = p.cat === "Voces" ? VOCES : INSTRUMENTOS_ETNICOS;
    const con = obtenerConexionVisual(p);
    const tipConsola = obtenerPresetAuto("Consola", p.ctx);

    html += `
      <div class="strip">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:#22d3ee;font-size:0.85rem;">CH ${String(ch).padStart(2, '0')}</strong>
          ${con.phantom ? '<span style="background:#991b1b;color:#fecaca;font-size:9px;padding:2px 5px;border-radius:4px;font-weight:bold;">⚡+48V</span>' : ''}
        </div>
        <div class="jacks">
          <div class="jack ${con.mic ? 'on' : ''}"><div class="jack-hole">•••</div>MIC</div>
          <div class="jack ${con.line ? 'on' : ''}"><div class="jack-hole">◎</div>LINE</div>
          <div class="jack ins ${con.ins ? 'on' : ''}"><div class="jack-hole">Y</div>INS</div>
        </div>
        <div style="font-size:10px;color:#fcd34d;text-align:center;font-family:monospace;">🔌 ${con.cable}</div>
        <select onchange="actualizarPista(${ch},'cat',this.value)">
          ${CATEGORIAS.map(c => `<option ${p.cat === c ? 'selected' : ''}>${c}</option>`).join("")}
        </select>
        <select onchange="actualizarPista(${ch},'ctx',this.value)">
          ${listaCtx.map(x => `<option ${p.ctx === x ? 'selected' : ''}>${x}</option>`).join("")}
        </select>
        <select onchange="actualizarPista(${ch},'fuente',this.value)">
          <option ${p.fuente === 'Línea / Teclado / DI' ? 'selected' : ''}>Línea / Teclado / DI</option>
          ${micros.map(m => `<option ${p.fuente === m.nombre ? 'selected' : ''}>${m.nombre}</option>`).join("")}
        </select>
        <label style="font-size:10px;color:#d6d3d1;display:flex;align-items:center;gap:4px;cursor:pointer;">
          <input type="checkbox" ${p.ins ? 'checked' : ''} onchange="actualizarPista(${ch},'ins',this.checked)"> Compresor en Insert
        </label>
        <div style="font-size:9.5px;color:#34d399;background:#090503;padding:4px 6px;border-radius:4px;border:1px solid #451a03;font-family:monospace;">
          ${tipConsola}
        </div>
      </div>`;
  }

  document.getElementById("contenidoPatch").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:6px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
        <span style="font-size:0.8rem;color:#fcd34d;">Pistas:</span>
        <button class="btn-sec" onclick="cambiarTotalPistas(2)">2 (US-2x2)</button>
        <button class="btn-sec" onclick="cambiarTotalPistas(8)">8 (UMC1820)</button>
        <button class="btn-sec" onclick="cambiarTotalPistas(24)">24 (ZED-24)</button>
        <input type="number" value="${totalPistas}" onchange="cambiarTotalPistas(this.value)" style="width:52px;padding:5px;">
      </div>
      <div style="display:flex;gap:5px;">
        <button class="btn-sec" onclick="guardarEscenaVisual()">💾 Escena</button>
        <button class="btn-add" onclick="copiarPatchWhatsApp()">📲 Rider</button>
      </div>
    </div>
    ${selEscenas}
    <div class="pistas-grid">${html}</div>`;
}

function guardarEscenaVisual() {
  const nombre = prompt("Nombre de esta configuración de pistas:");
  if (!nombre || !nombre.trim()) return;
  escenasVisuales[nombre.trim()] = { totalPistas, pistasData: JSON.parse(JSON.stringify(pistasData)) };
  renderizarPatch();
  alert(`✅ Escena "${nombre.trim()}" guardada`);
}

function cargarEscenaVisual(nombre) {
  if (!nombre || !escenasVisuales[nombre]) return;
  totalPistas = escenasVisuales[nombre].totalPistas;
  pistasData = JSON.parse(JSON.stringify(escenasVisuales[nombre].pistasData));
  renderizarPatch();
}

function copiarPatchWhatsApp() {
  let lineas = [];
  for (let ch = 1; ch <= totalPistas; ch++) {
    const p = pistasData[ch];
    if (!p) continue;
    const con = obtenerConexionVisual(p);
    lineas.push(`• *CH ${String(ch).padStart(2, '0')}:* ${p.ctx} → _${p.fuente}_ [${con.mic ? 'MIC' : 'LINE'}${con.ins ? '+INS' : ''}${con.phantom ? ' +48V' : ''}]`);
  }
  if (!lineas.length) return alert("Configura al menos una pista primero.");
  navigator.clipboard.writeText("🎛️ *PATCH VISUAL - SONIDO CHAKANA*\n\n" + lineas.join("\n"));
  alert("✅ Diagrama copiado listo para WhatsApp");
}

function exportarRespaldo() {
    if (!verificarPro("Edición y Gestión PRO")) return;

  const datos = JSON.stringify({ maquinas, presetsGuardados, micros, totalPistas, pistasData, escenasVisuales }, null, 2);
  const blob = new Blob([datos], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `studiorack-respaldo-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
}

function importarRespaldo(evento) {
  const archivo = evento.target.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = (e) => {
    try {
      const d = JSON.parse(e.target.result);
      if (d.maquinas) maquinas = d.maquinas;
      if (d.presetsGuardados) presetsGuardados = d.presetsGuardados;
      if (d.micros) micros = d.micros;
      if (d.totalPistas) totalPistas = d.totalPistas;
      if (d.pistasData) pistasData = d.pistasData;
      if (d.escenasVisuales) escenasVisuales = d.escenasVisuales;
      renderizar();
      renderizarPatch();
      alert("✅ Respaldo completo restaurado");
    } catch { alert("❌ Archivo no válido"); }
  };
  lector.readAsText(archivo);
}

let amplis = JSON.parse(localStorage.getItem("misAmplis")) || [
  { id: 301, entorno: "Concierto", tipo: "Parlante Activo (PA)", nombre: "Cajas Activas Full-Range 15\" (Par L/R)", ajuste: "Modo: Music/Flat | HPF 80Hz ON (si hay Sub) | Gain 12 en punto", conexion: "Output CH 1-2 del Ecualizador (XLR) → Input Line/XLR de cada Caja Activa." },
  { id: 302, entorno: "Concierto", tipo: "Subwoofer Activo", nombre: "Subwoofer Activo 18\"", ajuste: "Crossover: 90Hz - 100Hz | Fase: 0° | Nivel: -3dB respecto a Tops", conexion: "Mono/Sub Out de Consola (o Thru desde Cajas Activas) → Input XLR Sub." },
  { id: 303, entorno: "Concierto", tipo: "Parlante Pasivo", nombre: "Monitores de Piso Pasivos 12\" + Potencia", ajuste: "Potencia al 75% | EQ Aux: Cortar 250Hz y 2.5kHz anti-acople", conexion: "AUX 1/2 Send de Consola (TRS) → Input Amplificador de Potencia → Speakon a Monitores." },
  { id: 304, entorno: "Ambos", tipo: "Ampli Instrumento", nombre: "Amplificador Bajo / Guitarra / Teclado", ajuste: "Estudio: Aislado o por DI | Concierto: Volumen escenario moderado", conexion: "Instrumento → Input Ampli | Salida DI Out (XLR) → Canal Línea/Mic de Consola." },
  { id: 305, entorno: "Estudio", tipo: "Monitores Estudio", nombre: "Monitores de Campo Cercano (Par L/R)", ajuste: "Triángulo equilátero a 1m | Acoustic Space: 0dB / -2dB | Nivel referencia 80dB SPL", conexion: "Control Room / Main Out de Interfaz o ZED-24 (TRS Balanceado) → Monitores L/R." }
];

function renderizarAmplis() {
  amplis.forEach(a => {
    if (!a.entorno) {
      a.entorno = (a.nombre.includes("PA") || a.nombre.includes("Subwoofer") || a.nombre.includes("Piso")) ? "Concierto" : "Ambos";
    }
  });
  if (!amplis.some(a => a.id === 305)) {
    amplis.push({ id: 305, entorno: "Estudio", tipo: "Monitores Estudio", nombre: "Monitores de Campo Cercano (Par L/R)", ajuste: "Triángulo equilátero a 1m | Acoustic Space: 0dB / -2dB | Nivel referencia 80dB SPL", conexion: "Control Room / Main Out de Interfaz o ZED-24 (TRS Balanceado) → Monitores L/R." });
  }
  localStorage.setItem("misAmplis", JSON.stringify(amplis));

  const filtrados = amplis
    .filter(a => a.entorno === "Ambos" || a.entorno === entornoActual)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

  document.getElementById("seccionAmplis").innerHTML = filtrados.map(a => `
    <div class="card">
      <div class="card-top">
        <div>
          <span class="tipo">${a.tipo} • <b style="color:#fbbf24;">${a.entorno}</b></span>
          <span class="nombre">${a.nombre}</span>
        </div>
        <button onclick="quitarAmpli(${a.id})" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:0.8rem;">Quitar</button>
      </div>
      <div style="font-size:0.75rem;color:#e7e5e4;background:#1a0d06;border-left:3px solid #22d3ee;padding:6px 8px;border-radius:4px;margin-bottom:8px;">
        🔌 <b>Conexión:</b> ${a.conexion}
      </div>
      <div class="preset-box">⚙️ ${a.ajuste}</div>
    </div>`).join("");
}

function agregarAmpli() {
  const nombre = prompt("Nombre del Parlante, Monitor o Amplificador:");
  if (!nombre || !nombre.trim()) return;
  const op = prompt("Elige el tipo (solo el número):\n1 = Parlante Activo (PA Concierto)\n2 = Parlante Pasivo + Potencia (Concierto)\n3 = Monitores de Estudio (Nearfield)\n4 = Subwoofer (Concierto)\n5 = Amplificador de Instrumento (Estudio y Concierto)", "1");

  const mapas = {
    "1": { entorno: "Concierto", tipo: "Parlante Activo (PA)", ajuste: "DSP Flat | Gain 12 en punto | Limiter ON", conexion: "Output CH 1-2 del Ecualizador (XLR) → Input XLR del Parlante Activo." },
    "2": { entorno: "Concierto", tipo: "Parlante Pasivo", ajuste: "Potencia al 75% | Verificar impedancia (8Ω / 4Ω)", conexion: "Output Ecualizador → Amplificador de Potencia → Cable Speakon a Caja Pasiva." },
    "3": { entorno: "Estudio", tipo: "Monitores Estudio", ajuste: "Respuesta Plana | Desacoplados de la mesa", conexion: "Main / Monitor Out de Interfaz o Consola (TRS Balanceado) → Monitores L/R." },
    "4": { entorno: "Concierto", tipo: "Subwoofer", ajuste: "Crossover Low-Pass 90Hz | Fase 0°", conexion: "Sub/Mono Out de Consola (o Link Out de Tops) → Input XLR Subwoofer." },
    "5": { entorno: "Ambos", tipo: "Ampli Instrumento", ajuste: "EQ Plano | Volumen controlado", conexion: "Salida DI Out (XLR) del Ampli → Canal de Consola (o microfonear)." }
  };
  const sel = mapas[op] || mapas["1"];
  amplis.push({ id: Date.now(), nombre: nombre.trim(), ...sel });
  renderizarAmplis();
}

function quitarAmpli(id) {
  amplis = amplis.filter(a => a.id !== id);
  renderizarAmplis();
}

function abrirGuia() {
  const modal = document.getElementById("modalGuia");
  modal.classList.remove("hidden");

  const tieneComp = maquinas.some(m => m.tipo === "Compresor");
  const tieneFx = maquinas.some(m => m.tipo === "Multiefectos");
  const tieneEq = maquinas.some(m => m.tipo === "Ecualizador");
  const tieneAmplis = Boolean(document.getElementById("tabAmplis"));
  const mesaActual = maquinas.find(m => m.id === equipoMesaId)?.nombre || "Consola / Interfaz";

  document.getElementById("contenidoGuia").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #78350f;padding-bottom:10px;margin-bottom:14px;">
      <h2 style="color:#fbbf24;font-size:1.15rem;margin:0;">📖 Guía Rápida para Novatos — StudioRack Pro</h2>
      <button onclick="document.getElementById('modalGuia').classList.add('hidden')" class="btn-sec" style="color:#f87171;">✖ Cerrar</button>
    </div>

    <div style="background:#120904;border:1px solid #5c280b;border-radius:8px;padding:10px;margin-bottom:14px;">
      <div style="font-size:0.78rem;color:#22d3ee;font-weight:bold;margin-bottom:6px;text-align:center;">
        🔌 RUTA DE SEÑAL ACTIVA (MODO ${entornoActual.toUpperCase()})
      </div>
      <svg viewBox="0 0 680 155" style="width:100%;height:auto;display:block;font-family:system-ui,sans-serif;">
        <rect x="6" y="45" width="115" height="60" rx="8" fill="#27150a" stroke="#22d3ee" stroke-width="2"/>
        <text x="63" y="70" fill="#fef3c7" font-size="11" font-weight="bold" text-anchor="middle">1. FUENTE</text>
        <text x="63" y="88" fill="#34d399" font-size="9.5" text-anchor="middle">Mic / Línea DI</text>

        <line x1="121" y1="75" x2="155" y2="75" stroke="#fbbf24" stroke-width="2.5"/>
        <polygon points="155,70 164,75 155,80" fill="#fbbf24"/>

        <rect x="166" y="38" width="145" height="74" rx="8" fill="#3d2212" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="238" y="62" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">2. MESA / INTERFAZ</text>
        <text x="238" y="78" fill="#fef3c7" font-size="9" text-anchor="middle">${mesaActual.slice(0, 22)}</text>
        <text x="238" y="94" fill="#22d3ee" font-size="9" text-anchor="middle">Gain • HPF • PAN</text>

        ${tieneComp ? `
          <line x1="238" y1="38" x2="238" y2="24" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,2"/>
          <rect x="178" y="2" width="120" height="22" rx="5" fill="#1c0f07" stroke="#f59e0b"/>
          <text x="238" y="16" fill="#fcd34d" font-size="9" text-anchor="middle">🎚️ Insert Compresor</text>
        ` : ''}

        ${tieneFx ? `
          <line x1="238" y1="112" x2="238" y2="128" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="3,2"/>
          <rect x="178" y="128" width="120" height="22" rx="5" fill="#1c0f07" stroke="#22d3ee"/>
          <text x="238" y="142" fill="#22d3ee" font-size="9" text-anchor="middle">✨ AUX Multiefectos</text>
        ` : ''}

        <line x1="311" y1="75" x2="345" y2="75" stroke="#fbbf24" stroke-width="2.5"/>
        <polygon points="345,70 354,75 345,80" fill="#fbbf24"/>

        <rect x="356" y="45" width="135" height="60" rx="8" fill="#27150a" stroke="#10b981" stroke-width="2"/>
        <text x="423" y="70" fill="#fef3c7" font-size="11" font-weight="bold" text-anchor="middle">3. ${tieneEq ? 'EQ MASTER' : 'PROCESO'}</text>
        <text x="423" y="88" fill="#34d399" font-size="9.5" text-anchor="middle">${tieneEq ? '31 Bandas L/R' : 'Salida Principal'}</text>

        <line x1="491" y1="75" x2="525" y2="75" stroke="#fbbf24" stroke-width="2.5"/>
        <polygon points="525,70 534,75 525,80" fill="#fbbf24"/>

        <rect x="536" y="45" width="138" height="60" rx="8" fill="#27150a" stroke="#f59e0b" stroke-width="2"/>
        <text x="605" y="70" fill="#fef3c7" font-size="11" font-weight="bold" text-anchor="middle">4. SALIDA</text>
        <text x="605" y="88" fill="#fcd34d" font-size="9.5" text-anchor="middle">${entornoActual === 'Estudio' ? 'Monitores Estudio' : 'Cajas PA / Mon Piso'}</text>
      </svg>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;font-size:0.84rem;color:#e7e5e4;line-height:1.45;">
      <div style="background:#140a05;padding:10px;border-radius:8px;border-left:3px solid #f59e0b;">
        <b style="color:#fbbf24;">Paso 1 — Elige tu Entorno (Arriba):</b> Toca <b>🎙️ MODO ESTUDIO</b> o <b>🎤 MODO CONCIERTO</b>. La app filtrará automáticamente los micrófonos ideales y el sistema de parlantes correcto para ese lugar.
      </div>
      <div style="background:#140a05;padding:10px;border-radius:8px;border-left:3px solid #22d3ee;">
        <b style="color:#22d3ee;">Paso 2 — Configura tus Pistas en "🎛️ Racks":</b> Selecciona tu consola o interfaz (tienes <b>${maquinas.length} equipos</b> cargados) y pulsa <b>+ Pista</b>. Elige canal, si es <b>Principal, Secundario o Coro</b>, y el micrófono. La app te dirá exactamente qué cable usar, dónde poner la perilla <b>GAIN</b> y abrirá el <b>Paneo (L/R)</b> si repites instrumentos.
      </div>
      <div style="background:#140a05;padding:10px;border-radius:8px;border-left:3px solid #10b981;">
        <b style="color:#34d399;">Paso 3 — Revisa "🎙️ Micros" y "${tieneAmplis ? '🔊 Amplis/PA' : '📋 Patch'}":</b> En <b>Micros</b> verás qué interruptores activar (<b>+48V</b>, <b>Pad -10dB</b>, <b>Low-Cut</b>) según el instrumento elegido arriba. ${tieneAmplis ? 'En <b>Amplis/PA</b> tienes los ajustes de cajas activas, pasivas o monitores de estudio.' : ''}
      </div>
      <div style="background:#140a05;padding:10px;border-radius:8px;border-left:3px solid #fcd34d;">
        <b style="color:#fcd34d;">Paso 4 — Botones Superiores de Control:</b><br>
        • <b>💾 / 📂:</b> Guarda o carga un respaldo de toda tu configuración entre PC y teléfono.<br>
        • <b>🔄:</b> Fuerza la descarga de nuevas mejoras cuando actualices la app en internet.
      </div>
    </div>`;
}

iniciarFiltros();