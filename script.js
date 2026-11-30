'use strict';

/* ── ESTADO: guarda las respuestas del usuario ── */
const st = {
  s2: { text: '', chips: [] },
  s3: { name: '', what: '' },
  s4: { name: '', opts: [], more: '' },
};

let cur = 1;
const N = 6;

/* ── PROGRESO ── */
function updateProgress() {
  document.getElementById('prog-fill').style.width = ((cur - 1) / (N - 1) * 100) + '%';
}

/* ── BOTÓN VOLVER ── */
function updateBack() {
  const btn = document.getElementById('btn-back');
  cur > 1 ? btn.classList.add('show') : btn.classList.remove('show');
}

/* ── TRANSICIÓN ENTRE PANTALLAS ── */
function show(to) {
  if (to === cur) return;
  const fromEl = document.getElementById('s' + cur);
  const toEl   = document.getElementById('s' + to);

  fromEl.classList.remove('in');
  setTimeout(() => {
    fromEl.classList.remove('active');
    toEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => toEl.classList.add('in')));
  }, 300);

  cur = to;
  updateProgress();
  updateBack();
  restore(to);
}

/* ── NAVEGACIÓN (usadas desde el HTML) ── */
window.goTo   = (n) => show(n);
window.goBack = () => { if (cur > 1) { save(cur); show(cur - 1); } };
window.sgo    = (f, t) => { save(f); show(t); };

/* ── GUARDAR ESTADO ── */
function save(n) {
  if (n === 2) {
    st.s2.text  = document.getElementById('a2').value;
    st.s2.chips = [...document.querySelectorAll('#chips2 .chip.on')].map(c => c.dataset.v);
  } else if (n === 3) {
    st.s3.name = document.getElementById('a3n').value.trim();
    st.s3.what = document.getElementById('a3w').value.trim();
  } else if (n === 4) {
    st.s4.name = document.getElementById('a4n').value.trim();
    st.s4.opts = [...document.querySelectorAll('#opts4 .opt.on')].map(o => o.dataset.v);
    st.s4.more = document.getElementById('a4m').value.trim();
  }
}

/* ── RESTAURAR ESTADO ── */
function restore(n) {
  if (n === 2) {
    document.getElementById('a2').value = st.s2.text;
    document.querySelectorAll('#chips2 .chip').forEach(c =>
      c.classList.toggle('on', st.s2.chips.includes(c.dataset.v))
    );
  } else if (n === 3) {
    document.getElementById('a3n').value = st.s3.name;
    document.getElementById('a3w').value = st.s3.what;
  } else if (n === 4) {
    document.getElementById('a4n').value = st.s4.name;
    document.querySelectorAll('#opts4 .opt').forEach(o => {
      const on = st.s4.opts.includes(o.dataset.v);
      o.classList.toggle('on', on);
      o.setAttribute('aria-checked', String(on));
    });
    document.getElementById('a4m').value = st.s4.more;
  } else if (n === 5) {
    document.querySelectorAll('.poc').forEach(c => {
      c.classList.remove('on');
      c.setAttribute('aria-pressed', 'false');
    });
    document.getElementById('pdisp').classList.remove('show');
    document.getElementById('p-next').style.display = 'none';
  }
}

/* ── CHIPS (etiquetas seleccionables) ── */
window.toggleChip = (el) => el.classList.toggle('on');

/* ── OPCIONES MÚLTIPLES ── */
window.toggleOpt = (el) => {
  const on = el.classList.toggle('on');
  el.setAttribute('aria-checked', String(on));
};

/* Soporte de teclado para opciones y tarjetas de oración */
document.querySelectorAll('.opt').forEach(el =>
  el.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleOpt(el); }
  })
);
document.querySelectorAll('.poc').forEach(el =>
  el.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); el.click(); }
  })
);

/* ── UTILIDAD: escapar HTML ── */
function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

/* ── CONSTRUIR ORACIÓN PERSONALIZADA ── */
function buildPrayer(type) {
  const n3 = esc(st.s3.name);
  const n4 = esc(st.s4.name);

  if (type === 't') {
    return n3
      ? `Señor,<br>
      Quiero agradecerte por poner en mi camino a personas que me han acercado a Ti.<br>
      Gracias por <strong>${n3}</strong>, por su vida y por la forma en que, a través de su compañía, sus palabras y sus gestos, me ha permitido conocerte un poquito más, quizás sin siquiera darse cuenta.<br>
      Te pido que lo/la sigas acompañando y que nunca le falten personas que también le ayuden a acercarte a Ti una vez más.<br>
      Y gracias porque me recuerdas que no siempre llegas a mi vida de formas extraordinarias, sino a través de quienes me rodean.`
      : `Señor,<br>
      Quiero agradecerte por poner en mi camino a personas que me han acercado a Ti.<br>
      Gracias por quienes, a través de su compañía, sus palabras y sus gestos, me han permitido conocerte un poquito más, quizás sin siquiera darse cuenta.<br>
      Te pido que los sigas acompañando y que, así como fueron instrumentos tuyos en mi vida, también puedan seguir encontrándote en quienes los rodean.<br>
      Y gracias porque me recuerdas que no siempre llegas a mi de formas extraordinarias, sino a través de las personas con las que comparto cada día.`;
  } else {
    return n4
      ? `Señor,<br>
      Gracias por llamarme, por encontrarte conmigo en medio de mi vida y por confiar en mí, incluso cuando no sé muy bien qué puedo ofrecerte.<br>
      Hoy quiero pedirte que también puedas hacerme instrumento Tuyo para llegar a otros.<br>
      Enséñame a estar atento, a acercarme sin miedo, a escuchar y a compartir con sencillez todo lo que he encontrado en Ti.<br>
      Y te pido especialmente por <strong>${n4}</strong>, y que mi vida pueda ser un camino para que él/ella te encuentre.`
      : `Señor,<br>
      Gracias por llamarme, por encontrarte conmigo en medio de mi vida y por confiar en mí, incluso cuando no sé muy bien qué puedo ofrecerte.<br>
      Hoy quiero pedirte que también puedas hacerme instrumento Tuyo para llegar a otros.<br>
      Enséñame a estar atento, a acercarme sin miedo, a escuchar y a compartir con sencillez todo lo que he encontrado en Ti.<br>
      Hoy quiero aprender a ser tu discípulo, no solo con mis palabras, sino también con mis decisiones y con la manera en que vivo cada día.`
  }
}

/* ── SELECCIONAR ORACIÓN ── */
window.selPrayer = (type) => {
  document.querySelectorAll('.poc').forEach(c => {
    c.classList.remove('on');
    c.setAttribute('aria-pressed', 'false');
  });
  const card = document.getElementById('poc-' + type);
  card.classList.add('on');
  card.setAttribute('aria-pressed', 'true');

  document.getElementById('pbody').innerHTML = buildPrayer(type);

  const d = document.getElementById('pdisp');
  d.classList.remove('show');
  void d.offsetHeight; // reinicia la animación
  d.classList.add('show');

  document.getElementById('p-next').style.display = 'flex';
  setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
};

window.resetPrayer = () => {
  document.querySelectorAll('.poc').forEach(c => {
    c.classList.remove('on');
    c.setAttribute('aria-pressed', 'false');
  });
  document.getElementById('pdisp').classList.remove('show');
  document.getElementById('p-next').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* ── COMPARTIR ── */
window.shareExp = async () => {
  const url = location.href;
  const btn = document.getElementById('share-btn');
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Lo que recibiste, puedes compartirlo',
        text: 'Una reflexión sobre el Evangelio — Mateo 4, 18-22',
        url,
      });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    const orig = btn.innerHTML;
    btn.textContent = '¡Enlace copiado!';
    setTimeout(() => { btn.innerHTML = orig; }, 2200);
  } catch {}
};

/* ── REINICIAR ── */
window.restart = () => {
  Object.assign(st.s2, { text: '', chips: [] });
  Object.assign(st.s3, { name: '', what: '' });
  Object.assign(st.s4, { name: '', opts: [], more: '' });
  show(1);
};

/* ── INICIO ── */
const s1 = document.getElementById('s1');
s1.classList.add('active');
requestAnimationFrame(() => requestAnimationFrame(() => s1.classList.add('in')));
updateProgress();
updateBack();
