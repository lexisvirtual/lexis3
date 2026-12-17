import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import SEO from '../components/SEO';
import LeadModal from '../components/LeadModal';
import { CREST_DEFS_HTML } from '../components/crestDefs';

/* Escala do brasão animado (quadros webp) */
const NA = 40, NT = 84;
const AN = [[[0.6458,0.5897],[0.8553,0.4504],[0.5264,0.1599],[0.6024,0.502]],[[0.6458,0.5896],[0.8555,0.4504],[0.5266,0.1599],[0.6025,0.502]],[[0.646,0.5896],[0.856,0.4505],[0.5271,0.1601],[0.6027,0.5019]],[[0.6462,0.5894],[0.8568,0.4506],[0.528,0.1605],[0.6031,0.5019]],[[0.6465,0.5892],[0.8579,0.4507],[0.5291,0.161],[0.6036,0.5019]],[[0.6468,0.589],[0.8592,0.4509],[0.5305,0.1617],[0.6042,0.5019]],[[0.6472,0.5887],[0.8606,0.4511],[0.5321,0.1624],[0.605,0.5018]],[[0.6476,0.5884],[0.8622,0.4513],[0.5339,0.1633],[0.6058,0.5017]],[[0.648,0.5881],[0.8639,0.4516],[0.5359,0.1642],[0.6066,0.5017]],[[0.6484,0.5877],[0.8656,0.4518],[0.538,0.1654],[0.6076,0.5016]],[[0.6489,0.5871999999999999],[0.8674,0.4521],[0.5402,0.1665],[0.6085,0.5016]],[[0.6493,0.5868],[0.869,0.4524],[0.5425,0.1677],[0.6095,0.5015]],[[0.6497,0.5862999999999999],[0.8706,0.4527],[0.5449,0.1691],[0.6105,0.5015]],[[0.65,0.5858],[0.872,0.4531],[0.5472,0.1704],[0.6114,0.5014]],[[0.6504,0.5852999999999999],[0.8733,0.4534],[0.5495,0.1719],[0.6124,0.5013]],[[0.6506,0.5848],[0.8743,0.4538],[0.5518,0.1734],[0.6133,0.5012]],[[0.6508,0.5841999999999999],[0.8752,0.4542],[0.5541,0.1749],[0.6141,0.5012]],[[0.651,0.5837],[0.8758,0.4545],[0.5562,0.1765],[0.6149,0.5011]],[[0.6511,0.5831999999999999],[0.8762,0.4548],[0.5582,0.1781],[0.6157,0.501]],[[0.6511,0.5826],[0.8764,0.4552],[0.5601,0.1797],[0.6163,0.501]],[[0.6511,0.582],[0.8763,0.4556],[0.5619,0.1813],[0.6169,0.5008]],[[0.651,0.5815],[0.876,0.456],[0.5636,0.1829],[0.6174,0.5008]],[[0.6509,0.581],[0.8754,0.4563],[0.5651,0.1844],[0.6179,0.5007]],[[0.6506,0.5805],[0.8746,0.4566],[0.5664,0.186],[0.6182,0.5007]],[[0.6504,0.58],[0.8737,0.457],[0.5676,0.1875],[0.6185,0.5006]],[[0.6501,0.5795],[0.8726,0.4573],[0.5686,0.1891],[0.6187,0.5005]],[[0.6497,0.5789],[0.8713,0.4576],[0.5695,0.1905],[0.6189,0.5005]],[[0.6493,0.5785],[0.8699,0.4579],[0.5703,0.1919],[0.619,0.5004]],[[0.6489,0.578],[0.8684,0.4582],[0.571,0.1932],[0.619,0.5003]],[[0.6485,0.5777],[0.8669,0.4584],[0.5715,0.1944],[0.619,0.5003]],[[0.6481,0.5773],[0.8654,0.4587],[0.5719,0.1956],[0.6189,0.5002]],[[0.6477,0.5769],[0.8639,0.4589],[0.5722,0.1966],[0.6188,0.5002]],[[0.6473,0.5766],[0.8624,0.4591],[0.5725,0.1976],[0.6187,0.5002]],[[0.6469,0.5763],[0.8611,0.4593],[0.5727,0.1985],[0.6186,0.5001]],[[0.6466,0.5761],[0.8598,0.4594],[0.5728,0.1992],[0.6185,0.5001]],[[0.6463,0.5758],[0.8588,0.4596],[0.5729,0.1999],[0.6184,0.5001]],[[0.646,0.5757],[0.8579,0.4597],[0.5729,0.2004],[0.6183,0.5001]],[[0.6458,0.5756],[0.8572,0.4597],[0.5729,0.2007],[0.6182,0.5]],[[0.6457,0.5755],[0.8568,0.4598],[0.573,0.201],[0.6182,0.5]],[[0.6457,0.5755],[0.8567,0.4598],[0.573,0.2011],[0.6182,0.5]],[[0.6449,0.5757],[0.8557,0.4602],[0.5722,0.2015],[0.6174,0.5003]],[[0.6427,0.5761999999999999],[0.8528,0.4611],[0.5698,0.2028],[0.6151,0.5012]],[[0.6393,0.5771],[0.8485,0.4624],[0.5658,0.2048],[0.6113,0.5028]],[[0.6347,0.5783],[0.8432,0.4639],[0.5599,0.2076],[0.6059,0.5049]],[[0.6292,0.5797],[0.8375,0.4654],[0.5519,0.2113],[0.5986,0.5076]],[[0.623,0.5811999999999999],[0.8316,0.4667],[0.5418,0.2157],[0.5896,0.5109]],[[0.6161,0.5828],[0.826,0.4675],[0.5293,0.2208],[0.5786,0.5147]],[[0.6089,0.5842999999999999],[0.8209,0.4679],[0.5147,0.2267],[0.566,0.519]],[[0.6014,0.5859],[0.8166,0.4677],[0.4981,0.2332],[0.5518,0.5237]],[[0.5938,0.5874],[0.813,0.4669],[0.48,0.2402],[0.5364,0.5287]],[[0.5863,0.5887],[0.8103,0.4656],[0.4609,0.2475],[0.5203,0.5339]],[[0.5791,0.59],[0.8082,0.4638],[0.4415,0.255],[0.504,0.5391]],[[0.5724,0.5911],[0.8068,0.4618],[0.4227,0.2623],[0.4882,0.5441]],[[0.5663,0.592],[0.8058,0.4596],[0.4051,0.2692],[0.4735,0.5488]],[[0.561,0.5928],[0.8052,0.4574],[0.3896,0.2753],[0.4606,0.5529]],[[0.5568,0.5935],[0.8048,0.4555],[0.3771,0.2803],[0.4501,0.5563]],[[0.5538,0.5939],[0.8046,0.4541],[0.3681,0.2839],[0.4426,0.5587]],[[0.5523,0.5941],[0.8045,0.4533],[0.3633,0.2858],[0.4386,0.56]],[[0.5521,0.5941],[0.8045,0.4533],[0.3628,0.286],[0.4382,0.5601]],[[0.5522,0.5941],[0.8045,0.4533],[0.3631,0.2859],[0.4384,0.5601]],[[0.5523,0.5942],[0.8046,0.4535],[0.3637,0.2857],[0.4388,0.56]],[[0.5525,0.5942],[0.8048,0.4538],[0.3646,0.2853],[0.4394,0.5599]],[[0.5527,0.5942999999999999],[0.8049,0.4541],[0.3658,0.285],[0.4402,0.5597]],[[0.5529,0.5943999999999999],[0.8051,0.4545],[0.3671,0.2844],[0.4411,0.5595]],[[0.5532,0.5945],[0.8053,0.4549],[0.3687,0.2838],[0.4421,0.5592]],[[0.5536,0.5946],[0.8055,0.4555],[0.3704,0.2832],[0.4433,0.559]],[[0.5539,0.5948],[0.8057,0.456],[0.3722,0.2825],[0.4446,0.5587]],[[0.5543,0.5949],[0.8058,0.4566],[0.3742,0.2818],[0.4459,0.5583]],[[0.5546,0.595],[0.8059,0.4572],[0.3762,0.2811],[0.4473,0.558]],[[0.555,0.5951],[0.806,0.4578],[0.3783,0.2803],[0.4487,0.5577]],[[0.5554,0.5952999999999999],[0.8061,0.4584],[0.3805,0.2796],[0.4502,0.5573]],[[0.5557,0.5953999999999999],[0.8061,0.4591],[0.3826,0.2788],[0.4517,0.557]],[[0.5561,0.5955],[0.8061,0.4597],[0.3847,0.278],[0.4531,0.5566]],[[0.5564,0.5957],[0.8061,0.4603],[0.3868,0.2772],[0.4546,0.5563]],[[0.5568,0.5958],[0.806,0.4609],[0.3888,0.2765],[0.456,0.556]],[[0.5571,0.5959],[0.8059,0.4615],[0.3907,0.2758],[0.4573,0.5557]],[[0.5573,0.596],[0.8058,0.462],[0.3924,0.2752],[0.4585,0.5554]],[[0.5576,0.5961],[0.8057,0.4624],[0.3941,0.2747],[0.4596,0.5551]],[[0.5578,0.5962],[0.8055,0.4629],[0.3955,0.2742],[0.4607,0.5549]],[[0.558,0.5962999999999999],[0.8054,0.4632],[0.3967,0.2737],[0.4615,0.5547]],[[0.5582,0.5962999999999999],[0.8053,0.4636],[0.3977,0.2734],[0.4622,0.5545]],[[0.5583,0.5963999999999999],[0.8052,0.4638],[0.3985,0.2731],[0.4627,0.5544]],[[0.5583,0.5963999999999999],[0.8051,0.4639],[0.3989,0.273],[0.4631,0.5543]],[[0.5584,0.5963999999999999],[0.8051,0.4639],[0.3991,0.2729],[0.4632,0.5543]]];

const QS = [
    ['Could you walk us through the numbers?', 'Sure, let me share my screen.', ['We can walk there.', 'The numbers are walking.'], '"Walk us through" é explicar passo a passo.'],
    ['Let’s circle back to this on Monday.', 'Works for me.', ['Which circle?', 'Monday is a circle.'], '"Circle back" é retomar o assunto depois.'],
    ['Where do we stand on the contract?', 'We’re waiting for their signature.', ['We stand in the lobby.', 'On the contract page.'], '"Where do we stand" pergunta em que pé está.'],
    ['I’m afraid we can’t meet that deadline.', 'What date would work for you?', ['Don’t be afraid.', 'Nice to meet you.'], '"I’m afraid" suaviza uma má notícia. Não é medo.'],
    ['Shall we call it a day?', 'Yes, let’s pick this up tomorrow.', ['It’s a Wednesday.', 'I’ll call you today.'], '"Call it a day" é encerrar por hoje.']
];

const FONE = '5519988197383';
const track = (ev, d) => { try { (window.dataLayer = window.dataLayer || []).push({ event: ev, ...d }); } catch (e) {} };
const wa = (t) => 'https://wa.me/' + FONE + '?text=' + encodeURIComponent(t);

const Home = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState('');
    const openModal = (course = '') => {
        track('consultor_click', { curso: course || 'geral' });
        setSelectedCourse(course);
        setIsModalOpen(true);
    };

    useEffect(() => {
        const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
        const R = document.documentElement;
        const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
        const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
        const mix = (a, b, t) => a + (b - a) * t;
        const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };

        /* Sequência do brasão: quadros carregados do mais espaçado ao mais fino */
        const small = Math.min(innerWidth, innerHeight) * (devicePixelRatio || 1) < 820 || navigator.connection?.saveData;
        const F = [], dir = small ? 'm/' : 'f/';
        const near = i => { for (let d = 0; d < NT; d++) { if (F[i - d]?.ok) return F[i - d]; if (F[i + d]?.ok) return F[i + d]; } };
        const load = (a, b, done) => {
            const o = [];
            for (const s of small ? [16, 8, 4, 2] : [16, 8, 4, 2, 1]) for (let i = a; i < b; i += s) if (!o.includes(i)) o.push(i);
            let k = 0;
            const nx = () => {
                const i = o[k++]; if (i == null) return;
                if (F[i]) return nx();
                const m = F[i] = new Image(); m.decoding = 'async';
                m.onload = () => { (m.decode ? m.decode().catch(() => {}) : Promise.resolve()).then(() => { m.ok = 1; done(); nx(); }); };
                m.onerror = nx; m.src = '/seq/' + dir + String(i).padStart(3, '0') + '.webp';
            };
            for (let j = 0; j < 6; j++) nx();
        };
        const view = (cv, a, b) => {
            if (!cv) return null;
            const c = cv.getContext('2d'); if (small) cv.width = cv.height = 640;
            return { cv, c, a, b, t: a, f: a, last: null, draw() { const m = near(Math.round(cl(this.f, a, b))); if (m && m !== this.last) { c.clearRect(0, 0, cv.width, cv.height); c.drawImage(m, 0, 0, cv.width, cv.height); this.last = m; } } };
        };
        const A = view($('#cA'), 0, NA - 1), B = view($('#cB'), NA - 1, NT - 1);
        if (!A || !B) return;

        const hero = $('.hero'), hA = $('#hA'), hB = $$('#hB span'), niv = $('.niv'), t0 = $('#t0'), sts = $$('.st'), dots = $$('#dots span'), cal = $('#cal'), cln = $('line', cal), cdt = $('circle', cal), nav = $('#nav'), say = $('#say'), gim = $('#gim'), mob = $('#mob'), darks = $$('[data-dark]');
        if (say) say.innerHTML = say.textContent.split(/(?<=[.]) /).map(s => s.split(' ').map(w => `<span>${w}</span>`).join(' ')).join(' ');
        const sw = $$('span', say);
        let mx = 0, raf = 0, on = 0;
        const prog = el => { const r = el.getBoundingClientRect(); return cl(-r.top / (r.height - innerHeight)); };
        const scene = () => {
            const h = innerHeight, w = innerWidth;
            nav.classList.toggle('on', scrollY > 20);
            const dk = darks.some(d => { const r = d.getBoundingClientRect(); return r.top < 30 && r.bottom > 30; });
            nav.classList.toggle('lt', !dk);
            mob.classList.toggle('on', scrollY > h * 2.6 && $('#contato').getBoundingClientRect().top > h * .75 && ![niv, $('#reflexo')].some(d => { const r = d.getBoundingClientRect(); return r.top < h * .9 && r.bottom > h * .6; }));
            if (still) return;
            const hr = hero.getBoundingClientRect();
            if (hr.bottom > 0) {
                const p = prog(hero), e = ss(0, .42, p), o = ss(.5, .66, p), mobi = w <= 700;
                A.t = 5 + mx * 4 * (1 - e) + e * (NA - 6);
                A.cv.style.transform = `translate3d(0,${mix(mobi ? Math.max(.27 * h, hA.lastElementChild.offsetTop + hA.lastElementChild.offsetHeight + 14 - h * .5 + A.cv.offsetWidth * .43) : .4 * h, 0, e)}px,0) scale(${mix(1, .94, e) + o * .1})`;
                A.cv.style.opacity = 1 - o * .86;
                const a = 1 - ss(.02, .17, p);
                hA.style.opacity = a; hA.style.transform = `translate3d(0,${-70 * (1 - a)}px,0)`; hA.style.visibility = a < .02 ? 'hidden' : '';
                hB.forEach((s, i) => { const q = ss(.6 + i * .13, .72 + i * .13, p); s.style.opacity = q; s.style.transform = `translate3d(0,${30 * (1 - q)}px,0)`; });
            }
            const nr = niv.getBoundingClientRect();
            if (nr.top < h && nr.bottom > 0) {
                const p = prog(niv), e = ss(.08, .3, p), d = cl((p - .3) / .68);
                B.t = NA - 1 + e * 18 + d * (NT - NA - 18);
                const mobi = w <= 860, q = 1 - ss(.06, .13, p);
                t0.style.opacity = q; t0.style.visibility = q < .02 ? 'hidden' : '';
                const c = 1 - ss(.08, .2, p);
                B.cv.style.transform = mobi ? `translate3d(0,${c * .12 * h}px,0) scale(${1.1 - c * .2})` : `translate3d(${c * .15 * w}px,0,0) scale(${1.1 - c * .1})`;
                B.cv.style.opacity = mix(1, .26, q);
                const k = p < .26 ? -1 : Math.min(3, Math.floor((p - .26) / .185));
                if (k != on) { on = k; sts.forEach((s, i) => s.classList.toggle('on', i == k)); dots.forEach((s, i) => s.classList.toggle('on', i == k)); cal.classList.toggle('on', k >= 0); }
            }
            const sr = say?.getBoundingClientRect();
            if (sr && sr.top < h && sr.bottom > 0) { const p = cl((h * .82 - sr.top) / (h * .42 + sr.height)), n = sw.length; sw.forEach((s, i) => s.style.setProperty('--o', (.16 + .84 * cl(p * (n + 6) - i, 0, 6) / 6).toFixed(3))); }
            const gr = gim?.parentElement.getBoundingClientRect();
            if (gr && gr.top < h && gr.bottom > 0) gim.style.transform = `translate3d(0,${((gr.top + gr.height / 2 - h / 2) / h * -5).toFixed(2)}%,0)`;
        };
        const line = () => { if (on < 0 || innerWidth <= 860) return; const r = B.cv.getBoundingClientRect(), s = cal.getBoundingClientRect(), a = AN[Math.round(cl(B.f, 0, NT - 1))][on], t = sts[on].getBoundingClientRect(), x = r.left - s.left + a[0] * r.width, y = r.top - s.top + a[1] * r.height, tx = t.left - s.left - 26, ty = t.top - s.top + 34; cln.setAttribute('x1', x); cln.setAttribute('y1', y); cln.setAttribute('x2', tx); cln.setAttribute('y2', ty); cdt.setAttribute('cx', x); cdt.setAttribute('cy', y); };
        const tick = () => { raf = 0; let go = 0; for (const v of [A, B]) { const d = v.t - v.f; if (Math.abs(d) > .02) { v.f += d * .16; go = 1; } v.draw(); } line(); if (go) kick(); };
        const kick = () => { raf = raf || requestAnimationFrame(tick); };
        let sq = 0;
        const ons = () => { sq = sq || requestAnimationFrame(() => { sq = 0; scene(); kick(); }); };
        const onResize = () => { on = -2; ons(); };
        const onPointer = e => { if (scrollY < innerHeight) { mx = e.clientX / innerWidth * 2 - 1; ons(); } };
        on = -2;
        addEventListener('scroll', ons, { passive: true });
        addEventListener('resize', onResize);
        const pointerFine = matchMedia('(pointer:fine)').matches;
        if (pointerFine) addEventListener('pointermove', onPointer, { passive: true });
        if (still) {
            hero.style.height = 'auto'; if (hB[0]) hB[0].parentElement.style.display = 'none';
            A.cv.style.transform = 'translateY(30%)'; niv.classList.add('still');
            A.f = A.t = NA - 1; B.f = B.t = 62; nav.classList.add('on');
        } else { R.classList.add('js'); }
        load(0, NA, () => { A.last = A.last?.ok === 1 && near(Math.round(A.f)) === A.last ? A.last : null; kick(); });
        const nivObserver = new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); load(NA - 1, NT, () => { B.last = null; kick(); }); } }, { rootMargin: '250% 0px' });
        nivObserver.observe(niv);
        ons();

        /* Entradas discretas */
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
        $$('.rv,.see').forEach(e => still ? e.classList.add('in') : io.observe(e));

        /* Carrossel e dúvidas */
        const car = $('#car');
        const goCar = d => car.scrollBy({ left: d * (car.firstElementChild.offsetWidth + 20), behavior: still ? 'auto' : 'smooth' });
        const onPrev = () => goCar(-1), onNext = () => goCar(1);
        $('#pv').onclick = onPrev; $('#nx').onclick = onNext;
        const onCarKey = e => { if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') { e.preventDefault(); goCar(e.key == 'ArrowRight' ? 1 : -1); } };
        car.onkeydown = onCarKey;
        $$('#cats button').forEach(b => b.onclick = () => { $$('#fq details').forEach(d => { d.hidden = d.dataset.c != b.textContent; d.open = false; }); $$('#cats button').forEach(x => x.setAttribute('aria-pressed', x == b)); });

        /* Teste de reflexo */
        const box = $('#tst'), LIM = 9; let qi, ts, hit, tid;
        const intro = () => {
            box.innerHTML = `<div class="tm"></div><p class="q1 en" lang="en">Ready when you are.</p><p class="why">5 falas, 9 segundos para cada uma.</p><div class="rw"><button class="btn" id="st">Começar</button></div>`;
            $('#st').onclick = () => { qi = 0; ts = []; hit = 0; ask(); track('teste_iniciado'); };
        };
        const ask = () => {
            const q = QS[qi], o = [q[1], ...q[2]].map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
            box.innerHTML = `<div class="tm"><i></i></div><p class="q0">${qi + 1} de 5</p><p class="q1 en" lang="en">${q[0]}</p>${o.map(v => `<button class="op en" lang="en">${v}</button>`).join('')}<p class="why"></p>`;
            const s0 = performance.now(), an = $('.tm i', box).animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: LIM * 1000, fill: 'forwards' });
            const end = b => {
                clearTimeout(tid); an.pause();
                const s = Math.min(LIM, (performance.now() - s0) / 1000), ok = b && b.textContent == q[1];
                ts.push(s); if (ok) hit++; else b?.classList.add('no');
                $$('.op', box).forEach(x => { x.disabled = true; if (x.textContent == q[1]) x.classList.add('ok'); });
                $('.why', box).textContent = ok ? s.toFixed(1).replace('.', ',') + ' segundos.' : (b ? '' : 'O tempo acabou. ') + q[3];
                setTimeout(() => { ++qi < 5 ? ask() : done(); }, ok ? 1200 : 3200);
            };
            tid = setTimeout(() => end(), LIM * 1000);
            $$('.op', box).forEach(b => b.onclick = () => end(b));
        };
        const done = () => {
            const m = (ts.reduce((a, b) => a + b) / 5).toFixed(1).replace('.', ','),
                r = hit == 5 ? 'Você entende a intenção, não só as palavras. O próximo passo é ter a mesma velocidade falando.' : hit > 2 ? 'Você tem base. Falta treino para a resposta sair no automático.' : 'Você ainda traduz ao pé da letra. É exatamente isso que o treino resolve.';
            box.innerHTML = `<div class="tm"></div><p class="q0">Seu resultado</p><div class="rs"><div><b>${hit}/5</b><span>respostas naturais</span></div><div><b>${m}s</b><span>tempo médio</span></div></div><p style="font-size:20px;line-height:1.4">${r}</p><p class="why">É apenas uma amostra. O nível real sai na avaliação de perfil com um consultor.</p><div class="rw"><a class="btn" target="_blank" rel="noopener" href="${wa(`Olá! Fiz o teste de reflexo no site da Lexis: ${hit} de 5 respostas naturais, com média de ${m} segundos. Quero fazer minha avaliação de perfil.`)}">Agendar avaliação</a><button class="lk">Refazer</button></div>`;
            $('.lk', box).onclick = intro;
            track('teste_concluido', { acertos: hit });
        };
        intro();

        /* Contato e cliques de WhatsApp restantes */
        $$('[data-msg]').forEach(a => { a.href = wa(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });
        const onClickTrack = e => { const a = e.target.closest?.('a[href*="wa.me"]'); if (a) track('clique_whatsapp', { origem: a.closest('section,header,footer,.mob')?.id || 'topo' }); };
        addEventListener('click', onClickTrack);

        const I = ['m-nome', 'm-nivel', 'm-prog', 'm-obj'].map(i => document.getElementById(i));
        const upd = () => {
            const [n, a, b, c] = I.map(f => f.value.trim());
            $('#m-ir').href = wa(`Olá${n ? `, eu sou ${n}` : ''}! Meu inglês hoje ${a} e quero treinar ${b} para ${c}.`);
            try { sessionStorage.lexis2 = JSON.stringify(I.map(f => f.value)); } catch (e) {}
        };
        try { JSON.parse(sessionStorage.lexis2 || '[]').forEach((v, i) => v && (I[i].value = v)); } catch (e) {}
        I.forEach(f => f.oninput = upd); upd();
        const madForm = $('#mad');
        const onMadSubmit = e => { e.preventDefault(); $('#m-ir').click(); };
        madForm.onsubmit = onMadSubmit;

        const bg = $('#burg');
        const menu = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); bg.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); document.body.style.overflow = o ? 'hidden' : ''; };
        const onBurg = () => menu(!nav.classList.contains('open'));
        bg.onclick = onBurg;
        $$('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
        const onEsc = e => e.key == 'Escape' && menu(false);
        addEventListener('keydown', onEsc);

        return () => {
            removeEventListener('scroll', ons);
            removeEventListener('resize', onResize);
            if (pointerFine) removeEventListener('pointermove', onPointer);
            removeEventListener('click', onClickTrack);
            removeEventListener('keydown', onEsc);
            nivObserver.disconnect();
            io.disconnect();
            if (raf) cancelAnimationFrame(raf);
            clearTimeout(tid);
            document.body.style.overflow = '';
            R.classList.remove('js');
        };
    }, []);

    return (
        <div className="lexis-ar">
            <SEO
                title="Inglês é uma habilidade"
                description="Lexis English Academy. Treinamento de inglês de alta performance: Imersão presencial em São Carlos, Maestria online ao vivo e The Way em ciclos."
            />
            <Helmet>
                <link rel="preload" href="/fonts/mona-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
                <meta name="theme-color" content="#00061c" />
            </Helmet>

            <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultCourse={selectedCourse} />

            <style>{`
.lexis-ar{color-scheme:light;--night:#00061c;--navy:#000b33;--blue:#00205b;--gold:#c9ab69;--goldk:#7f6218;--ink:#0a1130;--soft:#5f6479;--mist:#f5f5f7;--line:#d9dbe3;--pale:#a9b0c8;--pad:clamp(20px,5vw,64px);--ease:cubic-bezier(.22,1,.36,1);margin:0;background:#fff;color:var(--ink);font:400 17px/1.5 Mona,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.008em;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
@font-face{font-family:Mona;src:url(/fonts/mona-sans.woff2) format("woff2");font-weight:200 900;font-stretch:75% 125%;font-display:swap}
@font-face{font-family:News;src:url(/fonts/newsreader-italic.woff2) format("woff2");font-style:italic;font-weight:200 800;font-display:swap}
html{scroll-behavior:smooth;scroll-padding-top:72px;-webkit-text-size-adjust:100%}
/* mobile-fixes.css forca overflow-x:hidden em <main>/<body>/<html> abaixo de
   768px. Isso cria um container de scroll local (overflow-y vira "auto" por
   tabela da spec) e quebra todo position:sticky das secoes .hero/.niv abaixo
   (funciona no desktop largo, trava no celular). Neutraliza so quando esta
   pagina esta montada, sem mexer na regra global usada pelas outras paginas. */
.lexis-ar main{overflow:visible!important;max-width:none!important}
html:has(.lexis-ar),body:has(.lexis-ar){overflow-x:visible!important;overflow-y:visible!important}
.lexis-ar *{box-sizing:border-box;min-width:0}
.lexis-ar h1,.lexis-ar h2,.lexis-ar h3,.lexis-ar p,.lexis-ar ul,.lexis-ar ol,.lexis-ar dl,.lexis-ar dd,.lexis-ar figure,.lexis-ar blockquote{margin:0;padding:0}
.lexis-ar ul,.lexis-ar ol{list-style:none}
.lexis-ar a{color:inherit;text-decoration:none;position:relative}
.lexis-ar button,.lexis-ar input,.lexis-ar select{font:inherit;color:inherit;letter-spacing:inherit}
.lexis-ar button{cursor:pointer;border:0;background:none;padding:0;text-align:inherit;transition:transform .2s var(--ease),filter .2s ease}
.lexis-ar button:active{transform:scale(.985)}
.lexis-ar h1,.lexis-ar h2{font-weight:500;letter-spacing:-.035em;line-height:1.06;text-wrap:balance}
.lexis-ar h2{font-size:clamp(34px,4.700vw,64px)}
.lexis-ar h3{font-weight:550;font-size:21px;line-height:1.25;letter-spacing:-.018em}
.lexis-ar :focus-visible{outline:2px solid #2f62d8;outline-offset:4px;border-radius:8px}
.lexis-ar .dk :focus-visible{outline-color:var(--gold)}
.lexis-ar .wrap{max-width:1180px;margin:auto;padding-inline:var(--pad)}
.lexis-ar .nar{max-width:900px}
.lexis-ar .sec{padding-block:clamp(96px,12vw,184px)}
.lexis-ar .dk{color:#fff;background:var(--night)}
.lexis-ar .lead{font-size:clamp(18px,1.600vw,22px);line-height:1.45;color:var(--soft);text-wrap:pretty}
.lexis-ar .dk .lead{color:var(--pale)}
.lexis-ar .en{font-family:News,Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.012em}
.lexis-ar .btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:11px 24px;border-radius:980px;font-weight:500;font-size:16.500px;line-height:1.2;background:var(--navy);color:#fff;transition:background .3s,color .3s}
.lexis-ar .btn:hover{background:var(--blue)}
.lexis-ar .dk .btn{background:#fff;color:var(--navy)}
.lexis-ar .dk .btn:hover{background:#dfe3ee}
.lexis-ar .lk{display:inline-flex;align-items:center;gap:5px;min-height:48px;font-weight:500;font-size:16.500px;color:#0b3fa8}
.lexis-ar .dk .lk{color:#fff}
.lexis-ar .lk::after{content:"";position:absolute;left:0;bottom:-2px;width:0;height:1px;background:currentColor;transition:width .4s var(--ease)}
.lexis-ar .lk:hover::after{width:100%}
.lexis-ar .rv{transition:opacity 1s var(--ease),translate 1s var(--ease)}
.js .lexis-ar .rv:not(.in){opacity:0;translate:0 22px}
.lexis-ar .k-s{fill:#d5d8df}
.lexis-ar .k-g{fill:#c2a05a}
.lexis-ar .k-n{fill:#00123a}
.lexis-ar .k-n2{fill:#0a2a6b}
.lexis-ar .w2{fill:var(--gold)}
.lexis-ar .skip{position:absolute;left:-999px}
.lexis-ar .skip:focus{left:16px;top:12px;z-index:99;background:#fff;color:var(--navy);padding:12px}
@media(prefers-reduced-motion:reduce){.lexis-ar *,.lexis-ar *::before,.lexis-ar *::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}

.lexis-ar .nav{position:fixed;inset:0 0 auto;z-index:50;color:#fff;transition:color .4s,background .4s;background:#00061c00}
.lexis-ar .nav::before{content:"";position:absolute;inset:0;-webkit-backdrop-filter:saturate(1.8) blur(20px);backdrop-filter:saturate(1.8) blur(20px);opacity:0;transition:opacity .4s;z-index:-1}
.lexis-ar .nav.on{background:#00061cb8}
.lexis-ar .nav.on::before{opacity:1}
.lexis-ar .nav.lt{color:var(--ink);background:#ffffffc7;box-shadow:0 1px 0 #0000000f}
.lexis-ar .nav .in{display:flex;align-items:center;height:58px;max-width:1180px;margin:auto;padding-inline:var(--pad);gap:30px}
.lexis-ar .brand{display:flex;align-items:center;gap:10px;margin-right:auto;cursor:pointer}
.lexis-ar .brand .c{width:40px;height:37px}
.lexis-ar .brand .w{width:74px;height:30px}
.lexis-ar .nav.lt .w2{fill:var(--goldk)}
.lexis-ar .nav.lt .k-s{fill:#9aa0b3}
.lexis-ar .nav ul{display:flex;gap:28px;font-size:14px;letter-spacing:0}
.lexis-ar .nav li a{display:block;padding:12px 0;opacity:.82;transition:opacity .25s}
.lexis-ar .nav li a:hover{opacity:1}
.lexis-ar .nav .btn{min-height:34px;padding:6px 16px;font-size:14px;letter-spacing:0;background:#fff;color:var(--navy)}
.lexis-ar .nav.lt .btn{background:var(--navy);color:#fff}
.lexis-ar .burg{display:none;width:44px;height:44px;margin-right:-11px;place-content:center}
.lexis-ar .burg i{display:block;width:19px;height:1.500px;background:currentColor;transition:transform .4s var(--ease)}
.lexis-ar .burg i+i{margin-top:6.500px}
@media(max-width:900px){.lexis-ar .burg{display:grid}.lexis-ar .nav .btn{display:none}.lexis-ar .nav .in{height:54px}.lexis-ar .nav ul{position:fixed;inset:54px 0 0;height:calc(100dvh - 54px);background:var(--night);color:#fff;flex-direction:column;gap:0;padding:26px var(--pad);font-size:29px;font-weight:500;letter-spacing:-.025em;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s}.lexis-ar .nav li a{padding:11px 0;opacity:1}.lexis-ar .nav.open{background:var(--night)!important;color:#fff}.lexis-ar .nav.open ul{opacity:1;visibility:visible;transition-delay:0s}.lexis-ar .nav.open .burg i:first-child{transform:translateY(4px) rotate(45deg)}.lexis-ar .nav.open .burg i:last-child{transform:translateY(-4px) rotate(-45deg)}}

.lexis-ar .hero{height:300vh;height:300lvh;position:relative}
.lexis-ar .stk{position:sticky;top:0;height:100vh;height:100svh;min-height:560px;overflow:hidden;display:grid}
.lexis-ar .hero .stk{background:radial-gradient(60% 52% at 50% 74%,#06245e 0,#000b33 46%,var(--night) 100%)}
.lexis-ar .obj{position:absolute;left:50%;top:50%;width:min(94vh,96vw);aspect-ratio:1;margin:calc(min(94vh,96vw)/-2) 0 0 calc(min(94vh,96vw)/-2);will-change:transform,opacity}
.lexis-ar .hero .obj{animation:ob 2.200s var(--ease) both}
@keyframes ob{from{opacity:0;filter:blur(14px)}}
.lexis-ar .h1{position:relative;text-align:center;padding:clamp(96px,15vh,170px) var(--pad) 0;align-self:start}
.lexis-ar .h1 h1{font-size:clamp(42px,6.500vw,96px);line-height:1.02;letter-spacing:-.043em;animation:hi 1.400s .1s var(--ease) both}
.lexis-ar .h1 p{margin:18px auto 24px;max-width:34em;color:#cdd3e6;font-size:clamp(18px,1.700vw,23px);line-height:1.4;text-wrap:balance;animation:hi 1.400s .25s var(--ease) both}
.lexis-ar .h1 div{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 26px;animation:hi 1.400s .4s var(--ease) both}
@keyframes hi{from{opacity:0;translate:0 18px}}
.lexis-ar .h2{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:0 var(--pad);font-size:clamp(44px,8vw,124px);font-weight:500;letter-spacing:-.045em;line-height:1.04;pointer-events:none}
.lexis-ar .h2 span{display:block;opacity:0;will-change:opacity,transform}
.lexis-ar .fade{position:absolute;inset:auto 0 0;height:22vh;background:linear-gradient(#00061c00,var(--night));pointer-events:none}
@media(max-width:700px){.lexis-ar .obj{--s:min(112vw,66vh);width:var(--s);margin:calc(var(--s)/-2) 0 0 calc(var(--s)/-2)}.lexis-ar .h1{padding-top:104px}}

.lexis-ar .say{font-size:clamp(28px,4.100vw,54px);line-height:1.18;letter-spacing:-.032em;font-weight:500;text-wrap:pretty}
.lexis-ar .say span{opacity:var(--o,1)}
.lexis-ar .bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px;margin-top:clamp(64px,8vw,120px)}
.lexis-ar .bento>div{background:var(--mist);border-radius:28px;padding:clamp(26px,2.900vw,42px);display:flex;flex-direction:column;min-height:340px}
.lexis-ar .bento h3{font-size:clamp(22px,2vw,28px);letter-spacing:-.026em;margin-bottom:8px}
.lexis-ar .bento p{color:var(--soft);max-width:46ch}
.lexis-ar .bento .a{grid-column:span 7}
.lexis-ar .bento .b{grid-column:span 5}
.lexis-ar .bento .n{background:var(--navy);color:#fff}
.lexis-ar .bento .n p{color:var(--pale)}
.lexis-ar .num{font-size:clamp(84px,10vw,152px);line-height:.9;letter-spacing:-.06em;font-weight:400;margin-top:auto}
.lexis-ar .num small{font-size:.32em;letter-spacing:-.03em;margin-left:.12em;color:var(--gold)}
.lexis-ar .ln{width:100%;height:auto;margin-top:auto;overflow:visible}
.lexis-ar .ln path{fill:none;stroke-width:1.800;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.600s .2s cubic-bezier(.5,0,.1,1)}
.lexis-ar .in .ln path,.lexis-ar .ln.in path{stroke-dashoffset:0}
.lexis-ar .ln text{font-size:15px;fill:var(--soft)}
.lexis-ar .tri{margin-top:auto;display:grid;gap:0}
.lexis-ar .tri li{display:flex;justify-content:space-between;gap:16px;padding:13px 0;border-top:1px solid var(--line);color:var(--soft)}
.lexis-ar .tri b{font-weight:550;color:var(--ink)}
.lexis-ar .tri span{text-align:right}
@media(max-width:860px){.lexis-ar .bento .a,.lexis-ar .bento .b{grid-column:1/-1}.lexis-ar .bento>div{min-height:300px}.lexis-ar .ln text{font-size:22px}.lexis-ar .ln path{stroke-width:2.600}}

.lexis-ar .niv{height:520vh;position:relative}
.lexis-ar .niv .stk{background:radial-gradient(46% 56% at 34% 52%,#051f52 0,#000b33 50%,var(--night) 100%)}
.lexis-ar .niv .obj{left:35%;--s:min(90vh,62vw);width:var(--s);margin:calc(var(--s)/-2) 0 0 calc(var(--s)/-2)}
.lexis-ar .niv .t0{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:0 var(--pad)}
.lexis-ar .niv .t0 .lead{margin:20px auto 0;max-width:32em}
.lexis-ar .st{position:absolute;left:62%;top:50%;width:min(400px,33vw);translate:0 -50%;opacity:0;transition:opacity .6s,transform .9s var(--ease);transform:translateY(18px);pointer-events:none}
.lexis-ar .st.on{opacity:1;transform:none}
.lexis-ar .st h3{font-size:clamp(46px,5.200vw,78px);font-weight:400;letter-spacing:-.05em;line-height:1;margin-bottom:14px}
.lexis-ar .st b{display:block;font-weight:500;font-size:19px;margin-bottom:6px;color:var(--gold)}
.lexis-ar .st p{color:var(--pale);font-size:18px;line-height:1.5}
.lexis-ar #cal{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.lexis-ar #cal line{stroke:var(--gold);stroke-width:1}
.lexis-ar #cal circle{fill:var(--gold)}
.lexis-ar #cal{transition:opacity .4s;opacity:0}
.lexis-ar #cal.on{opacity:1}
.lexis-ar .dots{position:absolute;left:62%;bottom:clamp(30px,6vh,64px);display:flex;gap:22px;font-size:14px;color:#7a83a3;letter-spacing:0}
.lexis-ar .dots span{transition:color .4s;padding-top:12px;border-top:1px solid #2a3563;min-width:52px}
.lexis-ar .dots .on{color:#fff;border-color:var(--gold)}
@media(max-width:860px){.lexis-ar .niv .stk{background:radial-gradient(80% 40% at 50% 34%,#051f52 0,#000b33 55%,var(--night) 100%)}.lexis-ar .niv .obj{left:50%;top:36%;--s:min(104vw,56vh)}.lexis-ar .st{left:var(--pad);right:var(--pad);width:auto;top:auto;bottom:104px;translate:0 0}.lexis-ar .st h3{font-size:48px;margin-bottom:8px}.lexis-ar .st p{font-size:17px}.lexis-ar #cal{display:none}.lexis-ar .dots{left:var(--pad);right:var(--pad);bottom:34px;gap:12px}.lexis-ar .dots span{flex:1;min-width:0}}
.lexis-ar .still.niv{height:auto}
.lexis-ar .still .obj{opacity:1!important}
.lexis-ar .still .stk{position:relative;height:auto;display:block;padding:120px var(--pad)}
.lexis-ar .still .obj{position:static;display:block;margin:30px auto}
.lexis-ar .still .t0,.lexis-ar .still .st{position:static;opacity:1;width:auto;translate:0 0;transform:none;max-width:700px;margin:40px auto;display:block;text-align:left}
.lexis-ar .still .dots,.lexis-ar .still #cal{display:none}

.lexis-ar .prg{background:var(--mist)}
.lexis-ar .hd{text-align:center;max-width:820px;margin:0 auto clamp(48px,6vw,84px)}
.lexis-ar .hd .lead{margin-top:18px}
.lexis-ar .cmp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.lexis-ar .pc{background:#fff;border-radius:28px;padding:clamp(26px,2.600vw,38px);display:flex;flex-direction:column;scroll-margin-top:90px}
.lexis-ar .pc h3{font-size:clamp(30px,2.900vw,40px);font-weight:500;letter-spacing:-.04em;line-height:1.05}
.lexis-ar .pc>p{color:var(--soft);margin-top:6px}
.lexis-ar .pc .q{font-size:clamp(64px,6.600vw,96px);line-height:1;letter-spacing:-.06em;font-weight:400;margin-top:34px}
.lexis-ar .pc .q small{display:block;font-size:17px;line-height:1.4;letter-spacing:-.008em;color:var(--soft);margin-top:8px;font-weight:400}
.lexis-ar .hr{position:relative;height:6px;border-radius:6px;background:#e7e9ef;margin-top:22px;overflow:hidden}
.lexis-ar .hr i{position:absolute;top:0;bottom:0;border-radius:6px;background:var(--blue);transform:scaleX(0);transform-origin:0 0;transition:transform 1.400s .3s var(--ease)}
.lexis-ar .in .hr i{transform:none}
.lexis-ar .hx{display:flex;justify-content:space-between;font-size:13.500px;color:var(--soft);margin:8px 0 24px;letter-spacing:0}
.lexis-ar .pc dl{margin-bottom:30px}
.lexis-ar .pc dl div{padding:13px 0;border-top:1px solid #e7e9ef}
.lexis-ar .pc dt{font-size:14px;color:var(--soft);letter-spacing:0}
.lexis-ar .pc dd{font-weight:500;line-height:1.35}
.lexis-ar .pc .btn{margin-top:auto}
@media(max-width:960px){.lexis-ar .cmp{grid-template-columns:minmax(0,1fr)}.lexis-ar .pc{width:100%;max-width:560px;margin-inline:auto}}

.lexis-ar .ref .box{background:var(--night) radial-gradient(70% 90% at 80% 0,#08265f 0,#000b33 48%,#00061c 100%);color:#fff;border-radius:34px;padding:clamp(30px,5.500vw,84px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.100fr);gap:clamp(34px,6vw,90px);min-height:560px;align-items:center}
.lexis-ar .ref h2{font-size:clamp(32px,3.900vw,54px)}
.lexis-ar .ref .lead{margin-top:18px}
.lexis-ar #tst{min-height:400px;display:flex;flex-direction:column}
.lexis-ar .tm{height:1px;background:#ffffff2e;margin-bottom:30px}
.lexis-ar .tm i{display:block;height:1px;background:var(--gold);transform-origin:0 0}
.lexis-ar .q0{font-size:15px;color:var(--pale);letter-spacing:0}
.lexis-ar .q1{font-size:clamp(29px,2.900vw,42px);line-height:1.14;margin:10px 0 28px}
.lexis-ar .op{display:block;width:100%;min-height:54px;padding:12px 0;border-top:1px solid #ffffff24;font-size:21px;color:#dfe4f3;transition:color .25s,padding .35s var(--ease)}
.lexis-ar .op:last-of-type{border-bottom:1px solid #ffffff24}
.lexis-ar .op:hover:not(:disabled){color:#fff;padding-left:10px}
.lexis-ar .op.ok{color:var(--gold)!important;padding-left:10px}
.lexis-ar .op.no{opacity:.4;text-decoration:line-through;text-decoration-thickness:1px}
.lexis-ar .op:disabled{cursor:default}
.lexis-ar .why{min-height:48px;margin-top:18px;font-size:16px;color:var(--pale)}
.lexis-ar .rs{display:flex;gap:48px;margin:16px 0 22px}
.lexis-ar .rs b{display:block;font-size:clamp(58px,6vw,84px);font-weight:400;letter-spacing:-.06em;line-height:1}
.lexis-ar .rs span{font-size:15px;color:var(--pale)}
.lexis-ar .rw{display:flex;flex-wrap:wrap;gap:8px 26px;margin-top:auto;padding-top:24px}
.lexis-ar #tst .btn{align-self:flex-start}
@media(max-width:860px){.lexis-ar .ref .wrap{padding-inline:12px}.lexis-ar .ref .box{grid-template-columns:minmax(0,1fr);border-radius:28px}}

.lexis-ar .kit{padding-top:0}
.lexis-ar .kit .wrap{display:grid;grid-template-columns:minmax(0,1.100fr) minmax(0,1fr);gap:clamp(44px,8vw,120px);align-items:center}
.lexis-ar .kit .lead{margin:18px 0 36px}
.lexis-ar .kit li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.300fr);gap:18px;padding:15px 0;border-top:1px solid var(--line)}
.lexis-ar .kit li:last-child{border-bottom:1px solid var(--line)}
.lexis-ar .kit li b{font-weight:550}
.lexis-ar .kit li span{color:var(--soft)}
.lexis-ar .ch{background:var(--mist);border-radius:28px;padding:clamp(22px,2.800vw,38px);min-height:560px;display:flex;flex-direction:column;justify-content:center;gap:10px}
.lexis-ar .ch p{max-width:82%;padding:13px 19px;border-radius:22px;background:#fff;font-size:20px;line-height:1.3;transition:opacity .7s var(--ease),transform .7s var(--ease);transition-delay:calc(var(--i)*.55s)}
.lexis-ar .ch .me{align-self:flex-end;background:var(--blue);color:#fff}
.js .lexis-ar .ch:not(.in) p{opacity:0;transform:translateY(12px)}
.lexis-ar figcaption{margin-top:14px;font-size:14px;color:var(--soft);text-align:center;letter-spacing:0}
@media(max-width:860px){.lexis-ar .kit .wrap{grid-template-columns:minmax(0,1fr)}.lexis-ar .ch{min-height:500px}.lexis-ar .kit li{grid-template-columns:minmax(0,1fr);gap:0}}

.lexis-ar .gar{position:relative;min-height:min(100vh,900px);display:grid;align-items:end;overflow:hidden;background:#00040f}
.lexis-ar .gar img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;will-change:transform}
.lexis-ar .gar::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#00040fd9 0,#00040f66 48%,#00040f00 75%),linear-gradient(0deg,#00040fcc,#00040f00 60%)}
@media(max-width:700px){.lexis-ar .gar img{object-position:78% 50%}.lexis-ar .gar::after{background:linear-gradient(0deg,#00040ff5 34%,#00040fb8 58%,#00040f22 82%)}}
.lexis-ar .gar .wrap{position:relative;z-index:1;width:100%;padding-block:120px clamp(64px,8vw,110px)}
.lexis-ar .gar h2{font-size:clamp(42px,6.600vw,100px);letter-spacing:-.05em;line-height:1}
.lexis-ar .gar .lead{max-width:35em;margin:22px 0 22px;color:#ccd3e6}

.lexis-ar .dep{background:var(--mist);overflow:hidden}
.lexis-ar .dh{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:clamp(36px,4.500vw,64px)}
.lexis-ar .dh div{display:flex;flex:none;gap:10px}
.lexis-ar .ar{flex:none;width:44px;height:44px;border-radius:50%;background:#e4e6ec;display:grid;place-items:center;transition:background .25s}
.lexis-ar .ar:hover{background:#d6d9e2}
.lexis-ar .ar svg{width:17px;fill:none;stroke:currentColor;stroke-width:1.800;stroke-linecap:round;stroke-linejoin:round}
.lexis-ar .car{--e:max(var(--pad),calc((100vw - 1180px)/2 + var(--pad)));display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-inline:var(--e);scroll-padding-inline:var(--e)}
.lexis-ar .car::-webkit-scrollbar{display:none}
.lexis-ar .car blockquote{flex:0 0 min(440px,82vw);scroll-snap-align:start;background:#fff;border-radius:28px;padding:clamp(28px,3vw,42px);display:flex;flex-direction:column;justify-content:space-between;gap:48px;min-height:380px}
.lexis-ar .car p{font-size:clamp(20px,1.600vw,23px);line-height:1.4;letter-spacing:-.018em;text-wrap:pretty}
.lexis-ar .car footer{color:var(--soft);font-size:16px}
.lexis-ar .car b{display:block;font-weight:550;color:var(--ink)}
.lexis-ar .faq details{border-top:1px solid var(--line)}
.lexis-ar .faq details[hidden]{display:none}
.lexis-ar #fq{border-bottom:1px solid var(--line)}
.lexis-ar .faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:24px;padding:23px 0;font-size:clamp(18px,1.500vw,21px);font-weight:500;letter-spacing:-.018em;line-height:1.3}
.lexis-ar .faq summary::-webkit-details-marker{display:none}
.lexis-ar .faq summary::after{content:"";flex:none;width:9px;height:9px;border:solid var(--soft);border-width:0 1.600px 1.600px 0;transform:rotate(45deg);margin:-5px 6px 0 0;transition:transform .4s var(--ease)}
.lexis-ar .faq [open] summary::after{transform:rotate(225deg);margin-top:5px}
.lexis-ar .faq details p{color:var(--soft);padding:0 48px 26px 0;max-width:66ch;animation:fa .6s var(--ease)}
@keyframes fa{from{opacity:0;translate:0 -6px}}
.lexis-ar .cats{display:flex;gap:6px;justify-content:center;margin:0 auto 44px;flex-wrap:wrap}
.lexis-ar .cats button{min-height:44px;padding:8px 18px;border-radius:980px;font-size:16px;color:var(--soft);transition:background .25s,color .25s}
.lexis-ar .cats button[aria-pressed=true]{background:var(--navy);color:#fff}

.lexis-ar .fim{border-top:1px solid #ececf1}
.lexis-ar .fim .lead{margin-top:16px}
.lexis-ar .mad{font-size:clamp(25px,3.500vw,46px);line-height:1.62;letter-spacing:-.032em;font-weight:400;margin:clamp(38px,5vw,68px) 0 clamp(34px,4vw,54px);color:#8a90a5}
.lexis-ar .mad input,.lexis-ar .mad select{color:var(--ink);font-weight:500;background:none;border:0;border-bottom:1px solid #aab0c2;border-radius:0;padding:0 .06em;max-width:100%;height:1.340em;line-height:1.200;appearance:none;-webkit-appearance:none;field-sizing:content;cursor:pointer;transition:border-color .3s;text-overflow:ellipsis}
.lexis-ar .mad select{padding-right:.8em;background:no-repeat right .12em center/.4em url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%237f6218' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1.500 1.500 6 6l4.500-4.500'/%3E%3C/svg%3E")}
.lexis-ar .mad :is(input,select):is(:hover,:focus){border-color:var(--goldk)}
.lexis-ar .mad option{font-size:17px;background:#fff}
.lexis-ar .mad input{width:5.200em;cursor:text}
.lexis-ar .mad input::placeholder{color:#a9aec0;opacity:1}
@supports(field-sizing:content){.lexis-ar .mad input{width:auto;min-width:2em}}
.lexis-ar .fim .row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px}
.lexis-ar .fim .row p{color:var(--soft)}
.lexis-ar .fim .btn{min-height:54px;padding-inline:30px}
.lexis-ar .ft{padding:clamp(80px,9vw,140px) 0 30px;background:radial-gradient(50% 60% at 50% 30%,#041c4c 0,#000b33 50%,var(--night) 100%)}
.lexis-ar .ft .ob{display:block;width:min(340px,66vw);height:auto;margin:0 auto 8px}
.lexis-ar .ft .w{display:block;width:210px;height:86px;margin:0 auto}
.lexis-ar .ft .s{text-align:center;font-size:22px;color:var(--pale);margin-top:18px}
.lexis-ar .fc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px;margin-top:clamp(60px,7vw,100px);padding-top:36px;border-top:1px solid #ffffff1f;font-size:15px;letter-spacing:0;color:var(--pale)}
.lexis-ar .fc h3{font-size:15px;font-weight:550;color:#fff;margin-bottom:8px;letter-spacing:0}
.lexis-ar .fc a{display:inline-block;padding:5px 0}
.lexis-ar .fc a:hover{color:#fff}
.lexis-ar .fc address{font-style:normal;line-height:1.75}
.lexis-ar .cr{display:flex;flex-wrap:wrap;gap:6px 28px;justify-content:space-between;margin-top:44px;font-size:13.500px;letter-spacing:0;color:#7f88a6}
.lexis-ar .cr a:hover{color:#fff}
.lexis-ar .mob{display:none}
@media(max-width:900px){.lexis-ar .mob{display:block;position:fixed;inset:auto 14px calc(14px + env(safe-area-inset-bottom));z-index:40;transform:translateY(150%);transition:transform .6s var(--ease)}.lexis-ar .mob.on{transform:none}.lexis-ar .mob .btn{width:100%;min-height:52px;background:#000b33f2;color:#fff;box-shadow:0 0 0 1px #ffffff2b}.lexis-ar .ft{padding-bottom:96px}}
@media(max-width:700px){.lexis-ar .fc{grid-template-columns:repeat(2,minmax(0,1fr))}.lexis-ar .fc>:first-child{grid-column:1/-1}.lexis-ar .fim .btn{width:100%}}
            `}</style>

            <a className="skip" href="#metodo">Ir para o conteúdo</a>
            <div dangerouslySetInnerHTML={{ __html: CREST_DEFS_HTML }} />

            <header className="nav" id="nav">
                <div className="in">
                    <button type="button" className="brand" aria-label="Lexis English Academy, início" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <svg className="c" aria-hidden="true"><use href="#crest" /></svg>
                        <svg className="w" aria-hidden="true"><use href="#word" /></svg>
                    </button>
                    <nav aria-label="Principal">
                        <ul id="menu">
                            <li><a href="#metodo">Método</a></li>
                            <li><a href="#niveis">Níveis</a></li>
                            <li><a href="#programas">Programas</a></li>
                            <li><a href="#depoimentos">Depoimentos</a></li>
                            <li><a href="#duvidas">Dúvidas</a></li>
                            <li><a href="https://lexis.academy/blog">Blog</a></li>
                        </ul>
                    </nav>
                    <button type="button" className="btn" onClick={() => openModal()}>Falar com um consultor</button>
                    <button type="button" className="burg" id="burg" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">
                        <i></i><i></i>
                    </button>
                </div>
            </header>

            <main>
                <section className="hero dk" id="inicio" data-dark="">
                    <div className="stk">
                        <canvas className="obj" id="cA" width="960" height="960" role="img" aria-label="Brasão da Lexis English Academy em metal"></canvas>
                        <div className="fade"></div>
                        <div className="h1" id="hA">
                            <h1>Inglês é uma habilidade.</h1>
                            <p>Treinamento de alta performance para quem decide, negocia e lidera.</p>
                            <div>
                                <button type="button" className="btn" onClick={() => openModal()}>Falar com um consultor</button>
                                <a className="lk" href="#programas">Conhecer os programas</a>
                            </div>
                        </div>
                        <p className="h2" id="hB"><span>Idioma não se aprende.</span><span>Se treina.</span></p>
                    </div>
                </section>

                <section className="sec" id="metodo">
                    <div className="wrap">
                        <p className="say" id="say">Conhecer regras nunca fez ninguém nadar, tocar piano ou falar inglês. Fluência é ouvir, decidir e responder ao mesmo tempo. Chamamos isso de automação cognitiva. E ela só vem com treino.</p>
                        <div className="bento">
                            <div className="a rv">
                                <h3>Quem traduz, atrasa. Quem treina, responde.</h3>
                                <p>Traduzir mentalmente cria um desvio entre ouvir e falar. O treino elimina o desvio.</p>
                                <svg className="ln" viewBox="0 0 600 190" role="img" aria-label="O caminho de quem traduz dá voltas. O de quem treina é direto.">
                                    <path pathLength="1" stroke="#a7adbf" d="M4 66C70 66 100 14 160 14S226 108 176 108 148 22 230 22 300 112 246 112 232 18 330 18 410 104 356 104 350 30 440 30 520 66 596 66" />
                                    <path pathLength="1" stroke="#00205b" style={{ transitionDelay: '.9s' }} d="M4 148H596" />
                                    <text x="4" y="98">Traduzindo</text>
                                    <text x="4" y="176" style={{ fill: '#0a1130' }}>Treinado</text>
                                </svg>
                            </div>
                            <div className="b n rv">
                                <h3>Carga de treino</h3>
                                <p>Na Imersão e na Maestria, a mesma intensidade em formatos diferentes.</p>
                                <div className="num">120<small>horas</small></div>
                            </div>
                            <div className="b rv">
                                <h3>O que você automatiza</h3>
                                <ul className="tri">
                                    <li><b>Ouvir</b><span>Audição e resposta coordenadas</span></li>
                                    <li><b>Decidir</b><span>Estruturas escolhidas na hora</span></li>
                                    <li><b>Responder</b><span>Sem reflexão nem tradução</span></li>
                                </ul>
                            </div>
                            <div className="a rv">
                                <h3>Método com base científica</h3>
                                <p style={{ marginTop: 'auto' }}>O linguista Stephen Krashen separa aprendizagem de aquisição: decorar regras de forma consciente não gera fluência. Habilidades moram na memória procedural, a mesma de andar de bicicleta. Você não lembra como se faz, você executa. É essa execução que a Lexis treina.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="niv dk" id="niveis" data-dark="">
                    <div className="stk">
                        <canvas className="obj" id="cB" width="960" height="960" aria-hidden="true"></canvas>
                        <svg id="cal" aria-hidden="true"><line /><circle r="3.500" /></svg>
                        <div className="t0" id="t0">
                            <h2>Quatro níveis.<br />Um só domínio.</h2>
                            <p className="lead">Cada peça do brasão representa uma etapa do seu inglês.</p>
                        </div>
                        <div className="st"><h3>Start</h3><b>O escudo: fonética</b><p>A base de tudo. Correção dos vícios de pronúncia, ritmo e entonação. É onde a confiança começa.</p></div>
                        <div className="st"><h3>Run</h3><b>Os louros: estruturas</b><p>O mérito do treino. Tempos verbais aplicados à fala, do mais simples ao mais complexo, sem decoreba.</p></div>
                        <div className="st"><h3>Fly</h3><b>O livro: vocabulário</b><p>As 600 a 700 palavras que compõem 80% do uso cotidiano, no mundo corporativo e fora dele.</p></div>
                        <div className="st"><h3>Liberty</h3><b>O leão: conversação</b><p>A presença. Fala autônoma e compreensão auditiva acima de 70% em situações reais.</p></div>
                        <div className="dots" id="dots" aria-hidden="true"><span>Start</span><span>Run</span><span>Fly</span><span>Liberty</span></div>
                    </div>
                </section>

                <section className="prg sec" id="programas">
                    <div className="wrap">
                        <div className="hd rv"><h2>Escolha a intensidade.</h2><p className="lead">O método é o mesmo nos três programas. O que muda é quanto do seu dia você dedica ao treino.</p></div>
                        <div className="cmp">
                            <article className="pc rv" id="p0">
                                <h3>Imersão</h3><p>Presencial, em São Carlos</p>
                                <div className="q">10h<small>por dia, durante 2 semanas</small></div>
                                <div className="hr" aria-hidden="true"><i style={{ left: '11.76470588235294%', width: 'calc(64.70588235294117% - 2px)' }}></i></div>
                                <div className="hx" aria-hidden="true"><span>6h</span><span>Seu dia</span><span>23h</span></div>
                                <dl>
                                    <div><dt>Horário</dt><dd>Segunda a sábado, das 8h às 19h</dd></div>
                                    <div><dt>Foco</dt><dd>Reuniões, entrevistas e reposicionamento de carreira</dd></div>
                                    <div><dt>Turmas</dt><dd>Reduzidas, com suporte individualizado</dd></div>
                                    <div><dt>Pagamento</dt><dd>Até 12x no cartão ou condição especial à vista</dd></div>
                                    <div><dt>Garantia</dt><dd>Vitalícia</dd></div>
                                </dl>
                                <button type="button" className="btn" onClick={() => openModal('Imersão Presencial')}>Consultar próximas turmas</button>
                            </article>
                            <article className="pc rv" id="p1">
                                <h3>Maestria</h3><p>Online, 100% ao vivo</p>
                                <div className="q">3h<small>por noite, durante 8 semanas</small></div>
                                <div className="hr" aria-hidden="true"><i style={{ left: '76.47058823529412%', width: 'calc(17.647058823529413% - 2px)' }}></i></div>
                                <div className="hx" aria-hidden="true"><span>6h</span><span>Seu dia</span><span>23h</span></div>
                                <dl>
                                    <div><dt>Horário</dt><dd>Segunda a sexta, das 19h às 22h</dd></div>
                                    <div><dt>Foco</dt><dd>Básico a intermediário, não indicado para avançados</dd></div>
                                    <div><dt>Turmas</dt><dd>Ao vivo, com todas as aulas gravadas</dd></div>
                                    <div><dt>Ferramentas</dt><dd>As cinco plataformas incluídas</dd></div>
                                    <div><dt>Garantia</dt><dd>Vitalícia</dd></div>
                                </dl>
                                <button type="button" className="btn" onClick={() => openModal('Maestria Online')}>Solicitar cronograma</button>
                            </article>
                            <article className="pc rv" id="p2">
                                <h3>The Way</h3><p>Em ciclos, com início imediato</p>
                                <div className="q">1h<small>por aula, de 10 a 12 meses</small></div>
                                <div className="hr" aria-hidden="true">
                                    <i style={{ left: '5.88235294117647%', width: 'calc(5.88235294117647% - 2px)' }}></i>
                                    <i style={{ left: '35.294117647058826%', width: 'calc(5.88235294117647% - 2px)' }}></i>
                                    <i style={{ left: '70.58823529411765%', width: 'calc(5.88235294117647% - 2px)' }}></i>
                                    <i style={{ left: '82.35294117647058%', width: 'calc(5.88235294117647% - 2px)' }}></i>
                                    <i style={{ left: '88.23529411764706%', width: 'calc(5.88235294117647% - 2px)' }}></i>
                                </div>
                                <div className="hx" aria-hidden="true"><span>6h</span><span>Seu dia</span><span>23h</span></div>
                                <dl>
                                    <div><dt>Horário</dt><dd>Segunda a quinta, às 7h, 12h, 18h, 20h ou 21h</dd></div>
                                    <div><dt>Foco</dt><dd>Agendas imprevisíveis, com horários alternáveis</dd></div>
                                    <div><dt>Turmas</dt><dd>Conteúdo em ciclos: perdeu uma aula, assiste no próximo</dd></div>
                                    <div><dt>Avanço</dt><dd>Por carga horária cumprida em cada nível</dd></div>
                                    <div><dt>Garantia</dt><dd>Reembolso integral após as 5 primeiras aulas</dd></div>
                                </dl>
                                <button type="button" className="btn" onClick={() => openModal('The Way Cíclico')}>Começar no The Way</button>
                            </article>
                        </div>
                    </div>
                </section>

                <section className="ref sec" id="reflexo">
                    <div className="wrap">
                        <div className="box dk rv">
                            <div>
                                <h2>Você responde ou traduz?</h2>
                                <p className="lead">Cinco falas reais de reunião. Escolha a resposta natural, sem parar para traduzir. Leva menos de um minuto.</p>
                            </div>
                            <div id="tst" aria-live="polite"></div>
                        </div>
                    </div>
                </section>

                <section className="kit sec" id="ferramentas">
                    <div className="wrap">
                        <div className="rv">
                            <h2>O treino acompanha a sua agenda.</h2>
                            <p className="lead">Entre uma reunião e outra, no celular. As ferramentas já estão incluídas.</p>
                            <ul>
                                <li><b>Gab English IA</b><span>Conversação por WhatsApp, 24 horas.</span></li>
                                <li><b>Memrise</b><span>Vocabulário por repetição espaçada.</span></li>
                                <li><b>ChatClass</b><span>Simulações diárias de conversas reais.</span></li>
                                <li><b>Plataforma Teaches</b><span>Conteúdos e gestão do seu treino.</span></li>
                                <li><b>Aulas gravadas</b><span>Para revisar ou repor quando precisar.</span></li>
                            </ul>
                        </div>
                        <figure>
                            <div className="ch see en" lang="en">
                                <p style={{ '--i': 0 }}>You have a board meeting tomorrow. Want to rehearse?</p>
                                <p className="me" style={{ '--i': 1 }}>Yes. Our sales growed 12% this quarter.</p>
                                <p style={{ '--i': 2 }}>Almost. "Our sales grew 12% this quarter." Once more?</p>
                                <p className="me" style={{ '--i': 3 }}>Our sales grew 12% this quarter.</p>
                                <p style={{ '--i': 4 }}>Sharp. Now tell me what drove that growth.</p>
                            </div>
                            <figcaption>Exemplo ilustrativo de um treino com IA.</figcaption>
                        </figure>
                    </div>
                </section>

                <section className="gar dk" id="garantia" data-dark="">
                    <img id="gim" src="/img/leao.webp" width="1920" height="1080" alt="Detalhe do leão em ouro no escudo da Lexis" loading="lazy" />
                    <div className="wrap">
                        <div className="rv">
                            <h2>Garantia vitalícia.</h2>
                            <p className="lead">Matriculou-se uma vez na Imersão ou na Maestria, pode refazer o programa quando quiser, sem custo adicional. No The Way, o reembolso é integral se você não se adaptar após as 5 primeiras aulas ao vivo.</p>
                            <a className="lk" data-msg="Oi! Quero entender como funciona a garantia vitalícia da Lexis.">Entender a garantia</a>
                        </div>
                    </div>
                </section>

                <section className="dep sec" id="depoimentos">
                    <div className="wrap dh rv">
                        <h2>Quem treina não volta atrás.</h2>
                        <div>
                            <button className="ar" id="pv" aria-label="Depoimento anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
                            <button className="ar" id="nx" aria-label="Próximo depoimento"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
                        </div>
                    </div>
                    <div className="car" id="car" tabIndex="0" aria-label="Depoimentos de alunos">
                        <blockquote><p>Tentei 4 escolas tradicionais e nunca saí do "The book is on the table". Com 2 semanas de Imersão Lexis, destravei reuniões com a matriz na Alemanha que antes eram um pesadelo.</p><footer><b>Ricardo M.</b>Diretor comercial</footer></blockquote>
                        <blockquote><p>O método cíclico The Way foi o único que se adaptou à minha agenda louca. Poder alternar os horários sem perder conteúdo salvou minha fluência.</p><footer><b>Ana Clara F.</b>Arquiteta</footer></blockquote>
                        <blockquote><p>O foco em automação cognitiva no Maestria Online é bizarro. Eu parei de traduzir mentalmente e as frases começaram a sair naturais em menos de 2 meses.</p><footer><b>Gustavo S.</b>Desenvolvedor sênior</footer></blockquote>
                        <blockquote><p>A Garantia Vitalícia me deu segurança, mas nem precisei. O suporte do Gab AI no WhatsApp é incrível para manter o treino diário.</p><footer><b>Juliana T.</b>Marketing digital</footer></blockquote>
                        <blockquote><p>A imersão presencial foi um divisor de águas. 10 horas por dia focado no esporte cognitivo me deu uma confiança que eu não teria em 2 anos de cursinho.</p><footer><b>Felipe R.</b>Engenheiro de produção</footer></blockquote>
                        <blockquote><p>A Lexis não ensina inglês, ela treina você para usar o inglês. A abordagem de Aula Invertida otimiza cada minuto com o professor. Recomendo demais!</p><footer><b>Patrícia L.</b>Advogada internacional</footer></blockquote>
                    </div>
                </section>

                <section className="faq sec" id="duvidas">
                    <div className="wrap nar">
                        <div className="hd rv" style={{ marginBottom: '34px' }}><h2>Perguntas frequentes.</h2></div>
                        <div className="cats" id="cats" role="group" aria-label="Assunto">
                            <button type="button" aria-pressed="true">Método</button>
                            <button type="button" aria-pressed="false">Nível</button>
                            <button type="button" aria-pressed="false">Tempo</button>
                            <button type="button" aria-pressed="false">Valores</button>
                            <button type="button" aria-pressed="false">Logística</button>
                        </div>
                        <div id="fq">
                            <details name="faq" data-c="Método"><summary>Realmente dá para ficar fluente em tão pouco tempo?</summary><p>Tratamos o inglês como habilidade motora, não como estudo acadêmico. Com foco na automação cognitiva, que é falar sem pensar em traduzir, o tempo de resposta diminui e a fluência acelera.</p></details>
                            <details name="faq" data-c="Método"><summary>Qual é a diferença entre a Imersão e a Maestria?</summary><p>A Imersão é um choque cognitivo presencial de duas semanas em São Carlos, com 10 horas de prática por dia. A Maestria leva o mesmo método para 8 semanas online, ao vivo, à noite.</p></details>
                            <details name="faq" data-c="Método"><summary>Como funciona o suporte para tirar dúvidas?</summary><p>Você tem mentoria individual semanal e suporte pela plataforma e pelo WhatsApp. Um especialista acompanha sua evolução fonética e estrutural.</p></details>
                            <details name="faq" data-c="Método"><summary>Não aprendo sob pressão.</summary><p>O ambiente é motivador e seguro. Não pressionamos com medo, engajamos com desafios que fazem você querer falar.</p></details>
                            <details name="faq" data-c="Método"><summary>Já estudei anos e não falo.</summary><p>Você provavelmente estudou sobre inglês. Aqui você treina o inglês como habilidade, usando o idioma em situações reais desde o primeiro minuto.</p></details>
                            <details name="faq" data-c="Nível" hidden><summary>O método serve para quem é totalmente iniciante?</summary><p>Sim. O nível Start começa pela fonética e pelas estruturas básicas para construir uma base sólida desde o primeiro dia, sem os vícios de quem tenta aprender sozinho.</p></details>
                            <details name="faq" data-c="Nível" hidden><summary>Preciso de um nível mínimo de inglês?</summary><p>Não. Temos programas do zero absoluto ao nível executivo. Fazemos uma avaliação de perfil para indicar o treino certo para você.</p></details>
                            <details name="faq" data-c="Nível" hidden><summary>Sou muito tímido para falar em grupo.</summary><p>A Lexis é o lugar mais seguro para errar. As atividades quebram o gelo naturalmente e aumentam sua confiança.</p></details>
                            <details name="faq" data-c="Nível" hidden><summary>E se eu não conseguir acompanhar?</summary><p>As turmas são reduzidas e o suporte é individualizado, para que cada aluno avance a cada dia, independentemente do ritmo.</p></details>
                            <details name="faq" data-c="Nível" hidden><summary>Só quero conversação.</summary><p>O foco é conversação. Para falar bem você precisa de base fonética e estrutural, que ensinamos de forma aplicada e sem decoreba.</p></details>
                            <details name="faq" data-c="Tempo" hidden><summary>Não tenho 2 semanas livres.</summary><p>Muitos alunos usam férias ou licença para fazer a Imersão. Se não for possível agora, a Maestria acontece à noite e o The Way tem 5 horários por dia.</p></details>
                            <details name="faq" data-c="Tempo" hidden><summary>Vou aguentar 10 horas por dia?</summary><p>As aulas são dinâmicas e gamificadas. Você não passa o dia sentado: o tempo voa entre práticas, grupos e atividades reais.</p></details>
                            <details name="faq" data-c="Tempo" hidden><summary>Sábado também tem aula?</summary><p>Na Imersão, sim. É o momento de fechar os módulos e consolidar o que foi treinado na semana.</p></details>
                            <details name="faq" data-c="Valores" hidden><summary>Não tenho como pagar o valor total agora.</summary><p>Parcelamos em até 12x no cartão e temos condições especiais para pagamento à vista. Fale com um consultor para encontrar a melhor forma.</p></details>
                            <details name="faq" data-c="Valores" hidden><summary>Cursos online não são mais baratos?</summary><p>Cursos online oferecem conveniência, e por isso temos opções ao vivo. A Imersão entrega outra coisa: 10 horas diárias de prática e interação humana constante.</p></details>
                            <details name="faq" data-c="Logística" hidden><summary>Não moro em São Carlos.</summary><p>Recebemos alunos de todo o Brasil e indicamos opções de hospedagem próximas à escola para facilitar sua rotina.</p></details>
                            <details name="faq" data-c="Logística" hidden><summary>Preciso levar algum material?</summary><p>Não. Todo o material é digital e você acessa pelo celular ou tablet. O foco é na sua fala.</p></details>
                        </div>
                    </div>
                </section>

                <section className="fim sec" id="contato">
                    <div className="wrap nar">
                        <h2 className="rv">Vamos conversar.</h2>
                        <p className="lead">Complete a frase. Ela abre pronta no seu WhatsApp e um consultor indica o programa certo.</p>
                        <form id="mad">
                            <p className="mad">
                                Olá, eu sou <input id="m-nome" aria-label="Seu nome" placeholder="seu nome" autoComplete="given-name" maxLength="30" />. Meu inglês hoje{' '}
                                <select id="m-nivel" aria-label="Seu nível de inglês" defaultValue="trava na conversa">
                                    <option>é zero absoluto</option><option>é básico</option><option>trava na conversa</option><option>é intermediário</option><option>é avançado</option>
                                </select>{' '}
                                e quero treinar{' '}
                                <select id="m-prog" aria-label="Programa">
                                    <option>no programa ideal</option><option>na Imersão</option><option>na Maestria</option><option>no The Way</option>
                                </select>{' '}
                                para{' '}
                                <select id="m-obj" aria-label="Objetivo">
                                    <option>conduzir reuniões</option><option>crescer na carreira</option><option>negociar em inglês</option><option>passar em entrevistas</option><option>viajar com segurança</option>
                                </select>.
                            </p>
                            <div className="row">
                                <a className="btn" id="m-ir" target="_blank" rel="noopener">Enviar no WhatsApp</a>
                                <p>(19) 98819-7383<br />contato@lexis.academy</p>
                            </div>
                        </form>
                    </div>
                </section>
            </main>

            <footer className="ft dk" data-dark="">
                <div className="wrap">
                    <img className="ob" src="/img/brasao.webp" width="900" height="900" alt="Brasão da Lexis English Academy" loading="lazy" />
                    <svg className="w" role="img" aria-label="Lexis English Academy"><use href="#word" /></svg>
                    <p className="s en" lang="en">English as a skill.</p>
                    <div className="fc">
                        <div>
                            <h3>São Carlos</h3>
                            <address>Rua Visconde de Inhaúma, 1295<br />São Carlos, SP<br /><a href="mailto:contato@lexis.academy">contato@lexis.academy</a></address>
                        </div>
                        <div>
                            <h3>Programas</h3>
                            <ul>
                                <li><a href="#p0">Imersão presencial</a></li>
                                <li><a href="#p1">Maestria online</a></li>
                                <li><a href="#p2">The Way</a></li>
                                <li><a href="https://lexis.academy/blog">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3>Redes</h3>
                            <ul>
                                <li><a href="https://instagram.com/lexis.ea">Instagram</a></li>
                                <li><a href="https://linkedin.com/in/lexisenglish/">LinkedIn</a></li>
                                <li><a href="https://youtube.com/lexisvirtual">YouTube</a></li>
                                <li><a href="https://facebook.com/LexisEA/">Facebook</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="cr"><span>© 2026 Lexis Academy. Todos os direitos reservados.</span></div>
                </div>
            </footer>

            <div className="mob" id="mob"><button type="button" className="btn" onClick={() => openModal()}>Falar com um consultor</button></div>
        </div>
    );
};

export default Home;
