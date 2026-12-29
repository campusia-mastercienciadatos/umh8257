/* ══ Generadores de retos de la 8257. ══ */
const PLANTILLAS = {capas: ['geom', 'codigo', 'vale', 'variables'], histo: ['sturges', 'freedman', 'cuenta', 'densidad'], caja: ['iqr', 'valla', 'atipicos', 'calla'], ojo: ['sector', 'radio', 'engano', 'mejor'], color: ['contra', 'paleta', 'canal', 'bueno'], foco: ['tema', 'titulo', 'tinta', 'regla'], logar: ['tasa', 'dobla', 'distancia', 'cuando'], tapado: ['alfa', 'paneles', 'celda', 'remedio']};
const TEMA_PL = {capas: _tm('A1', PLANTILLAS.capas), histo: _tm('A2', PLANTILLAS.histo), caja: _tm('A3', PLANTILLAS.caja), ojo: _tm('B1', PLANTILLAS.ojo), color: _tm('B2', PLANTILLAS.color), foco: _tm('B3', PLANTILLAS.foco), logar: _tm('C1', PLANTILLAS.logar), tapado: _tm('C2', PLANTILLAS.tapado)};
const ABC = 'ABCDEFGH';
const vfDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, z] = L[k]; return {tipo: 'vf', ok: !!b, a: [q], solA: [z], data: {k, z: r()}}; };
const omDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, ...m] = L[k]; return {tipo: 'om', ...om(r, b, m), a: [q], solA: [b], data: {k, z: r()}}; };
const nueve = r => Array.from({length: 9}, () => entre(r, 5, 40));
const GEN = {
  capas: {
    pre: r => { const O = LABS.capas.op, n = entre(r, 80, 400, 10); return {tipo: 'om', ...om(r, O.disp, [O.barras, O.sector, O.cajas]), a: [n], solA: [n], clave: [O.disp], data: {n}}; },
    geom: r => omDe(r, LABS.capas.op.usos),
    codigo: r => { const [q, b, ...m] = elige(r, [['geom_point()', 'aes(horas, nota)', 'aes(grupo)', 'aes(turno)', 'aes(nota)'], ['geom_bar()', 'aes(grupo)', 'aes(horas, nota)', 'aes(grupo, nota)', 'aes(nota, horas)'], ['geom_histogram()', 'aes(nota)', 'aes(grupo)', 'aes(horas, nota)', 'aes(grupo, nota)'], ['geom_boxplot()', 'aes(grupo, nota)', 'aes(grupo)', 'aes(turno)', 'aes(turno, grupo)']]); return {tipo: 'om', ...om(r, b, m), a: [q], solA: [b], data: {q, z: r()}}; },
    vale: r => { const g = elige(r, ['point', 'bar', 'histogram', 'boxplot']), x = elige(r, ['horas', 'nota', 'grupo', 'turno']), y = elige(r, ['', 'horas', 'nota']); if (x === y || valida(g, x, y) === 'tira') return GEN.capas.vale(r); const v = valida(g, x, y); return {tipo: 'vf', ok: !v, a: [`ggplot(alumnos, aes(${x}${y ? ', ' + y : ''})) + geom_${g}()`], solA: [v ? LABS.capas.op.por[v] : LABS.capas.op.bien], data: {g, x, y}}; },
    variables: r => { const L = [['aes(horas, nota, color = grupo)', 3], ['aes(horas, nota)', 2], ['aes(grupo, nota, fill = turno)', 3], ['aes(horas, nota, color = grupo, shape = turno)', 4], ['aes(nota)', 1], ['aes(horas, nota, color = grupo, shape = grupo)', 3], ['aes(horas, nota, size = edad, color = turno)', 4]], [q, v] = elige(r, L); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [q], solA: [v], numeros: [v], data: {q, z: r()}}; }
  },
  histo: {
    pre: r => { const O = LABS.histo.op, n = entre(r, 200, 500, 50); return {tipo: 'om', ...om(r, O.una, [O.dos, O.muchas, O.vacio]), a: [n], solA: [n], clave: [O.una], data: {n}}; },
    sturges: r => { const n = entre(r, 40, 3000), v = Math.ceil(Math.log2(n)) + 1; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [n], solA: [n, num2(R2(Math.log2(n))), v], numeros: [v], data: {n}}; },
    freedman: r => { const c = entre(r, 3, 10), i = entre(r, 4, 40), v = 2 * i / c; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [c ** 3, i], solA: [i, c ** 3, c, num2(R2(v))], numeros: [v], data: {c, i}}; },
    cuenta: r => { const w = elige(r, [5, 10]), a = w * entre(r, 1, 3), D = [a, a + w, ...Array.from({length: 9}, () => entre(r, a - w, a + 2 * w))], M = mezcla(D, r), v = M.filter(x => x >= a && x < a + w).length; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [M.join('; '), a, a + w], solA: [M.filter(x => x >= a && x < a + w).sort((p, q) => p - q).join('; '), v], numeros: [v], data: {M, a, w}}; },
    densidad: r => { const n = elige(r, [100, 200, 400, 500]), w = elige(r, [2, 4, 5]), c = entre(r, 1, 18) * n / 100, v = c / (n * w); return {tipo: 'num', ok: v, tolAbs: 0.0006, a: [n, w, c], solA: [c, n, w, num2(v)], numeros: [v], data: {n, w, c}}; }
  },
  caja: {
    pre: r => { const O = LABS.caja.op, n = entre(r, 60, 300, 20); return {tipo: 'om', ...om(r, O.igual, [O.doble, O.hueca, O.dos]), a: [n], solA: [n], clave: [O.igual], data: {n}}; },
    iqr: r => { const D = nueve(r), c = cajaDe(D); return {tipo: 'num', ok: c.iq, tolAbs: 0.01, a: [D.join('; ')], solA: [D.slice().sort((a, b) => a - b).join('; '), num2(c.q3), num2(c.q1), num2(c.iq)], numeros: [c.iq], data: {D}}; },
    valla: r => { const q1 = entre(r, 10, 40), iq = entre(r, 4, 24, 2), v = q1 + iq + 1.5 * iq; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [q1, q1 + iq], solA: [q1 + iq, iq, v], numeros: [v], data: {q1, iq}}; },
    atipicos: r => { const D = nueve(r); if (r() < 0.7) D[0] = entre(r, 70, 95); if (r() < 0.4) D[1] = entre(r, 60, 99); const c = cajaDe(D); return {tipo: 'num', ok: c.at.length, tolAbs: 0.01, a: [D.join('; ')], solA: [num2(c.a), num2(c.b), c.at.length], numeros: [c.at.length], data: {D}}; },
    calla: r => vfDe(r, LABS.caja.op.dice)
  },
  ojo: {
    pre: r => { const O = LABS.ojo.op, a = entre(r, 21, 24); return {tipo: 'om', ...om(r, O.barras, [O.sector, O.circ, O.igual]), a: [a, a + 2], solA: [a, a + 2], clave: [O.barras], data: {a}}; },
    sector: r => { const T = Array.from({length: 4}, () => entre(r, 5, 60)), v = 360 * T[0] / suma(T); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [T.join('; ')], solA: [T[0], suma(T), fx(v, 1)], numeros: [v], data: {T}}; },
    radio: r => { const k = elige(r, [2, 3, 4, 5, 6, 8, 9]), a = entre(r, 4, 12), v = a * Math.sqrt(k); return {tipo: 'num', ok: v, tolAbs: 0.06, a: [a, k], solA: [a, k, num2(R2(v))], numeros: [v], data: {a, k}}; },
    engano: r => { const k = elige(r, [1.5, 2, 2.5, 3, 4]), v = k * k; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [num2(k)], solA: [num2(k), num2(v)], numeros: [v], data: {k, z: r()}}; },
    mejor: r => omDe(r, LABS.ojo.op.tareas)
  },
  color: {
    pre: r => { const O = LABS.color.op, n = entre(r, 5, 8); return {tipo: 'om', ...om(r, O.confunde, [O.gris, O.mejor, O.nada]), a: [n], solA: [n], clave: [O.confunde], data: {n}}; },
    contra: r => { const a = entre(r, 50, 95) / 100, b = entre(r, 2, 40) / 100, v = (a + 0.05) / (b + 0.05); return {tipo: 'num', ok: v, tolAbs: 0.03, a: [num2(a), num2(b)], solA: [num2(a), num2(b), num2(R2(v))], numeros: [v], data: {a, b}}; },
    paleta: r => omDe(r, LABS.color.op.usos),
    canal: r => { const h = aHex([entre(r, 0, 255), entre(r, 0, 255), entre(r, 0, 255)]), i = entre(r, 0, 2), c = h.slice(1 + 2 * i, 3 + 2 * i), v = hex(h)[i]; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [h, LABS.color.op.can[i]], solA: [c, `${parseInt(c[0], 16)} · 16 + ${parseInt(c[1], 16)}`, v], numeros: [v], data: {h, i}}; },
    bueno: r => vfDe(r, LABS.color.op.dichos)
  },
  foco: {
    pre: r => { const O = LABS.foco.op, n = entre(r, 7, 12); return {tipo: 'om', ...om(r, O.uno, [O.todos, O.tres, O.sombra]), a: [n], solA: [n], clave: [O.uno], data: {n}}; },
    tema: r => omDe(r, LABS.foco.op.cod),
    titulo: r => { const a = entre(r, 12, 30), b = a + entre(r, 5, 25), O = LABS.foco.op; return {tipo: 'om', ...om(r, cad`${O.dice} ${a} ${O.al} ${b} %`, [O.t1, O.t2, O.t3]), a: [a, b], solA: [cad`${O.dice} ${a} ${O.al} ${b} %`], data: {a, b}}; },
    tinta: r => { const d = entre(r, 100, 500, 10), o = entre(r, 50, 600, 10), v = 100 * d / (d + o); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [d, o], solA: [d, o, fx(v, 1)], numeros: [v], data: {d, o}}; },
    regla: r => vfDe(r, LABS.foco.op.reglas)
  },
  logar: {
    pre: r => { const O = LABS.logar.op, p = entre(r, 5, 30, 5); return {tipo: 'om', ...om(r, O.recta, [O.curva, O.plana, O.sierra]), a: [p], solA: [p], clave: [O.recta], data: {p}}; },
    tasa: r => { const a = entre(r, 40, 400, 10), p = entre(r, 3, 60), b = a * (1 + p / 100); return {tipo: 'num', ok: p, tolAbs: 0.06, a: [a, num2(R2(b))], solA: [num2(R2(b)), a, p], numeros: [p], data: {a, p}}; },
    dobla: r => { const p = entre(r, 2, 40), v = Math.log(2) / Math.log(1 + p / 100); return {tipo: 'num', ok: v, tolAbs: 0.06, a: [p], solA: [num2(R2(1 + p / 100)), num2(R2(v))], numeros: [v], data: {p}}; },
    distancia: r => { const a = elige(r, [1, 2, 5, 10, 20]), k = elige(r, [10, 100, 1000]), c = entre(r, 2, 5), v = c * Math.log10(k); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [c, a, a * k], solA: [k, Math.log10(k), c, v], numeros: [v], data: {a, k, c}}; },
    cuando: r => vfDe(r, LABS.logar.op.usos)
  },
  tapado: {
    pre: r => { const k = elige(r, [20, 30, 40, 50]), v = 100 * opac(0.1, k); return {tipo: 'om', ...om(r, cad`${fx(v, 0)} %`, [cad`10 %`, cad`${fx(v / 3, 0)} %`, cad`${fx(v / 2, 0)} %`]), a: [k], solA: [k, fx(v, 0)], clave: [cad`${fx(v, 0)}`], data: {k}}; },
    alfa: r => { const a = entre(r, 5, 50, 5), k = entre(r, 2, 8), v = 100 * opac(a / 100, k); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [num2(a / 100), k], solA: [num2(1 - a / 100), k, fx(v, 1)], numeros: [v], data: {a, k}}; },
    paneles: r => { const a = entre(r, 2, 6), b = entre(r, 2, 5), k = entre(r, 0, 1), v = k ? a * b : a; return {tipo: 'num', ok: v, tolAbs: 0.01, a: [k ? 'facet_grid(turno ~ grupo)' : 'facet_wrap(~ grupo)', a, b], solA: [k ? `${b} · ${a}` : a, v], numeros: [v], data: {a, b, k}}; },
    celda: r => { const x = entre(r, 10, 40, 5), y = entre(r, 10, 40, 5), n = entre(r, 5, 90) * 1000, v = n / (x * y); return {tipo: 'num', ok: v, tolAbs: 0.06, a: [n, x, y], solA: [n, x * y, num2(R2(v))], numeros: [v], data: {n, x, y}}; },
    remedio: r => omDe(r, LABS.tapado.op.casos)
  }
};
