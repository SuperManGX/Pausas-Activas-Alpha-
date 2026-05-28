// ==========================================
// PAUSAS ACTIVAS — JavaScript
// ==========================================

// ── EJERCICIOS DATABASE ──
const ejerciciosDB = {
  cuello: [
    {
      titulo: "Rotaciones de cuello",
      descripcion: "Alivia la tensión cervical acumulada por el trabajo frente a pantallas o en posiciones estáticas.",
      pasos: [
        "Siéntate o párate con la espalda recta",
        "Inclina la cabeza hacia el lado derecho y mantén 10 segundos",
        "Inclina hacia el lado izquierdo y mantén 10 segundos",
        "Gira lentamente la cabeza en círculos 5 veces",
        "Repite el circuito 2 veces"
      ],
      tiempo: 180,
      cat: "🧠 Cuello y cabeza"
    },
    {
      titulo: "Relajación ocular 20-20-20",
      descripcion: "Esencial para quienes trabajan frente a pantallas. Previene la fatiga visual y los dolores de cabeza.",
      pasos: [
        "Aparta la vista de la pantalla",
        "Parpadea rápidamente 20 veces seguidas",
        "Enfoca un objeto a más de 6 metros por 20 segundos",
        "Cierra los ojos suavemente por 10 segundos",
        "Repite 3 veces"
      ],
      tiempo: 120,
      cat: "🧠 Cuello y cabeza"
    }
  ],
  hombros: [
    {
      titulo: "Estiramiento de brazos y hombros",
      descripcion: "Libera la tensión acumulada en hombros, ideal para trabajo manual, uso de teclado o atención al cliente.",
      pasos: [
        "Extiende el brazo derecho frente a ti",
        "Con el brazo izquierdo, jala el derecho hacia el pecho",
        "Mantén la posición 15 segundos",
        "Repite con el brazo izquierdo",
        "Levanta ambos brazos al techo y estírate 10 segundos"
      ],
      tiempo: 180,
      cat: "💪 Hombros y brazos"
    },
    {
      titulo: "Rotación de muñecas y dedos",
      descripcion: "Previene el síndrome del túnel carpiano. Clave para quien usa teclado, herramientas manuales o maneja.",
      pasos: [
        "Extiende los dedos de ambas manos completamente por 5 segundos",
        "Cierra los puños suavemente 5 veces",
        "Gira las muñecas en círculos: 10 veces hacia adentro",
        "Gira 10 veces hacia afuera",
        "Sacude suavemente las manos por 5 segundos"
      ],
      tiempo: 120,
      cat: "💪 Hombros y brazos"
    }
  ],
  espalda: [
    {
      titulo: "Estiramiento lumbar",
      descripcion: "El más importante para quienes permanecen de pie o sentados por horas. Alivia el 80 % del dolor lumbar.",
      pasos: [
        "Párate con los pies separados al ancho de los hombros",
        "Coloca las manos en la cintura",
        "Inclínate lentamente hacia adelante dejando caer los brazos",
        "Mantén la posición 15-20 segundos, respira profundo",
        "Enderézate muy lentamente, repite 3 veces"
      ],
      tiempo: 180,
      cat: "🦴 Espalda"
    },
    {
      titulo: "Rotación de columna",
      descripcion: "Descomprime las vértebras y activa la musculatura profunda. Perfecto para escritorios y puestos de producción.",
      pasos: [
        "Siéntate o párate con la espalda recta",
        "Coloca las manos en los hombros opuestos (brazos cruzados)",
        "Gira el tronco hacia la derecha lo más que puedas, mantén 5 seg",
        "Gira hacia la izquierda, mantén 5 seg",
        "Repite 5 veces por lado"
      ],
      tiempo: 150,
      cat: "🦴 Espalda"
    }
  ],
  piernas: [
    {
      titulo: "Sentadillas suaves",
      descripcion: "Activa la circulación de piernas y mejora el retorno venoso. Esencial para quienes trabajan de pie.",
      pasos: [
        "Párate con los pies separados al ancho de los hombros",
        "Mantén la espalda completamente recta",
        "Baja lentamente como si fueras a sentarte, hasta 90°",
        "Sube lentamente, sin bloquear las rodillas arriba",
        "Realiza 10 repeticiones a ritmo tranquilo"
      ],
      tiempo: 180,
      cat: "🦵 Piernas y caderas"
    },
    {
      titulo: "Elevación de talones y marcha en el lugar",
      descripcion: "Mejora la circulación venosa y reduce la sensación de piernas pesadas. Sin necesidad de moverse del lugar.",
      pasos: [
        "Párate con apoyo si es necesario",
        "Sube lentamente en puntas de pie, mantén 3 segundos",
        "Baja controladamente, repite 15 veces",
        "Luego marcha en el lugar levantando las rodillas",
        "Continúa la marcha durante 45 segundos"
      ],
      tiempo: 120,
      cat: "🦵 Piernas y caderas"
    }
  ],
  respiracion: [
    {
      titulo: "Respiración 4-4-6 (anti-estrés)",
      descripcion: "La técnica más efectiva para reducir el cortisol (hormona del estrés) de forma inmediata. Activa el sistema nervioso parasimpático.",
      pasos: [
        "Siéntate cómodamente con la espalda recta",
        "Cierra los ojos y relaja los hombros",
        "Inhala lentamente por la nariz contando 4 segundos",
        "Mantén el aire 4 segundos sin tensarte",
        "Exhala muy lentamente por la boca contando 6 segundos",
        "Repite el ciclo 5 veces completas"
      ],
      tiempo: 300,
      cat: "🌬️ Respiración"
    },
    {
      titulo: "Mini meditación activa",
      descripcion: "Una pausa mental breve que recarga la concentración. Mejora el rendimiento cognitivo en las siguientes 2 horas.",
      pasos: [
        "Siéntate con la espalda recta y los pies en el suelo",
        "Cierra los ojos suavemente",
        "Dirige toda tu atención a tu respiración natural",
        "Si tu mente divaga, vuelve gentilmente al respiro",
        "Permanece así durante 5 minutos completos",
        "Abre los ojos lentamente y mueve los dedos"
      ],
      tiempo: 300,
      cat: "🌬️ Respiración"
    }
  ]
};

// ── ESTADO ──
let filtroActivo = 'all';
let timerInterval = null;
let tiempoTotal = 0;
let tiempoRestante = 0;
let timerRunning = false;

// ── TABS ──
function showTab(nombre) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + nombre).classList.add('active');
  event.currentTarget.classList.add('active');
}

// ── FILTRO SIMULADOR ──
function setFilter(filtro, btn) {
  filtroActivo = filtro;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ── GENERAR EJERCICIO ──
function generarEjercicio() {
  let pool = [];

  if (filtroActivo === 'all') {
    Object.values(ejerciciosDB).forEach(arr => arr.forEach(e => pool.push(e)));
  } else {
    pool = ejerciciosDB[filtroActivo] || [];
  }

  if (pool.length === 0) return;

  const ejercicio = pool[Math.floor(Math.random() * pool.length)];

  document.getElementById('sim-placeholder').style.display = 'none';
  const resultado = document.getElementById('sim-resultado');
  resultado.classList.remove('hidden');

  document.getElementById('sim-cat-badge').textContent = ejercicio.cat;
  document.getElementById('sim-titulo').textContent = ejercicio.titulo;
  document.getElementById('sim-descripcion').textContent = ejercicio.descripcion;

  const stepsList = document.getElementById('sim-steps');
  stepsList.innerHTML = '';
  ejercicio.pasos.forEach((paso, i) => {
    const div = document.createElement('div');
    div.className = 'step-item';
    div.innerHTML = `<div class="step-num">${i + 1}</div><span>${paso}</span>`;
    stepsList.appendChild(div);
  });

  // Reiniciar temporizador
  stopTimer();
  tiempoTotal = ejercicio.tiempo;
  tiempoRestante = ejercicio.tiempo;
  updateTimerDisplay();
  document.getElementById('timer-bar').style.width = '0%';
  document.getElementById('timer-hint').textContent = 'El temporizador comenzará cuando presiones Iniciar';
  document.getElementById('btn-start').style.display = 'inline-block';
  document.getElementById('btn-stop').style.display = 'none';

  resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ── TIMER ──
function updateTimerDisplay() {
  const min = Math.floor(tiempoRestante / 60);
  const sec = tiempoRestante % 60;
  document.getElementById('timer-display').textContent =
    String(min).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  document.getElementById('btn-start').style.display = 'none';
  document.getElementById('btn-stop').style.display = 'inline-block';
  document.getElementById('timer-hint').textContent = '¡Realiza el ejercicio! Cuando termine sonará una señal.';

  timerInterval = setInterval(() => {
    tiempoRestante--;
    updateTimerDisplay();

    const pct = ((tiempoTotal - tiempoRestante) / tiempoTotal) * 100;
    document.getElementById('timer-bar').style.width = pct + '%';

    if (tiempoRestante <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timer-hint').textContent = '✅ ¡Excelente! Pausa activa completada. ¡Vuelve a tu trabajo con más energía!';
      document.getElementById('btn-start').style.display = 'none';
      document.getElementById('btn-stop').style.display = 'none';
      document.getElementById('timer-display').textContent = '00:00';
      document.getElementById('timer-display').style.color = '#059669';
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  if (document.getElementById('btn-start')) {
    document.getElementById('btn-start').style.display = 'inline-block';
    document.getElementById('btn-stop').style.display = 'none';
  }
}

function resetTimer() {
  stopTimer();
  tiempoRestante = tiempoTotal;
  updateTimerDisplay();
  document.getElementById('timer-bar').style.width = '0%';
  document.getElementById('timer-display').style.color = '';
  document.getElementById('timer-hint').textContent = 'El temporizador comenzará cuando presiones Iniciar';
  if (document.getElementById('btn-start')) {
    document.getElementById('btn-start').style.display = 'inline-block';
    document.getElementById('btn-stop').style.display = 'none';
  }
}

// ── NAV MOBILE ──
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Cerrar menú al hacer click en un link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// ── NAV SCROLL ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 60) {
    nav.style.background = 'rgba(15,23,42,0.98)';
  } else {
    nav.style.background = 'rgba(15,23,42,0.92)';
  }
});

// ── ANIMACIÓN DE ENTRADA PARA SECCIONES ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.problem-card, .conclusion-card, .benefit-item, .exercise-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ==========================================
// ANIMACIONES CANVAS — ejercicios rediseñados
// ==========================================

function roundRect(ctx, x, y, w, h, r, fill, stroke, sw) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  if (fill)   { ctx.fillStyle = fill;   ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw || 2; ctx.stroke(); }
}

function drawHead(ctx, cx, cy, r, bg, border, eyeColor) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = border; ctx.lineWidth = 2; ctx.stroke();
  const eo = r * 0.3;
  ctx.beginPath(); ctx.arc(cx - eo, cy - r * 0.1, r * 0.13, 0, Math.PI * 2);
  ctx.fillStyle = eyeColor; ctx.fill();
  ctx.beginPath(); ctx.arc(cx + eo, cy - r * 0.1, r * 0.13, 0, Math.PI * 2);
  ctx.fillStyle = eyeColor; ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.22, r * 0.2, 0, Math.PI);
  ctx.strokeStyle = eyeColor; ctx.lineWidth = 1.5; ctx.stroke();
}

function drawLabel(ctx, text, y, color) {
  ctx.font = '600 11px "DM Sans", sans-serif';
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, 150, y);
}

// ── 1. CUELLO: vista lateral, cabeza inclinándose de lado a lado ──
function initCuello() {
  const canvas = document.getElementById('cvs-cuello');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, 300, 200);
    roundRect(ctx, 0, 0, 300, 200, 0, '#f0f7ff');

    // hombros
    roundRect(ctx, 90, 128, 120, 22, 11, '#bfdbfe', '#2563eb', 2);
    // torso
    roundRect(ctx, 118, 148, 64, 38, 10, '#dbeafe', '#2563eb', 2);

    const hipX = 150, neckBaseY = 128;
    const angle = Math.sin(t) * 0.5; // ±28°

    ctx.save();
    ctx.translate(hipX, neckBaseY);
    ctx.rotate(angle);

    // cuello
    roundRect(ctx, -9, -22, 18, 23, 6, '#93c5fd', '#2563eb', 1.5);
    // cabeza
    drawHead(ctx, 0, -44, 22, '#93c5fd', '#2563eb', '#1e3a8a');

    ctx.restore();

    // flechas a los costados de la cabeza
    ctx.font = 'bold 18px sans-serif';
    ctx.fillStyle = '#2563eb';
    ctx.textAlign = 'center';
    ctx.fillText('←', 82, 72);
    ctx.fillText('→', 218, 72);

    drawLabel(ctx, 'Inclina la cabeza de lado a lado · 10 seg c/u', 192, '#2563eb');
    t += 0.024;
    requestAnimationFrame(draw);
  }
  draw();
}

// ── 2. HOMBROS: brazo derecho moviéndose desde lado hasta cruzar al pecho ──
function initHombros() {
  const canvas = document.getElementById('cvs-hombros');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, 300, 200);
    roundRect(ctx, 0, 0, 300, 200, 0, '#fffbeb');

    // torso
    roundRect(ctx, 119, 104, 62, 68, 14, '#fde68a', '#d97706', 2);
    // cuello
    roundRect(ctx, 138, 93, 24, 13, 6, '#fde68a');
    // cabeza
    drawHead(ctx, 150, 74, 22, '#fcd34d', '#d97706', '#92400e');

    // Brazo izquierdo — quieto, extendido al lado
    const lShX = 119, lShY = 119;
    ctx.save();
    ctx.translate(lShX, lShY);
    ctx.rotate(Math.PI * 0.05); // ligeramente caído
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-52, 0);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(-52, 0, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#fcd34d'; ctx.fill(); ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    // Brazo derecho animado: estirado (→derecha) → cruzado al pecho (→izquierda diagonal)
    const phase = (Math.sin(t) + 1) / 2; // 0 = estirado, 1 = cruzado
    // ángulo: 0° (derecha) → ~150° (cruzando al pecho hacia la izquierda)
    const armAngle = phase * (-Math.PI * 0.82);
    const rShX = 181, rShY = 119;
    const armLen = 52;
    const handX = rShX + Math.cos(armAngle) * armLen;
    const handY = rShY + Math.sin(armAngle) * armLen;

    ctx.beginPath(); ctx.moveTo(rShX, rShY); ctx.lineTo(handX, handY);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(handX, handY, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#fcd34d'; ctx.fill(); ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.5; ctx.stroke();

    // arco guía trayectoria
    ctx.beginPath();
    ctx.arc(rShX, rShY, armLen, -Math.PI * 0.85, 0.1, false);
    ctx.strokeStyle = 'rgba(217,119,6,0.25)'; ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);

    // flecha de dirección
    ctx.font = 'bold 16px sans-serif'; ctx.fillStyle = '#d97706'; ctx.textAlign = 'center';
    ctx.fillText('←', 220, 65);

    drawLabel(ctx, 'Cruza el brazo hacia el pecho · 10 seg', 192, '#d97706');
    t += 0.022;
    requestAnimationFrame(draw);
  }
  draw();
}

// ── 3. MUÑECAS: dos manos con dedos visibles girando en círculo ──
function initMunecas() {
  const canvas = document.getElementById('cvs-munecas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function drawHand(cx, cy, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // palma
    roundRect(ctx, -14, -8, 28, 30, 8, '#a78bfa', '#7c3aed', 2);

    // 4 dedos
    [-9, -3, 4, 10].forEach(fx => {
      roundRect(ctx, fx - 3, -22, 7, 16, 4, '#c4b5fd', '#7c3aed', 1.5);
    });

    // pulgar
    ctx.save();
    ctx.translate(15, 4);
    ctx.rotate(0.45);
    roundRect(ctx, 0, -4, 7, 14, 4, '#c4b5fd', '#7c3aed', 1.5);
    ctx.restore();

    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, 300, 200);
    roundRect(ctx, 0, 0, 300, 200, 0, '#faf5ff');

    // brazos
    roundRect(ctx, 38, 88, 68, 16, 8, '#ddd6fe', '#7c3aed', 1.5);
    roundRect(ctx, 194, 88, 68, 16, 8, '#ddd6fe', '#7c3aed', 1.5);

    // articulaciones de muñeca
    ctx.beginPath(); ctx.arc(108, 96, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#c4b5fd'; ctx.fill(); ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(192, 96, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#c4b5fd'; ctx.fill(); ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 1.5; ctx.stroke();

    // trayectorias circulares
    ctx.beginPath(); ctx.arc(108, 140, 32, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(167,139,250,0.2)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(192, 140, 32, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(167,139,250,0.2)'; ctx.lineWidth = 2; ctx.stroke();

    // manos girando (sentidos opuestos)
    drawHand(108, 140, t);
    drawHand(192, 140, -t);

    // flechas ↻ ↺
    ctx.font = 'bold 22px sans-serif'; ctx.fillStyle = '#7c3aed'; ctx.textAlign = 'center';
    ctx.fillText('↻', 60, 148);
    ctx.fillText('↺', 240, 148);

    drawLabel(ctx, 'Gira ambas muñecas · 10 veces c/u', 192, '#7c3aed');
    t += 0.045;
    requestAnimationFrame(draw);
  }
  draw();
}

// ── 4. LUMBAR: figura de perfil inclinándose hacia adelante claramente ──
function initLumbar() {
  const canvas = document.getElementById('cvs-lumbar');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, 300, 200);
    roundRect(ctx, 0, 0, 300, 200, 0, '#fff1f2');

    // piso
    ctx.beginPath(); ctx.moveTo(30, 176); ctx.lineTo(270, 176);
    ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 3; ctx.stroke();

    // inclinación suave: 0° → 80°
    const bend = ((Math.sin(t - Math.PI / 2) + 1) / 2) * (Math.PI * 0.78);

    const hipX = 152, hipY = 146;

    // piernas (estáticas)
    roundRect(ctx, hipX - 24, hipY, 20, 30, 9, '#fecdd3', '#e11d48', 1.5);
    roundRect(ctx, hipX + 4, hipY, 20, 30, 9, '#fecdd3', '#e11d48', 1.5);

    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(-bend);

    // torso
    roundRect(ctx, -19, -62, 38, 64, 10, '#fecdd3', '#e11d48', 2);

    // cuello
    roundRect(ctx, -8, -74, 16, 14, 5, '#fecdd3');

    // cabeza
    drawHead(ctx, 0, -92, 20, '#fda4af', '#e11d48', '#9f1239');

    // brazos: cuelgan con "gravedad" (giran opuesto al bend)
    const dangle = bend * 0.7;
    ctx.save(); ctx.translate(-19, -32); ctx.rotate(dangle);
    roundRect(ctx, -9, 0, 10, 36, 5, '#fda4af', '#e11d48', 1.5); ctx.restore();
    ctx.save(); ctx.translate(19, -32); ctx.rotate(-dangle);
    roundRect(ctx, -1, 0, 10, 36, 5, '#fda4af', '#e11d48', 1.5); ctx.restore();

    ctx.restore();

    // arco de trayectoria
    ctx.beginPath();
    ctx.arc(hipX, hipY, 88, -Math.PI * 0.95, -Math.PI * 0.15, false);
    ctx.strokeStyle = 'rgba(251,113,133,0.25)'; ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);

    drawLabel(ctx, 'Inclínate hacia adelante · mantén 15 seg', 194, '#e11d48');
    t += 0.018;
    requestAnimationFrame(draw);
  }
  draw();
}

// ── 5. COLUMNA: figura frontal girando tronco con flecha que indica dirección ──
function initColumna() {
  const canvas = document.getElementById('cvs-columna');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, 300, 200);
    roundRect(ctx, 0, 0, 300, 200, 0, '#ecfdf5');

    // piernas estáticas
    roundRect(ctx, 124, 150, 22, 32, 10, '#6ee7b7', '#059669', 1.5);
    roundRect(ctx, 154, 150, 22, 32, 10, '#6ee7b7', '#059669', 1.5);

    // cadera estática
    roundRect(ctx, 114, 134, 72, 22, 10, '#a7f3d0', '#059669', 2);

    // giro del tronco ±38°
    const rot = Math.sin(t) * 0.66;
    const cx = 150, cy = 110;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    // torso
    roundRect(ctx, -25, -35, 50, 55, 12, '#34d399', '#059669', 2);

    // brazo izquierdo
    ctx.save(); ctx.translate(-25, -10);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-38, 0);
    ctx.strokeStyle = '#6ee7b7'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke();
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(-38, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#a7f3d0'; ctx.fill(); ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    // brazo derecho
    ctx.save(); ctx.translate(25, -10);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(38, 0);
    ctx.strokeStyle = '#6ee7b7'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke();
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(38, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#a7f3d0'; ctx.fill(); ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    // cuello + cabeza
    roundRect(ctx, -8, -48, 16, 14, 5, '#a7f3d0');
    drawHead(ctx, 0, -65, 20, '#a7f3d0', '#059669', '#065f46');

    ctx.restore();

    // flecha de dirección activa
    const goingRight = Math.sin(t) > 0;
    ctx.font = 'bold 24px sans-serif';
    ctx.fillStyle = '#059669';
    ctx.textAlign = 'center';
    ctx.globalAlpha = 0.9;
    ctx.fillText(goingRight ? '→' : '←', goingRight ? 252 : 48, 115);
    ctx.globalAlpha = 1;

    drawLabel(ctx, 'Gira el tronco · 5 veces por lado', 192, '#059669');
    t += 0.022;
    requestAnimationFrame(draw);
  }
  draw();
}

window.addEventListener('load', () => {
  initCuello();
  initHombros();
  initMunecas();
  initLumbar();
  initColumna();
});
