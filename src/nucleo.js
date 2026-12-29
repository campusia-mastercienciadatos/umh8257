/* ══ Núcleo de la 8257: datos inventados, reglas de gráficos, histograma, caja, color y saturación. Lógica pura. ══ */
const ALUM = (() => { const r = prng(814); return Array.from({length: 120}, (_x, i) => { const g = i % 4, h = clamp(6 + 2.4 * normal(r) + g * 0.8, 0.5, 14), t = r() < 0.5 ? 0 : 1; return {horas: Math.round(h * 10) / 10, nota: Math.round(clamp(2.6 + 0.42 * h + [0, 0.6, -0.4, 0.3][g] + 1.05 * normal(r), 0, 10) * 10) / 10, grupo: 'ABCD'[g], turno: 'MT'[t]}; }); })();
const TIPOV = {horas: 'n', nota: 'n', grupo: 'c', turno: 'c'};
/* ¿tiene sentido? devuelve '' o el motivo */
function valida(g, x, y) { const X0 = TIPOV[x], Y0 = y ? TIPOV[y] : ''; if (y && x === y) return 'igual'; if (g === 'point') return !y ? 'faltaY' : X0 === 'n' && Y0 === 'n' ? '' : Y0 === 'n' ? 'tira' : 'catY'; if (g === 'bar') return y ? 'sobraY' : X0 === 'c' ? '' : 'barNum'; if (g === 'histogram') return y ? 'sobraY' : X0 === 'n' ? '' : 'histCat'; if (g === 'boxplot') return !y ? 'faltaY' : X0 === 'c' && Y0 === 'n' ? '' : 'cajaTipo'; return 'nada'; }
const ALTURAS = (() => { const r = prng(4242); return Array.from({length: 300}, (_x, i) => Math.round((i % 2 ? 163 + 4.6 * normal(r) : 177 + 4.6 * normal(r)) * 10) / 10); })();
function histo(D, w, o) { const lo = o + w * Math.floor((Math.min(...D) - o) / w), k = Math.floor((Math.max(...D) - lo) / w) + 1, H = Array(k).fill(0); D.forEach(v => { H[Math.min(k - 1, Math.floor((v - lo) / w + 1e-9))]++; }); return {lo, w, H}; }
/* número de cimas: máximos locales, juntando mesetas */
function picos(H) { const S = [0, ...H, 0].filter((v, i, a) => !i || v !== a[i - 1]); let n = 0; for (let i = 1; i < S.length - 1; i++) if (S[i] > S[i - 1] && S[i] > S[i + 1]) n++; return n; }
function cajaDe(D) { const S = D.slice().sort((a, b) => a - b), q1 = cuantil(S, 0.25), q2 = cuantil(S, 0.5), q3b = cuantil(S, 0.75), iq = q3b - q1, a = q1 - 1.5 * iq, b = q3b + 1.5 * iq, den = S.filter(v => v >= a && v <= b); return {q1, q2, q3: q3b, iq, a, b, lo: Math.min(...den), hi: Math.max(...den), at: S.filter(v => v < a || v > b)}; }
/* color */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), aHex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('').toUpperCase();
const lin = v => { const u = v / 255; return u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4; }, des = u => 255 * (u <= 0.0031308 ? 12.92 * u : 1.055 * Math.max(u, 0) ** (1 / 2.4) - 0.055);
const lumi = h => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contraste = (a, b) => { const x = lumi(a), y = lumi(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/* deuteranopía (Machado et al., 2009, severidad 1) y gris */
const DEU = [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]];
const comoVe = (h, m) => { if (!m) return h; const c = hex(h).map(lin); if (m === 2) { const y = des(lumi(h)); return aHex([y, y, y]); } return aHex(DEU.map(f => des(clamp(f[0] * c[0] + f[1] * c[1] + f[2] * c[2], 0, 1)))); };
const labC = h => { const [r, g, b] = hex(h).map(lin), f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, X0 = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), Y0 = f(0.2126 * r + 0.7152 * g + 0.0722 * b), Z0 = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883); return [116 * Y0 - 16, 500 * (X0 - Y0), 200 * (Y0 - Z0)]; };
const distC = (a, b) => Math.hypot(...labC(a).map((v, i) => v - labC(b)[i]));
const PAL = {azules: ['#EAF3FA', '#BBD7EA', '#7FB2D6', '#3E82B5', '#0F4C7C'], arco: ['#D7191C', '#FFD400', '#1FA545', '#19A6D8', '#7B2FBE'], azro: ['#2166AC', '#92C5DE', '#F4F4F4', '#F4A582', '#B2182B'], vero: ['#1A7F37', '#A6D9A0', '#F4F4F4', '#EFA9A0', '#C22F2F'], cual: ['#0072B2', '#E69F00', '#009E73', '#CC79A7', '#111111'], pastel: ['#E57373', '#81C784', '#BCAAA4', '#AED581', '#FFB74D']};
const minD = (P, m) => { let d = 1e9; for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) d = Math.min(d, distC(comoVe(P[i], m), comoVe(P[j], m))); return d; };
const monot = P => { const l = P.map(lumi); return l.every((v, i) => !i || v < l[i - 1]) || l.every((v, i) => !i || v > l[i - 1]); };
/* nube con un grupo escondido; rejilla de 24 × 16 */
function nube(N) { const r = prng(99); return Array.from({length: N}, (_x, i) => i % 8 === 0 ? [62 + 2.2 * normal(r), 40 + 2.2 * normal(r), 1] : [clamp(50 + 17 * normal(r), 0, 100), clamp(50 + 17 * normal(r), 0, 100), 0]); }
const opac = (al, k) => 1 - (1 - al) ** k;
function rejilla(P, nx = 25, ny = 20) { const C = Array.from({length: ny}, () => Array(nx).fill(0)); P.forEach(([x, y]) => { C[clamp(Math.floor(y / 100 * ny), 0, ny - 1)][clamp(Math.floor(x / 100 * nx), 0, nx - 1)]++; }); return C; }
/* parte de la zona con datos en la que ya no se distinguen más puntos (opacidad ≥ 0,95); tam = radio, sobre 100 */
function satura(P, al, tam) { const C = rejilla(P), ar = 100 / 25 * (100 / 20), k = Math.PI * tam * tam / ar; let s = 0, n = 0; C.forEach(f => f.forEach(c => { if (c) { n++; if (opac(al, c * k) >= 0.95) s++; } })); return s / n; }
