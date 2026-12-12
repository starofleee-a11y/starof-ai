(() => {
// 복냥이 사이트: 앱과 같은 그림판 고양이를 그대로 그려서 보여줌
const C = window.CAT;
const $ = s => document.querySelector(s);
const PATS = [['leopard', '호피무늬'], ['patch', '얼룩'], ['mochi', '모찌'], ['caramel', '카라멜'], ['pink', '분홍이']];
const ALL = [];
for (const [p] of PATS) for (const g of [true, false]) for (const t of ['black', 'stripe']) ALL.push({ pattern: p, glasses: g, tie: t });
const PN = Object.fromEntries(PATS);
const pick = () => ALL[Math.floor(Math.random() * ALL.length)];

function svgFor(cls, d, vb) {
  return C.svgOf(C.byCls[cls])
    .replace(`<svg class="${cls} scene"`, `<svg class="${cls} scene pat-${d.pattern} glasses-${d.glasses ? 'on' : 'off'} tie-${d.tie}" preserveAspectRatio="xMidYMid meet"`)
    .replace('viewBox="0 0 1300 1220"', `viewBox="${vb || '0 0 1300 1220'}"`);
}
// 장면마다 다른 냥이가 나오도록
const designs = [
  { pattern: 'leopard', glasses: true, tie: 'stripe' }, { pattern: 'mochi', glasses: true, tie: 'black' },
  { pattern: 'caramel', glasses: false, tie: 'stripe' }, { pattern: 'pink', glasses: true, tie: 'black' },
  { pattern: 'patch', glasses: true, tie: 'stripe' }
];
document.querySelectorAll('[data-scene]').forEach((el, i) => {
  el.innerHTML = svgFor(el.dataset.scene, designs[i % designs.length], el.dataset.vb);
});
document.querySelectorAll('[data-cat="head"]').forEach(el => {
  el.innerHTML = svgFor('default', { pattern: 'mochi', glasses: true, tie: 'black' }, '50 290 740 620');
});

// ---- 90년대처럼 초당 12장 뚝뚝 재생 (보이는 장면만) ----
const visible = new Set();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)), { rootMargin: '100px' });
document.querySelectorAll('svg.scene').forEach(s => io.observe(s));
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
let frame = 0;
setInterval(() => {
  const t = frame * 50;
  document.getAnimations().forEach(a => {
    const el = a.effect && a.effect.target;
    const s = el && el.closest && el.closest('svg.scene');
    if (!s) return;
    a.pause();
    if (visible.has(s)) a.currentTime = t;
  });
  visible.forEach((s, i) => {
    const j = s.querySelector('.jit'); if (!j) return;
    const r = k => rnd(frame * 7 + k + (s.__i || 0) * 13) - .5;
    j.setAttribute('transform', `translate(${(r(1) * 12).toFixed(1)},${(r(2) * 10).toFixed(1)}) rotate(${(r(3) * 1).toFixed(2)} 650 610)`);
  });
  frame++;
}, 83);
document.querySelectorAll('svg.scene').forEach((s, i) => s.__i = i);

// ---- 오늘 번 돈 계산 (9-18시, 점심 12-13시, 21일) ----
const S = { start: 9 * 60, end: 18 * 60, l0: 12 * 60, l1: 13 * 60, days: 21 };
const won = n => Math.floor(n).toLocaleString('ko-KR');
let salary = 3000000;
const hourly = () => salary / S.days / ((S.end - S.start - (S.l1 - S.l0)) / 60);
function earnedNow() {
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  const wk = d.getDay() === 0 || d.getDay() === 6;
  const t = Math.min(Math.max(m, S.start), S.end);
  const worked = (t - S.start) - Math.max(0, Math.min(t, S.l1) - Math.max(S.start, S.l0));
  return { wk, m, v: worked / 60 * hourly(), full: (S.end - S.start - 60) / 60 * hourly() };
}
function tickMoney() {
  const e = earnedNow();
  let label, val;
  if (e.wk) { label = '주말엔 쉬는 날! 평일 하루면'; val = e.full; }
  else if (e.m < S.start) { label = '아직 출근 전이에요. 오늘 하루 벌 돈'; val = e.full; }
  else if (e.m >= S.end) { label = '오늘 하루 번 돈 (퇴근 완료!)'; val = e.full; }
  else { label = '오늘 지금까지 번 돈'; val = e.v; }
  $('#earnLabel').textContent = label;
  $('#earned').textContent = '₩ ' + won(val);
  $('#perMin').textContent = `1분에 ₩ ${won(hourly() / 60)} · 시급 ₩ ${won(hourly())}`;
  const mt = document.querySelector('.paint text.money');
  if (mt) mt.textContent = '₩ ' + won(e.wk || e.m < S.start || e.m >= S.end ? e.full : e.v);
}
$('#salary').addEventListener('input', ev => {
  const n = +ev.target.value.replace(/[^0-9]/g, '');
  ev.target.value = n ? n.toLocaleString('ko-KR') : '';
  salary = n || 0; tickMoney();
});
tickMoney(); setInterval(tickMoney, 1000);

// ---- 냥줍 룰렛 ----
const jup = $('#jupScene'), chips = $('#jupChips'), btn = $('#jupBtn');
const chipHtml = d => `<span class="chip">${PN[d.pattern]}</span><span class="chip">안경 ${d.glasses ? 'O' : 'X'}</span><span class="chip">넥타이 ${d.tie === 'stripe' ? '빨간 줄무늬' : '검정'}</span>`;
function showJup(d) {
  jup.innerHTML = svgFor('default', d, '20 330 820 840');
  const s = jup.querySelector('svg'); io.observe(s); visible.add(s);
  chips.innerHTML = chipHtml(d);
}
showJup({ pattern: 'leopard', glasses: true, tie: 'stripe' });
let rolling = false;
btn.addEventListener('click', () => {
  if (rolling) return; rolling = true; btn.disabled = true;
  const final = pick(); let n = 0; const total = 14;
  const next = () => {
    showJup(n >= total ? final : ALL[Math.floor(Math.random() * ALL.length)]);
    n++;
    if (n > total) { rolling = false; btn.disabled = false; btn.textContent = '냥줍 완료! 한 번 더'; return; }
    setTimeout(next, 80 + n * n * 2.5);
  };
  next();
});

// ---- 지금 복냥이는 뭐 하는 중? ----
function nowKey() {
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
  if (d.getDay() === 0 || d.getDay() === 6) return ['default', '주말이라 뒹굴뒹굴'];
  if (m < S.start - 30) return ['default', '출근 전 꾸벅꾸벅'];
  if (m < S.start) return ['commute', '출근'];
  if (m >= S.end) return m < S.end + 240 ? ['night', '야근'] : ['default', '퇴근 후 휴식'];
  if (m >= S.l0 && m < S.l1) return ['lunch', '점심'];
  if (m >= S.end - 60) return ['timer', '퇴근 카운트다운'];
  const k = m - S.start;
  if (k % 60 < 2) return ['todo', '할 일 브리핑'];
  if (k % 30 >= 15 && k % 30 < 17) return ['money', '실시간 월급 세기'];
  return ['default', '열일'];
}
function tickNow() {
  const [k, label] = nowKey();
  $('#nowState').textContent = label;
  document.querySelectorAll('.timeline li').forEach(li => li.classList.toggle('now', li.dataset.k === k));
}
tickNow(); setInterval(tickNow, 30000);
})();
