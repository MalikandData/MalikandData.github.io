(() => {
  /* ---------- language ---------- */
  const DA = {
    skip: 'Spring til mit arbejde',
    role: 'Data Engineer',
    who_line: 'Jeg er data engineer i København. Jeg er netop blevet færdig med en kandidat i Business Administration and Digital Business på Copenhagen Business School, og jeg bygger datapipelines på deltid hos GoCollective. Nu søger jeg et fuldtidsjob inden for data engineering.',
    who_para: 'Jeg arbejder med AWS, Python, PySpark og SQL, og før det med Snowflake og Power BI hos DEAS. Mit speciale handler om, hvordan generativ AI bliver taget i brug i data engineering. Jeg er også medejer af Weft og Dovo.',
    cue: 'Projekter',
    n_power: 'Dansk el-lakehouse', n_aws: 'Vejrpipeline på AWS', n_layers: 'Pipeline til vejrdata',
    n_career: 'Erfaring', n_other: 'Speciale og andet arbejde', n_skills: 'Kompetencer', n_hello: 'Kontakt',
    h_hello: 'Kontakt', c_mail: 'Mail', c_prof: 'Profiler', site: 'Hjemmeside',
    own: 'Eget projekt', coowner: 'Medejer',
    power_what: 'Er strømmen billigere, når det blæser? Åbne data fra Energinet går gennem Delta-tabeller i bronze, sølv og guld med PySpark, som et job i Databricks, med kvalitetsregler, karantæne for ufuldstændige filer og automatiske tests.',
    power_did: 'Rækkerne, grafen og køretiderne er projektets eget output fra Databricks Free Edition den 24. december 2026.',
    p1d: 'Et script henter priser, vind og forbrug. Det tæller målingerne og henter igen, hvis nogle mangler.',
    p2n: 'Bronze: som modtaget', p2d: 'Hvert svar gemmes uændret i en Delta-tabel, og hver fil indlæses kun én gang.',
    p3n: 'Sølv: kontrollerede rækker', p3d: 'PySpark pakker ud, kontrollerer og opdaterer med MERGE, fordi Energinet retter gamle tal i flere måneder.',
    p3c: 'Vestdanmark, natten til 25. oktober 2026: uret blev stillet tilbage, så kl. 02:00 kom to gange. Det sker aldrig i UTC.',
    p4n: 'Guld: svaret', p4d: 'Strømmen er billigere, når det blæser. Gennemsnitspris i Vestdanmark, kr. pr. MWh.', p4u: 'under 25%',
    p4c: 'Vindkraft som andel af forbruget. September og oktober 2026, 1.465 timer.',
    p5n: 'Et job i Databricks', p5d: 'Fire opgaver efter hinanden. Den sidste melder fejl, hvis en fil stadig mangler.',
    aws_what: 'En ETL-pipeline på AWS fra ende til anden. Vejrdata time for time fra Open-Meteo API lander råt i Amazon S3, bliver transformeret med AWS Glue og PySpark, skrevet som Parquet og forespurgt med SQL i Amazon Athena.',
    aws_did: 'Scroll for at følge data fra API til forespørgsel. Hvert felt viser, hvordan de ser ud på det trin.',
    step: 'Trin', of: 'af',
    a1d: 'Et Python-script spørger efter temperaturen i København, time for time.',
    a2n: 'Amazon S3, rå', a2d: 'Svaret gemmes urørt som JSON, så det altid kan behandles igen.',
    a3n: 'AWS Glue og PySpark', a3d: 'To parallelle lister bliver til én række pr. time, og byen kommer på.',
    a4n: 'Amazon S3, behandlet', a4d: 'Rækkerne skrives som Parquet og registreres i Glue Data Catalog.',
    a5d: 'De behandlede data forespørges med almindelig SQL.',
    a5c: 'Hele transformationen er ét Glue-job på 62 linjer, src/weather_etl.py i repositoriet.',
    b1d: 'Et Python-script henter temperaturen i København, time for time.',
    b2n: 'Bronze: rå JSON', b2d: 'Hver kørsel gemmer svaret som sin egen fil. Intet bliver ændret.',
    b3n: 'Sølv: rensede rækker', b3d: 'Den nyeste fil bliver kontrolleret og lavet om til én række pr. time.',
    b3c: '5 af 168 rækker i data/silver/clean_2026-08-29.csv',
    b4n: 'Guld: klar til analyse', b4d: 'De samme 168 målinger gemt som Parquet. Det viser de: temperatur time for time i København, °C.',
    b5d: 'Guldfilen indlæses i en database, klar til SQL.',
    b6n: 'Én kommando kører det hele', b6d: 'Hvert trin bliver logget, og et trin, der fejler, stopper kørslen.',
    layers_what: 'En pipeline i Python, der henter vejrdata time for time fra et REST API og fører dem gennem bronze-, sølv- og guldlag til Parquet og SQLite, med logging, fejlhåndtering og én kommando, der kører alle trin.',
    layers_did: 'Filnavnene, rækkerne og grafen er pipelinens eget output: 168 timemålinger fra 29. august til 4. september 2026.',
    weft_what: 'Én plan for arbejde, studie og træning, som lægger sig om, når noget flytter sig.',
    weft_did: 'Jeg ejer Weft sammen med Jawad Mehmood Khan Qayyum, som er lead engineer. Platformen kører på Azure, og produktets funktioner bliver gjort færdige inden lancering.',
    dovo_what: 'En open source kodeeditor, en fork af VS Code bygget op omkring coding agents i terminalen, som Claude Code CLI.',
    dovo_did: 'Jeg ejer Dovo sammen med Jawad Mehmood Khan Qayyum, som har skabt den. Den udgives til macOS og Windows.',
    h_career: 'Erfaring og uddannelse',
    j_go: 'Studentermedhjælper, Data Engineer', j_deas: 'Studentermedhjælper, Data og Indsigter', j_man: 'Studentermedhjælper, Data Analytics',
    w_go: 'februar 2026 til nu', w_deas: 'november 2024 til marts 2026', w_man: 'februar til december 2022',
    e_msc: 'Kandidat i Business Administration and Digital Business', w_msc: '2025 til 2026, færdig december 2026',
    e_bsc: 'Bachelor i Business Administration and Digital Management', w_bsc: '2021 til 2024',
    e_hhx: 'HHX, handelsgymnasium', w_hhx: '2015 til 2018', e_hhxn: 'Snit 9,7',
    o_thn: 'Generativ AI i data engineering: ibrugtagning og integration',
    o_th: 'Speciale. Et kvalitativt casestudie af tre organisationer, bygget på fire interviews og ét skriftligt svar. Det viser, at generativ AI omformer arbejdet i data engineering frem for at erstatte det, og flytter det mod orkestrering, validering og arkitektur.',
    o_mign: 'Datapipelines flyttet til et nyt AWS-miljø',
    o_mig: 'Hos GoCollective. Togrelaterede pipelines blev flyttet fra én AWS-konto til en anden, mens behandling og levering kørte videre. ETL-arbejdet bruges af flere teams længere nede i kæden, og én proces tager nu 25 % kortere tid.',
    o_dmn: 'Én datamodel på tværs af fire kilder',
    o_dm: 'Hos DEAS. En datamodel i Snowflake, skrevet i SQL, som Power BI-rapporter om indtægter og udgifter på boliger bygger på.',
    o_fsn: 'Full stack-applikation', o_fs: 'Studieprojekt på Copenhagen Business School, bygget med C#, Angular og PostgreSQL.',
    s_lang: 'Sprog', s_cloud: 'Cloud og dataplatforme',
    s_dev: 'ETL, datapipelines, datamodellering, Delta Lake, Parquet, bronze-, sølv- og guldlag',
    s_biv: 'Rapporter og dashboards i Power BI, forretningsbehov omsat til rapportering',
    s_aiv: 'Generativ AI i dataarbejdsgange, AI-applikationer og automatisering',
    s_sw: 'Software', s_swv: 'Git og GitHub, CI/CD, full stack-udvikling med C# og Angular',
    s_spo: 'Sprog jeg taler', s_spov: 'Dansk, engelsk, arabisk og tyrkisk'
  };
  const EN = {};
  const texts = [...document.querySelectorAll('[data-i18n]')];
  texts.forEach(el => { EN[el.dataset.i18n] = EN[el.dataset.i18n] ?? el.innerHTML; });
  const buttons = [...document.querySelectorAll('[data-lang]')];
  const root = document.documentElement;
  const moving = root.classList.contains('motion');

  /* each language switch has a block that slides to the chosen language */
  const switches = [...document.querySelectorAll('.lang')].map(group => {
    const thumb = document.createElement('span');
    thumb.className = 'thumb';
    group.prepend(thumb);
    return { thumb, group };
  });
  function placeThumb() {
    switches.forEach(({ thumb, group }) => {
      const on = group.querySelector('[aria-pressed=true]');
      thumb.style.width = on.offsetWidth + 'px';
      thumb.style.transform = `translateX(${on.offsetLeft}px)`;
    });
  }

  /* cut a name into letters, keeping words whole so a heading still wraps between words */
  function cutLetters(el) {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    let i = 0;
    text.split(/\s+/).forEach(word => {
      const wd = document.createElement('span');
      wd.className = 'wd';
      wd.setAttribute('aria-hidden', 'true');
      [...word].forEach(c => {
        const ch = document.createElement('span');
        ch.className = 'ch';
        ch.style.setProperty('--i', i++);
        ch.textContent = c;
        wd.append(ch);
      });
      el.append(wd, ' ');
    });
    el.style.setProperty('--n', i);
  }
  if (moving) document.querySelectorAll('.head h2').forEach(cutLetters);

  /* cut a line into words so they can arrive one after another; plain text until this runs */
  function cut(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((word, i) => {
      const w = document.createElement('span');
      w.className = 'w';
      w.style.setProperty('--i', i);
      w.textContent = word;
      el.append(w, ' ');
    });
    el.style.setProperty('--n', words.length);
  }
  function afterText() {
    if (moving) {
      document.querySelectorAll('.note, .line').forEach(n => cut(n));
    }
    placeThumb();
  }

  function setLang(l) {
    document.documentElement.lang = l;
    texts.forEach(el => { el.innerHTML = (l === 'da' ? DA : EN)[el.dataset.i18n] ?? EN[el.dataset.i18n]; });
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    afterText();
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
    buttons.forEach(x => x.setAttribute('aria-pressed', x.dataset.lang === b.dataset.lang));
    placeThumb();
    if (!moving) { setLang(b.dataset.lang); kick(); return; }
    document.body.classList.add('swap'); /* the text dips out and back rather than jumping */
    setTimeout(() => {
      setLang(b.dataset.lang);
      document.body.classList.remove('swap');
      measure();
      kick();
    }, 150);
  }));

  let stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  if (stored === 'da') setLang('da');
  else if (stored !== 'en') {
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    const langs = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();
    if (langs.includes('da') || tz === 'Europe/Copenhagen') setLang('da');
  }
  afterText();

  /* ---------- scroll: everything below follows the scroll position, and stops when the reader stops ---------- */
  const pinned = matchMedia('(min-width:941px) and (min-height:621px)');
  const clamp = v => Math.min(1, Math.max(0, v));
  const scrubs = [...document.querySelectorAll('.scrub')].map(s => ({
    s, x: s.dataset.kind === 'x', frame: s.querySelector('.frame'), el: s.querySelector('.strip') || s.querySelector('.frame > *'), /* an image, or a sheet of real output and code */
    stage: s.querySelector('.stage'), next: s.nextElementSibling,
    title: s.querySelector('.head > div'), note: s.querySelector('.note'), cap: s.querySelector('.cap'),
    shots: [...s.querySelectorAll('.strip img')], shotLinks: [...s.querySelectorAll('[data-shot]')],
    cur: 0, near: 0, back: 0
  }));
  const bars = [...document.querySelectorAll('.bar')].map(b => ({ b, cur: 0 }));
  const links = [...document.querySelectorAll('nav a')];
  const secs = links.map(a => document.getElementById(a.dataset.s));
  const nav = document.querySelector('nav');
  const fillBar = document.getElementById('fill');
  const dot = document.getElementById('dot');
  const panel = document.getElementById('panel');
  const side = document.querySelector('aside');
  const copy = document.querySelector('.copy');
  const cue = document.querySelector('.cue');
  const faceEl = document.querySelector('.face');
  /* what flies from the first screen to its place in the sidebar, and how far each drifts with the pointer */
  const slots = [['.face', '.slot-face', -14], ['h1', '.slot-name', 8], ['.role', '.slot-role', 5]].map(([from, to, par]) => ({
    el: document.querySelector(from), slot: document.querySelector(to), par, dx: 0, dy: 0, k: 1
  }));
  links.forEach((l, i) => l.style.setProperty('--k', i));
  let hero = 0, mx = 0, my = 0, aimX = 0, aimY = 0;
  const who = document.getElementById('who');
  const linesEl = document.getElementById('lines');
  const pen = linesEl.getContext ? linesEl.getContext('2d') : null;
  const LINE_GAP = 30;
  const LINE_STEPS = 140;
  let roundness = 0, linesOn = false, linesLast = 0, mouseX = -9999, mouseY = -9999;
  let fill = 0;
  let running = false;

  function measure() {
    if (!root.classList.contains('morph')) return;
    slots.forEach(o => {
      o.el.style.transform = '';
      const a = o.el.getBoundingClientRect();
      const b = o.slot.getBoundingClientRect();
      o.dx = b.left - a.left;
      o.dy = b.top - a.top;
      o.k = b.width / a.width;
    });
  }

  function draw() {
    const vh = innerHeight;
    let busy = false;
    const ease = (c, t) => {
      const n = c + (t - c) * (moving ? .16 : 1);
      if (Math.abs(t - n) > .0005) { busy = true; return n; }
      return t;
    };
    if (root.classList.contains('morph')) {
      /* the first screen folds into the sidebar over the first screenful of scrolling */
      hero = ease(hero, clamp(scrollY / (vh * .92)));
      mx = ease(mx, aimX);
      my = ease(my, aimY);
      const smooth = v => v * v * (3 - 2 * v);
      const e = smooth(hero);
      const ef = smooth(clamp(hero / .62)); /* the portrait leaves first, so the name never runs into it */
      const en = smooth(clamp((hero - .12) / .88));
      const full = panel.offsetWidth;
      panel.style.transform = `scaleX(${((side.offsetWidth + (full - side.offsetWidth) * (1 - e)) / full).toFixed(5)})`;
      slots.forEach(o => {
        const t = o.el === faceEl ? ef : en;
        const x = o.dx * t + mx * o.par * (1 - t);
        const y = o.dy * t + my * o.par * (1 - t);
        o.el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${(1 + (o.k - 1) * t).toFixed(4)})`;
      });
      faceEl.style.boxShadow = `0 0 0 ${(1.5 / (1 + (slots[0].k - 1) * ef)).toFixed(2)}px var(--line)`; /* the ring stays the same thickness as the photo shrinks */
      copy.style.opacity = (1 - clamp(hero / .36)).toFixed(3);
      copy.style.transform = `translate(${(mx * 3).toFixed(2)}px,${(my * 3 - hero * 90).toFixed(2)}px)`;
      copy.style.visibility = hero < .37 ? '' : 'hidden';
      cue.style.opacity = (1 - clamp(hero / .14)).toFixed(3);
      cue.style.visibility = hero < .15 ? '' : 'hidden';
      side.style.setProperty('--sp', hero.toFixed(3));
      side.style.visibility = hero > .45 ? '' : 'hidden';
      /* the lines follow the portrait, stay inside the folding panel, and quieten down once they reach the sidebar */
      roundness = 1; /* the portrait is round from the start, so the lines are too */
      const open = side.offsetWidth + (full - side.offsetWidth) * (1 - e);
      linesEl.style.clipPath = `inset(0 ${(full - open).toFixed(1)}px 0 0)`;
      linesEl.style.opacity = (1 - .5 * clamp((hero - .5) / .5)).toFixed(3);
    }
    wakeLines();
    if (moving) {
      scrubs.forEach(o => {
        const r = o.s.getBoundingClientRect();
        const pin = pinned.matches;
        const line = Math.min(vh * .55, r.top + scrollY); /* a screen near the top of the page starts at its own start */
        /* the last screenful of a pinned project belongs to the next card sliding over it */
        o.cur = ease(o.cur, pin ? clamp(-r.top / (r.height - vh * 2)) : clamp((line - r.top) / (line - vh * .25 + r.height)));
        const d = o.x ? o.el.scrollWidth - o.frame.clientWidth : o.el.offsetHeight - o.frame.clientHeight;
        const y = -o.cur * Math.max(0, d);
        o.el.style.transform = o.x ? `translateX(${y}px)` : `translateY(${y}px)`;
        o.frame.style.setProperty('--cur', o.cur.toFixed(4));
        /* as a section arrives: its screen grows into place, the title and caption settle at their own pace, the line inks in */
        o.near = ease(o.near, clamp(1 - r.top / vh));
        o.note.style.setProperty('--p', clamp((o.near - .25) / .65).toFixed(3));
        o.title.style.setProperty('--tp', clamp((o.near - .08) / .62).toFixed(3));
        o.back = pin ? ease(o.back, clamp(1 - o.next.getBoundingClientRect().top / vh)) : 0;
        o.stage.style.transform = pin ? `scale(${(1 - .07 * o.back).toFixed(4)})` : '';
        o.stage.style.opacity = pin ? (1 - .55 * o.back).toFixed(3) : '';
        o.frame.style.transform = pin ? `translateY(${((1 - o.near) * 70).toFixed(1)}px) scale(${(.88 + .12 * o.near).toFixed(4)})` : '';
        o.title.style.transform = pin ? `translateY(${((1 - o.near) * 60).toFixed(1)}px)` : '';
        o.cap.style.transform = pin ? `translateY(${((1 - o.near) * 90).toFixed(1)}px)` : '';
        if (o.shots.length) { /* the link for the shop on screen is the one marked */
          const mid = o.frame.clientWidth / 2 - y;
          let n = 0;
          o.shots.forEach((im, i) => { if (im.offsetLeft <= mid) n = i; });
          o.shotLinks.forEach((a, i) => a.classList.toggle('on', i === n));
        }
      });
      bars.forEach(o => {
        const r = o.b.getBoundingClientRect();
        o.cur = ease(o.cur, clamp((vh * .96 - r.top) / (vh * .3)));
        o.b.style.transform = `scaleX(${o.cur})`;
      });
    }
    let active = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .45) active = i; });
    if (scrollY + vh >= root.scrollHeight - 2) active = links.length - 1; /* the last section is short and never reaches that line */
    links.forEach((l, i) => l.classList.toggle('on', i === active));
    const navH = nav.offsetHeight;
    if (navH) { /* the rail travels from one name to the next as that section is read */
      const at = i => links[i].offsetTop + links[i].offsetHeight / 2;
      const r = secs[active].getBoundingClientRect();
      const next = active < links.length - 1 ? at(active + 1) : at(active);
      const span = secs[active + 1] ? secs[active + 1].getBoundingClientRect().top - r.top : r.height;
      const y = at(active) + (next - at(active)) * clamp((vh * .45 - r.top) / span);
      fill = ease(fill, y / navH);
      fillBar.style.transform = `scaleY(${fill})`;
      dot.style.transform = `translateY(${fill * navH}px)`;
    }
    running = busy;
    if (busy) requestAnimationFrame(draw);
  }
  function kick() {
    if (running) return;
    running = true;
    requestAnimationFrame(draw);
  }
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { measure(); placeThumb(); kick(); });
  addEventListener('load', () => { measure(); kick(); });
  document.addEventListener('load', kick, true); /* a lazy image changes how far its frame can move */
  if (document.fonts) document.fonts.ready.then(() => { placeThumb(); measure(); kick(); });

  /* on the first screen the portrait and name drift a little with the pointer */
  addEventListener('pointermove', e => {
    if (!root.classList.contains('morph') || scrollY > innerHeight * .3) return;
    aimX = (e.clientX / innerWidth - .5) * 2;
    aimY = (e.clientY / innerHeight - .5) * 2;
    kick();
  }, { passive: true });

  /* ---------- the lines: thin contours rippling slowly outward from the portrait, bending around the mouse ---------- */
  function sizeLines() {
    if (!pen) return;
    const r = linesEl.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    linesEl.width = Math.round(r.width * dpr);
    linesEl.height = Math.round(r.height * dpr);
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawLines(performance.now());
  }
  function drawLines(now) {
    const box = linesEl.getBoundingClientRect();
    const f = faceEl.getBoundingClientRect();
    const cx = f.left + f.width / 2 - box.left;
    const cy = f.top + f.height / 2 - box.top;
    const start = f.width / 2 + 8;
    const t = moving ? now / 1000 : 0;
    const travelled = t * 7; /* pixels per second outward: slow enough to feel more than see */
    const flow = travelled % LINE_GAP;
    const wraps = Math.floor(travelled / LINE_GAP); /* a line keeps its own shape as it travels outward */
    const far = Math.hypot(Math.max(cx, box.width - cx), Math.max(cy, box.height - cy)) + 60;
    const count = Math.min(46, Math.ceil((far - start) / LINE_GAP) + 1);
    const corners = 4.5 * (1 - roundness); /* near the portrait the lines take its shape */
    const dx0 = mouseX - box.left;
    const dy0 = mouseY - box.top;
    pen.clearRect(0, 0, box.width, box.height);
    pen.strokeStyle = getComputedStyle(who).getPropertyValue('--side-ink');
    pen.lineWidth = 1;
    for (let i = 0; i < count; i++) {
      const q = (flow + LINE_GAP * i) / LINE_GAP; /* distance from the portrait, in lines */
      const r = start + LINE_GAP * q;
      const id = i - wraps;
      pen.globalAlpha = Math.min(1, q * 2) * (.42 * Math.exp(-q / 7) + .05) * (box.width < 700 ? .45 : 1); /* on a phone the text sits right on top of them */
      const n = 2 + corners * Math.exp(-q / 4);
      const amp = .006 + .05 * Math.min(1, q / 16);
      pen.beginPath();
      for (let k = 0; k <= LINE_STEPS; k++) {
        const a = k / LINE_STEPS * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const shape = Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(s), n), -1 / n);
        const wobble = Math.sin(3 * a + t * .21 + id * .33) * .5 + Math.sin(5 * a - t * .14 + id * .19) * .3 + Math.sin(2 * a + t * .09 - id * .12) * .2;
        const R = r * shape * (1 + amp * wobble);
        let x = cx + c * R;
        let y = cy + s * R;
        const dx = x - dx0;
        const dy = y - dy0;
        const d2 = dx * dx + dy * dy;
        if (d2 < 44100) { /* lines lean away from the mouse */
          const push = 16 * Math.exp(-d2 / 12000);
          const d = Math.sqrt(d2) || 1;
          x += dx / d * push;
          y += dy / d * push;
        }
        if (k) pen.lineTo(x, y);
        else pen.moveTo(x, y);
      }
      pen.closePath();
      pen.stroke();
    }
  }
  function wantLines() {
    if (document.hidden) return false;
    return root.classList.contains('morph') ? hero < .999 : who.getBoundingClientRect().bottom > 0;
  }
  function linesTick(now) {
    if (!wantLines()) { /* one last frame in the final position, then nothing runs until the first screen is back */
      linesOn = false;
      drawLines(now);
      return;
    }
    if (now - linesLast > 30) { /* slow movement looks the same at half the frames */
      drawLines(now);
      linesLast = now;
    }
    requestAnimationFrame(linesTick);
  }
  function wakeLines() {
    if (!pen || !moving || linesOn || !wantLines()) return;
    linesOn = true;
    requestAnimationFrame(linesTick);
  }
  document.addEventListener('visibilitychange', wakeLines);
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });
  addEventListener('resize', sizeLines);
  if (document.fonts) document.fonts.ready.then(sizeLines);
  addEventListener('load', sizeLines);

  /* the page's own cursor: a dot exactly on the pointer and a ring that follows it. Mouse only, and not for anyone who asked for less motion. */
  if (moving && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const dotC = document.getElementById('c-dot');
    const ringC = document.getElementById('c-ring');
    const AIM = {
      plain: { ring: 1, dotW: 1, dotH: 1 },
      link: { ring: 1.75, dotW: 0, dotH: 0 }, /* something to click: the ring opens up */
      text: { ring: 0, dotW: .25, dotH: 2.75 } /* text to select: the dot becomes a thin bar */
    };
    let x = 0, y = 0, rx = 0, ry = 0, ring = 0, dotW = 0, dotH = 0;
    let state = 'plain', pressed = false, ticking = false;
    const toward = (c, t) => c + (t - c) * .2;
    function tick() {
      const a = AIM[state];
      rx = toward(rx, x);
      ry = toward(ry, y);
      ring = toward(ring, a.ring * (pressed ? .8 : 1));
      dotW = toward(dotW, a.dotW);
      dotH = toward(dotH, a.dotH);
      dotC.style.transform = `translate(${x}px,${y}px) scale(${dotW.toFixed(3)},${dotH.toFixed(3)})`;
      ringC.style.transform = `translate(${rx.toFixed(2)}px,${ry.toFixed(2)}px) scale(${ring.toFixed(3)})`;
      const still = Math.abs(x - rx) + Math.abs(y - ry) + Math.abs(ring - a.ring * (pressed ? .8 : 1)) + Math.abs(dotW - a.dotW) + Math.abs(dotH - a.dotH) < .02;
      if (still) ticking = false;
      else requestAnimationFrame(tick);
    }
    function wake() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(tick);
    }
    function read(el) {
      if (!el || !el.closest) return 'plain';
      if (el.closest('a,button,.frame')) return 'link';
      if (el.closest('p,h1,h2,.l,small')) return 'text';
      return 'plain';
    }
    addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!root.classList.contains('cur-on')) { /* the first move starts it where the mouse already is */
        rx = x;
        ry = y;
        root.classList.add('cur-on');
      }
      root.classList.remove('cur-away');
      state = read(e.target);
      wake();
    }, { passive: true });
    /* the page moves under a still mouse, so what it is over has to be read again on scroll */
    addEventListener('scroll', () => {
      if (!root.classList.contains('cur-on')) return;
      state = read(document.elementFromPoint(x, y));
      wake();
    }, { passive: true });
    addEventListener('pointerdown', () => { pressed = true; wake(); }, { passive: true });
    addEventListener('pointerup', () => { pressed = false; wake(); }, { passive: true });
    root.addEventListener('mouseleave', () => root.classList.add('cur-away'));
    root.addEventListener('mouseenter', () => root.classList.remove('cur-away'));
    /* a product screen opens its site; on Kvixa, the site of whichever shop is showing */
    scrubs.forEach(o => o.frame.addEventListener('click', () => {
      if (!root.classList.contains('cur-on')) return;
      const a = o.shotLinks.find(l => l.classList.contains('on')) || o.s.querySelector('.cap a');
      if (a) a.click();
    }));
  }

  /* the fold only exists on a screen big enough to pin things; everywhere else the page stays in plain flow */
  function setMode() {
    const on = moving && pinned.matches;
    root.classList.toggle('morph', on);
    if (!on) {
      [panel, copy, cue, faceEl, side, linesEl].forEach(el => el.removeAttribute('style'));
      slots.forEach(o => o.el.removeAttribute('style'));
      roundness = 1;
    }
    measure();
    sizeLines();
    kick();
  }
  pinned.addEventListener('change', setMode);

  /* the reading sections settle in as they come on screen, a beat apart */
  if (moving && 'IntersectionObserver' in window) {
    root.classList.add('live');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.plain h2').forEach(el => io.observe(el));
    document.querySelectorAll('.two p').forEach((el, i) => { el.style.setProperty('--d', i % 2); io.observe(el); });
    document.querySelectorAll('.chart li').forEach((el, i) => { el.style.setProperty('--d', i % 5); io.observe(el); });
  }
  setMode();
})();
