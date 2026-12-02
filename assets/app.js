(() => {
  'use strict';

  const CACHE_KEY = 'gh-cache-v2';
  const CACHE_TTL = 60 * 60 * 1000; // 1 h: la API pública de GitHub permite 60 peticiones/hora
  const LANG_KEY = 'portfolio-lang';
  // la página es animada por diseño (lo pidió el dueño). Con "reducir movimiento" del sistema no se apaga:
  // se suaviza (sin destellos de pantalla, desplazamientos cortos y sin desenfoque)
  const REDUCED = false;
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I18N = {
    es: {
      title: 'James Aranda (ehyenma.nft): desarrollador de IA y Web3',
      metaDesc: 'Portafolio de James Aranda (ehyenma.nft), desarrollador de IA y Web3 en La Guaira, Venezuela: proyectos, habilidades y contacto.',
      skip: 'Saltar al contenido',
      navLabel: 'Secciones',
      navProjects: 'Proyectos',
      navSkills: 'Habilidades',
      navContact: 'Contacto',
      langLabel: 'Idioma',
      closePanel: 'Cerrar detalle',
      branches: {
        about: 'Sobre mí', projects: 'Proyectos', langs: 'Lenguajes',
        skills: 'Habilidades', career: 'Experiencia', social: 'Contacto',
      },
      cmd: {
        about: './sobre-mí', projects: './proyectos', langs: './lenguajes',
        skills: './habilidades', career: './experiencia', social: './contacto',
        final: './conectar --todo', demo: './sneak-peek',
      },
      justNow: 'justo ahora',
      aboutLocText: 'Donde vivo y trabajo.',
      aboutInterestText: 'Algo que me interesa, dentro y fuera del código.',
      careerWork: 'Trabajo',
      careerEdu: 'Formación',
      careerCert: 'Certificaciones',
      careerLinkedin: 'Perfil de LinkedIn',
      introLede: city => `Hago herramientas que resuelven cosas concretas, desde ${city}.`,
      viewProjects: 'Ver proyectos',
      viewCV: 'Ver CV',
      emailMe: 'Escribirme',
      projectsCopy: (pub, hasExtra) => `${plural(pub, 'repositorio público', 'repositorios públicos')} leídos en vivo desde GitHub${hasExtra ? ', más el trabajo que no vive en un repositorio público' : ''}.`,
      langsCopy: 'Contados a partir de mis proyectos.',
      projectWord: ['proyecto', 'proyectos'],
      skillsCopy: 'Agrupadas por área. Cada una se conecta con los proyectos donde la usé.',
      careerCopy: li => `De la atención al cliente en banca y comercio a la tecnología financiera${li ? `; el detalle está en ${li}` : ''}.`,
      socialCopy: 'La forma más rápida de hablar conmigo es por correo.',
      finalTitle: 'Así se conecta todo',
      finalCopy: 'Cada proyecto está unido a su lenguaje y a las habilidades que usa. Pasa el cursor o toca un punto para ver el detalle.',
      videoPlayLabel: title => `Reproducir el vídeo: ${title}`,
      videoPlayBtn: '▶ reproducir',
      watchOnYouTube: 'Ver en YouTube',
      colophon: (year, name, alias) => `© ${year} ${name}${alias ? ` (${alias})` : ''}. Proyectos leídos en vivo desde GitHub.`,
      branchHub: 'Rama',
      rootHandle: 'Usuario',
      rootLoc: 'Ubicación',
      rootProjects: 'Proyectos',
      rootSince: 'En GitHub desde',
      projectLabel: 'Proyecto',
      langLabelFact: 'Lenguaje',
      webLabel: 'Web',
      starsLabel: 'Estrellas',
      updatedLabel: 'Actualizado',
      topicsLabel: 'Temas',
      skillsUsed: 'Habilidades que usa:',
      openItem: title => `Abrir ${title}`,
      viewCode: 'Ver código',
      langLead: count => `Lenguaje principal en ${plural(count, 'proyecto', 'proyectos')}:`,
      skillBranch: group => `Habilidad de ${group.toLowerCase()}`,
      usedIn: 'La usé en:',
      exploringSkill: 'Un área que sigo explorando por mi cuenta.',
      certLabel: 'Certificación',
      eduLabel: 'Formación',
      expLabel: 'Experiencia',
      whereLabel: 'Dónde',
      whenLabel: 'Cuándo',
      placeLabel: 'Lugar',
      moreInfo: 'Más información',
      contactLabel: 'Contacto',
      sendEmail: 'Escribir correo',
      photoAlt: name => `Foto de ${name}`,
      headlineIn: (headline, loc) => `${headline} en ${loc}`,
      printPdf: 'Imprimir o guardar PDF',
      cvProfile: 'Perfil',
      cvExperience: 'Experiencia',
      cvProjects: 'Proyectos',
      cvSkills: 'Habilidades',
      cvEducation: 'Formación',
      cvCertifications: 'Certificaciones',
      cvInterests: 'Intereses',
      bootStart: 'iniciando terminal…',
      bootReading: user => `leyendo github.com/${user}…`,
      bootFound: count => `${plural(count, 'proyecto encontrado', 'proyectos encontrados')}`,
      bootPower: 'encendiendo la red…',
      loadError: msg => `No se pudo cargar el portafolio: ${msg}. Recarga la página para intentarlo de nuevo.`,
    },
    en: {
      title: 'James Aranda (ehyenma.nft): AI & Web3 Developer',
      metaDesc: 'Portfolio of James Aranda (ehyenma.nft), AI & Web3 developer in La Guaira, Venezuela: projects, skills, and contact.',
      skip: 'Skip to content',
      navLabel: 'Sections',
      navProjects: 'Projects',
      navSkills: 'Skills',
      navContact: 'Contact',
      langLabel: 'Language',
      closePanel: 'Close details',
      branches: {
        about: 'About', projects: 'Projects', langs: 'Languages',
        skills: 'Skills', career: 'Experience', social: 'Contact',
      },
      cmd: {
        about: './about', projects: './projects', langs: './languages',
        skills: './skills', career: './experience', social: './contact',
        final: './connect --all', demo: './sneak-peek',
      },
      justNow: 'just now',
      aboutLocText: 'Where I live and work.',
      aboutInterestText: 'Something I am into, inside and outside code.',
      careerWork: 'Work',
      careerEdu: 'Education',
      careerCert: 'Certifications',
      careerLinkedin: 'LinkedIn Profile',
      introLede: city => `I build tools that solve concrete problems, from ${city}.`,
      viewProjects: 'View projects',
      viewCV: 'View CV',
      emailMe: 'Email me',
      projectsCopy: (pub, hasExtra) => `${plural(pub, 'public repository', 'public repositories')} fetched live from GitHub${hasExtra ? ', plus work outside a public repository' : ''}.`,
      langsCopy: 'Counted across my projects.',
      projectWord: ['project', 'projects'],
      skillsCopy: 'Grouped by area. Each skill links to the projects where I used it.',
      careerCopy: li => `From customer support in banking and retail to fintech${li ? `; full details on ${li}` : ''}.`,
      socialCopy: 'The fastest way to reach me is by email.',
      finalTitle: 'How everything connects',
      finalCopy: 'Each project is linked to its language and the skills behind it. Hover or tap a node to inspect the details.',
      videoPlayLabel: title => `Play video: ${title}`,
      videoPlayBtn: '▶ play',
      watchOnYouTube: 'Watch on YouTube',
      colophon: (year, name, alias) => `© ${year} ${name}${alias ? ` (${alias})` : ''}. Projects fetched live from GitHub.`,
      branchHub: 'Branch',
      rootHandle: 'Handle',
      rootLoc: 'Location',
      rootProjects: 'Projects',
      rootSince: 'On GitHub since',
      projectLabel: 'Project',
      langLabelFact: 'Language',
      webLabel: 'Web',
      starsLabel: 'Stars',
      updatedLabel: 'Updated',
      topicsLabel: 'Topics',
      skillsUsed: 'Skills used:',
      openItem: title => `Open ${title}`,
      viewCode: 'View code',
      langLead: count => `Primary language in ${plural(count, 'project', 'projects')}:`,
      skillBranch: group => `${group} skill`,
      usedIn: 'Used in:',
      exploringSkill: 'An area I keep exploring on my own.',
      certLabel: 'Certification',
      eduLabel: 'Education',
      expLabel: 'Experience',
      whereLabel: 'Where',
      whenLabel: 'When',
      placeLabel: 'Location',
      moreInfo: 'More info',
      contactLabel: 'Contact',
      sendEmail: 'Send email',
      photoAlt: name => `Photo of ${name}`,
      headlineIn: (headline, loc) => `${headline} in ${loc}`,
      printPdf: 'Print or save PDF',
      cvProfile: 'Profile',
      cvExperience: 'Experience',
      cvProjects: 'Projects',
      cvSkills: 'Skills',
      cvEducation: 'Education',
      cvCertifications: 'Certifications',
      cvInterests: 'Interests',
      bootStart: 'starting terminal…',
      bootReading: user => `reading github.com/${user}…`,
      bootFound: count => `${plural(count, 'project found', 'projects found')}`,
      bootPower: 'powering up the network…',
      loadError: msg => `Could not load portfolio: ${msg}. Reload the page to try again.`,
    },
  };
  const PHOTO_R = 56;     // radio del retrato de origen (unidades de mundo)
  const HUB_DIST = 430;   // distancia retrato → rama

  // los colores del canvas salen de los mismos tokens que el CSS
  const C = {};
  function readTokens() {
    const cs = getComputedStyle(document.documentElement);
    for (const k of ['sky', 'sky-low', 'rain', 'ridge', 'ink', 'mist', 'bolt', 'glow', 'sodium']) {
      C[k.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = cs.getPropertyValue(`--color-${k}`).trim();
    }
    C.title = {};
    for (const b of Object.keys(I18N.es.branches)) C.title[b] = cs.getPropertyValue(`--title-${b}-2`).trim();
    C.display = cs.getPropertyValue('--font-display').trim();
  }

  // ---------- utilidades ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } },
  };
  const urlLang = new URLSearchParams(location.search).get('lang');
  const savedLang = store.get(LANG_KEY);
  let LANG = urlLang === 'en' || urlLang === 'es' ? urlLang : (savedLang === 'en' || savedLang === 'es' ? savedLang : 'es');
  const T = () => I18N[LANG];

  const rtfMap = {
    es: new Intl.RelativeTimeFormat('es', { numeric: 'auto' }),
    en: new Intl.RelativeTimeFormat('en', { numeric: 'auto' }),
  };
  function ago(iso) {
    const s = (new Date(iso) - Date.now()) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtfMap[LANG].format(Math.round(s / sec), u);
    return T().justNow;
  }
  const prettyName = n => n.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  // resumen de una línea para la lista: primera frase, cortada en una palabra si es larga
  function brief(s, max = 78) {
    if (!s) return '';
    let t = (s.match(/^.*?[.!?](\s|$)/) || [s])[0].replace(/[.]\s*$/, '').trim();
    if (t.length > max) t = t.slice(0, t.lastIndexOf(' ', max)).replace(/[,;]$/, '') + '…';
    return t;
  }
  const rgba = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  };
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const bare = url => url.replace(/^mailto:|^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  // los datos propios se revalidan siempre: GitHub Pages los guarda 10 minutos en caché
  async function getJSON(url) {
    const r = await fetch(url, url.startsWith('data/') ? { cache: 'no-cache' } : undefined);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.json();
  }

  // ---------- datos ----------
  const slimRepo = r => ({
    name: r.name, description: r.description, language: r.language, stars: r.stargazers_count, forks: r.forks_count,
    fork: r.fork, url: r.html_url, homepage: r.homepage, topics: r.topics || [], pushed_at: r.pushed_at,
    created_at: r.created_at, archived: r.archived,
  });

  async function loadGitHub(user) {
    const cached = store.get(CACHE_KEY);
    const fresh = cached && cached.user?.login?.toLowerCase() === user.toLowerCase();
    if (fresh && Date.now() - cached.t < CACHE_TTL) return { ...cached, source: 'cache' };
    const live = Promise.all([
      getJSON(`https://api.github.com/users/${user}`),
      getJSON(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
    ]).then(([u, repos]) => {
      const data = { t: Date.now(), user: u, repos: repos.map(slimRepo) };
      store.set(CACHE_KEY, data);
      return { ...data, source: 'live' };
    });
    // en una red móvil lenta no se hace esperar a nadie: pasado 1,5 s se pinta con lo que haya
    const slow = new Promise(r => setTimeout(r, 1500, 'slow'));
    try {
      const first = await Promise.race([live, slow]);
      if (first !== 'slow') return first;
      live.catch(() => {}); // la respuesta tardía solo se guarda en caché
      if (fresh) return { ...cached, source: 'cache' };
      return { ...(await getJSON('data/github.json')), source: 'snapshot' };
    } catch (e) {
      console.warn('GitHub API no disponible, usando copia local', e);
      if (fresh) return { ...cached, source: 'cache' };
      return { ...(await getJSON('data/github.json')), source: 'snapshot' };
    }
  }

  // ---------- construcción del grafo ----------
  function buildGraph(P, G) {
    const nodes = [], links = [], byId = new Map();
    const add = (n, parent) => {
      n.children = [];
      nodes.push(n); byId.set(n.id, n);
      if (parent) { parent.children.push(n); n.parent = parent; links.push({ a: parent, b: n, kind: 'tree' }); }
      return n;
    };
    const cross = (a, b) => { if (byId.has(a) && byId.has(b)) links.push({ a: byId.get(a), b: byId.get(b), kind: 'cross' }); };

    const t = T();
    const root = add({ id: 'root', type: 'root', depth: 0, branch: 'root', label: P.name, data: { kind: 'root' } });
    const hub = key => add({ id: `hub:${key}`, type: 'hub', depth: 1, branch: key, label: t.branches[key], data: { kind: 'hub' } }, root);
    const child = (parent, n) => add({ type: 'leaf', depth: parent.depth + 1, branch: parent.branch, ...n }, parent);

    const about = hub('about');
    if (P.location) child(about, { id: 'about:loc', label: P.location, data: { kind: 'text', title: P.location, text: t.aboutLocText } });
    for (const i of P.interests || []) child(about, { id: `about:${i}`, label: i, data: { kind: 'text', title: i, text: t.aboutInterestText } });

    // repos públicos de GitHub más los proyectos que no viven en un repo público
    const hidden = new Set((P.hiddenRepos || []).map(s => s.toLowerCase()));
    const featured = (P.featuredRepos || []).map(s => s.toLowerCase());
    const notes = P.repoDescriptions || {}, names = P.repoNames || {}, homepages = P.repoHomepages || {};
    const extra = (P.extraProjects || []).map(x => ({ stars: 0, fork: false, archived: false, topics: [], extra: true, ...x }));
    const repos = [...G.repos.filter(r => !extra.some(x => x.name === r.name)), ...extra]
      .map(r => ({ ...r, description: notes[r.name] || r.description || '', title: r.title || names[r.name] || prettyName(r.name), homepage: homepages[r.name] || r.homepage || '' }))
      .filter(r => !r.fork && !r.archived && !hidden.has(r.name.toLowerCase()))
      .sort((a, b) => {
        const fa = featured.indexOf(a.name.toLowerCase()), fb = featured.indexOf(b.name.toLowerCase());
        if ((fa < 0) !== (fb < 0)) return fa < 0 ? 1 : -1;
        if (fa >= 0) return fa - fb;
        return new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0);
      });
    const projects = hub('projects');
    for (const r of repos) {
      child(projects, { id: `repo:${r.name}`, label: r.title, big: featured.includes(r.name.toLowerCase()), data: { kind: 'repo', repo: r } });
    }

    const langCount = new Map();
    for (const r of repos) if (r.language) langCount.set(r.language, (langCount.get(r.language) || 0) + 1);
    if (langCount.size) {
      const langs = hub('langs');
      for (const [lang, n] of [...langCount].sort((a, b) => b[1] - a[1])) {
        child(langs, { id: `lang:${lang}`, label: lang, big: n > 2, data: { kind: 'lang', lang, count: n } });
      }
      for (const r of repos) if (r.language) cross(`repo:${r.name}`, `lang:${r.language}`);
    }

    if (P.skills?.length) {
      const skills = hub('skills');
      for (const g of P.skills) {
        const sub = child(skills, { id: `skg:${g.group}`, type: 'sub', label: g.group, data: { kind: 'group', group: g } });
        for (const s of g.items) {
          const live = (s.repos || []).filter(n => byId.has(`repo:${n}`));
          child(sub, { id: `sk:${g.group}:${s.name}`, label: s.name, data: { kind: 'skill', skill: s, group: g.group, repos: live } });
          for (const n of live) cross(`sk:${g.group}:${s.name}`, `repo:${n}`);
        }
      }
    }

    const linkedin = (P.links || []).find(l => /linkedin/i.test(l.label) && l.url);
    if (P.experience?.length || P.education?.length || P.certifications?.length || linkedin) {
      const career = hub('career');
      const group = (key, label, list, make) => {
        if (!list?.length) return;
        const sub = child(career, { id: `cg:${key}`, type: 'sub', label, data: { kind: 'group' } });
        list.forEach((j, i) => child(sub, make(j, i)));
      };
      group('work', t.careerWork, P.experience, (j, i) => ({ id: `job:${i}`, label: j.role, data: { kind: 'job', job: j } }));
      group('edu', t.careerEdu, P.education, (j, i) => ({ id: `edu:${i}`, label: j.title, data: { kind: 'job', job: j, edu: true } }));
      group('cert', t.careerCert, P.certifications, (j, i) => ({ id: `cert:${i}`, label: j.title, data: { kind: 'job', job: j, cert: true } }));
      if (linkedin && !P.experience?.length) child(career, { id: 'career:linkedin', label: t.careerLinkedin, data: { kind: 'link', link: linkedin } });
    }

    const socialLinks = (P.links || []).filter(l => l.url);
    if (socialLinks.length) {
      const social = hub('social');
      for (const l of socialLinks) child(social, { id: `link:${l.label}`, label: l.label, data: { kind: 'link', link: l } });
    }

    return { nodes, links, byId, root, repos, hubs: root.children };
  }

  // ---------- disposición: cada rama se abre en abanico desde el retrato ----------
  function layout(graph) {
    const n = graph.hubs.length;
    graph.root.x = 0; graph.root.y = 0;
    graph.hubs.forEach((h, i) => {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / n);
      h.angle = a; h.x = Math.cos(a) * HUB_DIST; h.y = Math.sin(a) * HUB_DIST;
      fan(h, a, 1);
    });
    function fan(p, a, level) {
      const kids = p.children, k = kids.length;
      if (!k) return;
      const hasSubs = kids.some(c => c.type === 'sub');
      const span = level === 1 ? Math.min(2.8, .36 * k) : Math.min(1.7, .5 * k);
      const rows = k > 7 ? 3 : k > 3 ? 2 : 1;
      const base = hasSubs ? 250 : level === 1 ? 165 : 140;
      kids.forEach((c, j) => {
        const ca = a + (k === 1 ? 0 : (j / (k - 1) - .5) * span);
        const d = base + (j % rows) * (level === 1 ? 74 : 56);
        c.angle = ca; c.x = p.x + Math.cos(ca) * d; c.y = p.y + Math.sin(ca) * d;
        fan(c, ca, level + 1);
      });
    }
    // alcance de cada rama: su nombre se coloca más allá de la hoja más lejana
    for (const h of graph.hubs) {
      h.reach = 0;
      (function walk(x) { x.children.forEach(c => { h.reach = Math.max(h.reach, Math.hypot(c.x - h.x, c.y - h.y)); walk(c); }); })(h);
    }
  }

  // ---------- rayos ----------
  // desplazamiento del punto medio: una línea quebrada con aspecto de descarga eléctrica
  function boltPath(x1, y1, x2, y2, rough = .2, iters = 6) {
    let pts = [[x1, y1], [x2, y2]];
    let disp = Math.hypot(x2 - x1, y2 - y1) * rough;
    for (let i = 0; i < iters; i++) {
      const next = [pts[0]];
      for (let j = 1; j < pts.length; j++) {
        const [ax, ay] = pts[j - 1], [bx, by] = pts[j];
        const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
        const o = (Math.random() - .5) * disp;
        next.push([(ax + bx) / 2 - dy / len * o, (ay + by) / 2 + dx / len * o], pts[j]);
      }
      pts = next; disp /= 2;
    }
    return pts;
  }
  function makeForks(path) {
    const forks = [], n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const at = .2 + Math.random() * .6, idx = Math.floor(at * (path.length - 1));
      const [x, y] = path[idx], [nx, ny] = path[Math.min(idx + 4, path.length - 1)];
      const a = Math.atan2(ny - y, nx - x) + (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6);
      const len = 30 + Math.random() * 70;
      forks.push({ at, pts: boltPath(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, .35, 4) });
    }
    return forks;
  }

  // ---------- escena ----------
  function createScene(graph, P, G) {
    const canvas = $('#sky'), ctx = canvas.getContext('2d');
    let W = 0, H = 0, DPR = 1;
    const cam = { x: 0, y: 0, k: 1 };
    // mismo criterio que el CSS: móvil o tableta en vertical → red arriba, texto debajo
    const stacked = () => W <= 760 || (W <= 1100 && H > W);
    let hover = null, selected = null, flash = 0, flashX = 0, lastT = performance.now(), crossReveal = 0;
    let activeBranch = null, hoverNear = new Set();
    const photo = new Image();
    photo.src = P.avatar || G.user.avatar_url;

    // ---------- fondo: lluvia digital de ceros y unos, como en una terminal de Matrix ----------
    let rainCv = null, rctx = null, cols = [], glyph = 15;
    const bit = () => (Math.random() < .5 ? '0' : '1');
    function buildLandscape() {
      if (W < 1 || H < 1) { rainCv = null; return; } // con la pestaña oculta la ventana puede medir 0
      rainCv = document.createElement('canvas');
      rainCv.width = W * DPR; rainCv.height = H * DPR;
      rctx = rainCv.getContext('2d');
      rctx.scale(DPR, DPR);
      glyph = stacked() ? 13 : 15;
      rctx.font = `500 ${glyph}px ${C.display}`;
      rctx.textBaseline = 'top';
      cols = Array.from({ length: Math.ceil(W / glyph) }, (_, i) => ({
        x: i * glyph, y: -Math.random() * H, v: 35 + Math.random() * 110, row: -1, on: Math.random() < .6,
      })).filter(c => c.on);
      if (REDUCED) { // sin animación: un campo quieto de dígitos tenues
        rctx.fillStyle = rgba(C.rain, .5);
        for (const c of cols) for (let y = 0; y < H; y += glyph * 1.2) if (Math.random() < .35) rctx.fillText(bit(), c.x, y);
      }
    }
    function stepRain(dt) {
      if (!rainCv || REDUCED) return;
      rctx.globalCompositeOperation = 'destination-out';
      rctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(.25, dt)})`;
      rctx.fillRect(0, 0, W, H);
      rctx.globalCompositeOperation = 'source-over';
      for (const c of cols) {
        c.y += c.v * dt * (1 + flash * 1.5);
        const row = Math.floor(c.y / glyph);
        if (row !== c.row) {
          c.row = row;
          const y = row * glyph;
          rctx.fillStyle = rgba(C.rain, .9);
          rctx.fillText(bit(), c.x, y - glyph);
          rctx.fillStyle = rgba(C.bolt, .85); // la cabeza de cada columna brilla
          rctx.fillText(bit(), c.x, y);
        }
        if (c.y > H + glyph * 4) { c.y = -Math.random() * H * .5; c.row = -1; c.v = 35 + Math.random() * 110; }
      }
    }

    function resize() {
      if (W && innerWidth === W && Math.abs(innerHeight - H) < 160) return;
      W = innerWidth; H = innerHeight;
      DPR = Math.min(devicePixelRatio || 1, stacked() ? 1.5 : 2); // en móvil, menos píxeles que pintar
      canvas.width = W * DPR; canvas.height = H * DPR;
      buildLandscape();
      story.measure();
    }

    // aristas: los rayos del árbol tienen un orden de aparición dentro de su rama
    const edges = graph.links.map(l => ({ ...l, grow: 0, target: 0, strike: 0, path: null, forks: [], regenAt: 0 }));
    const tree = edges.filter(e => e.kind === 'tree');
    const crossE = edges.filter(e => e.kind === 'cross');
    const incoming = new Map(tree.map(e => [e.b.id, e]));
    for (const h of graph.hubs) {
      const order = [];
      const q = [h];
      while (q.length) { const n = q.shift(); order.push(incoming.get(n.id)); q.push(...n.children); }
      order.forEach((e, i) => { e.threshold = .9 * i / order.length; });
    }
    for (const n of graph.nodes) n.pop = n.type === 'root' ? 1 : 0;

    function regen(e) {
      // los rayos que salen del retrato arrancan en su borde, no en el centro
      let { x: ax, y: ay } = e.a;
      if (e.a.type === 'root') { const a = Math.atan2(e.b.y, e.b.x); ax = Math.cos(a) * PHOTO_R; ay = Math.sin(a) * PHOTO_R; }
      e.path = boltPath(ax, ay, e.b.x, e.b.y, e.kind === 'cross' ? .1 : .2, e.kind === 'cross' ? 5 : 6);
      e.forks = e.kind === 'tree' && e.a.type !== 'sub' ? makeForks(e.path) : [];
    }
    edges.forEach(regen);

    const queue = []; // descargas programadas: { t, e, power, restrike }
    const strike = (e, delay = 0, power = 1, restrike = true) => { if (!REDUCED) queue.push({ t: performance.now() + delay, e, power, restrike }); };
    function cascade(e, depth) {
      if (depth > 2) return;
      for (const c of e.b.children) {
        const ce = incoming.get(c.id);
        if (ce.grow > .99 && Math.random() < .5) { strike(ce, 70 + Math.random() * 90, .9, false); ce.depth = depth + 1; }
      }
    }
    function lightUp(e, power) {
      regen(e); e.strike = Math.max(e.strike, power);
      flash = Math.max(flash, power * (e.b.type === 'hub' ? 1 : .5) * (CALM ? .35 : 1));
      flashX = toScreen((e.a.x + e.b.x) / 2, 0)[0];
    }

    // ---------- cámara ----------
    const containerLeft = () => Math.max(clamp(W * .04, 16, 48), (W - 1440) / 2 + 48);
    function viewArea() {
      if (stacked()) return { x: 0, y: 64, w: W, h: H * .5 - 44 };
      const left = containerLeft() + Math.min(32 * 16, W * .4) + 24;
      return { x: left, y: 76, w: W - left - containerLeft(), h: H - 76 - 40 };
    }
    // el margen va en píxeles de pantalla porque las etiquetas no escalan con el zoom
    function fitCam(points) {
      const A = viewArea();
      const padX = stacked() ? 96 : Math.min(150, A.w * .2), padY = 24;
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of points) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      const k = clamp(Math.min((A.w - padX * 2) / (x1 - x0 || 1), (A.h - padY * 2) / (y1 - y0 || 1)), .18, 1.8);
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, k };
    }
    function camFor(i) {
      const n = graph.hubs.length;
      if (i <= 0) return { x: 0, y: 0, k: stacked() ? 1.15 : 1.6 };
      if (i > n) return fitCam(graph.nodes);
      const pts = [graph.root];
      (function walk(x) { pts.push(x); x.children.forEach(walk); })(graph.hubs[i - 1]);
      return fitCam(pts);
    }
    const toScreen = (x, y) => {
      const A = viewArea();
      return [A.x + A.w / 2 + (x - cam.x) * cam.k, A.y + A.h / 2 + (y - cam.y) * cam.k];
    };
    const toWorld = (sx, sy) => {
      const A = viewArea();
      return [(sx - A.x - A.w / 2) / cam.k + cam.x, (sy - A.y - A.h / 2) / cam.k + cam.y];
    };

    // ---------- estado de scroll ----------
    function scrollState() {
      const { u } = story.progress();
      const n = graph.hubs.length;
      // la cámara se queda en el capítulo actual y viaja al siguiente en su segunda mitad
      const i0 = Math.min(Math.floor(u), n + 1), f = smooth(clamp((u - i0 - .55) / .45));
      const c0 = camFor(i0), c1 = camFor(Math.min(i0 + 1, n + 1));
      const target = { x: lerp(c0.x, c1.x, f), y: lerp(c0.y, c1.y, f), k: lerp(c0.k, c1.k, f) };
      const reveal = graph.hubs.map((_, i) => clamp((u - (i + 1) + .12) / .8));
      crossReveal = clamp((u - (n + 1) + .2) / .4);
      const active = Math.floor(u);
      activeBranch = active >= 1 && active <= n ? graph.hubs[active - 1].branch : null;
      return { target, reveal };
    }

    // ---------- dibujo del fondo ----------
    function drawLandscape(t, dt, cvMode = false) {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, C.sky); bg.addColorStop(1, C.skyLow);
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      stepRain(dt);
      if (rainCv) {
        ctx.globalAlpha = cvMode ? .42 : clamp(.3 + flash * .5);
        ctx.drawImage(rainCv, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      if (cvMode) {
        const half = Math.min(W * .5, 440), x0 = W * .5 - half, x1 = W * .5 + half;
        const sc = ctx.createLinearGradient(x0, 0, x1, 0);
        sc.addColorStop(0, rgba(C.sky, 0));
        sc.addColorStop(.18, rgba(C.sky, .68));
        sc.addColorStop(.82, rgba(C.sky, .68));
        sc.addColorStop(1, rgba(C.sky, 0));
        ctx.fillStyle = sc; ctx.fillRect(x0, 0, x1 - x0, H);
        return;
      }
      // bajo la columna de texto la lluvia se apaga, para que se lea
      if (!stacked()) {
        const edge = viewArea().x;
        const sc = ctx.createLinearGradient(0, 0, edge, 0);
        sc.addColorStop(0, rgba(C.sky, .82)); sc.addColorStop(.75, rgba(C.sky, .55)); sc.addColorStop(1, rgba(C.sky, 0));
        ctx.fillStyle = sc; ctx.fillRect(0, 0, edge, H);
      }
      // cada descarga ilumina la pantalla como un destello de fósforo
      if (flash > .01) {
        const g = ctx.createRadialGradient(flashX, H * .35, 0, flashX, H * .35, Math.max(W, H) * .7);
        g.addColorStop(0, rgba(C.glow, flash * .14)); g.addColorStop(1, rgba(C.glow, 0));
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    }

    function worldTransform() {
      const A = viewArea();
      ctx.setTransform(DPR * cam.k, 0, 0, DPR * cam.k, DPR * (A.x + A.w / 2 - cam.x * cam.k), DPR * (A.y + A.h / 2 - cam.y * cam.k));
    }

    function strokePts(pts, upto) {
      const last = Math.floor(upto);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= last && i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      if (last < pts.length - 1) {
        const f = upto - last, [ax, ay] = pts[last], [bx, by] = pts[last + 1];
        ctx.lineTo(ax + (bx - ax) * f, ay + (by - ay) * f);
      }
    }

    // el rayo está escrito en binario: los dígitos siguen el canal quebrado y parpadean
    function drawBolt(e, alphaMul) {
      if (e.grow <= .001) return;
      const pts = e.path, upto = e.grow * (pts.length - 1), k = cam.k, cross = e.kind === 'cross';
      const base = cross ? .14 : (activeBranch && e.b.branch !== activeBranch ? .24 : .48);
      const I = base * alphaMul + e.strike * (.75 + .25 * Math.random());
      // halo de fósforo bajo los dígitos
      for (const [w, a] of cross ? [[4, .1]] : [[26, .045], [9, .12]]) {
        strokePts(pts, upto);
        ctx.strokeStyle = rgba(C.glow, clamp(a * I * 1.6));
        ctx.lineWidth = w / k;
        ctx.stroke();
      }
      if (!e.bits || Math.random() < .35) {
        e.bits = e.bits || Array.from({ length: 160 }, () => (Math.random() < .5 ? '0' : '1'));
        const i = Math.floor(Math.random() * e.bits.length);
        e.bits[i] = e.bits[i] === '0' ? '1' : '0';
      }
      const size = (cross ? 9 : e.b.type === 'hub' ? 15 : 13) / k;
      const light = stacked();
      const gap = size * (cross ? 1.7 : light ? 1.15 : .95);
      const lanes = cross ? [0] : e.b.type === 'hub' ? (light ? [0, 1] : [-1, 0, 1]) : (light ? [0] : [0, 1]);
      ctx.font = `700 ${size}px ${C.display}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const hot = e.strike > .1;
      const glyphRun = (path, limit, alpha, laneSet) => {
        let acc = 0, n = 0;
        const last = Math.min(Math.floor(limit), path.length - 1);
        for (let i = 1; i <= last; i++) {
          const [ax, ay] = path[i - 1], [bx, by] = path[i];
          const seg = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / seg, ny = (bx - ax) / seg;
          acc += seg;
          while (acc >= gap) {
            acc -= gap;
            const f = 1 - acc / seg, x = ax + (bx - ax) * f, y = ay + (by - ay) * f;
            for (const l of laneSet) {
              ctx.fillStyle = l === 0 ? rgba(hot ? C.bolt : C.glow, clamp(alpha)) : rgba(C.glow, clamp(alpha * .45));
              ctx.fillText(e.bits[(n + l * 7 + 160) % 160], x + nx * l * size * .8, y + ny * l * size * .8);
            }
            n++;
          }
        }
      };
      glyphRun(pts, upto, .35 + I * 1.1, lanes);
      if (e.strike > .05 || e.grow < 1) {
        for (const fk of e.forks) {
          if (e.grow < fk.at) continue;
          glyphRun(fk.pts, clamp((e.grow - fk.at) / (1 - fk.at)) * (fk.pts.length - 1), (.3 + e.strike) * (e.grow < 1 ? 1 : e.strike), [0]);
        }
      }
      // líder escalonado: la punta incandescente avanza antes que el canal
      if (e.grow < 1) {
        const [x, y] = pts[Math.min(Math.floor(upto), pts.length - 1)];
        const r = 26 / k;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, rgba(C.bolt, .95)); gr.addColorStop(.3, rgba(C.glow, .5)); gr.addColorStop(1, rgba(C.glow, 0));
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      }
    }

    // los puntos tienen tamaño casi fijo en pantalla: la jerarquía la marcan el tamaño y el anillo
    const dotSize = n => (n.type === 'hub' ? 9 : n.type === 'sub' ? 6.5 : n.big ? 6.5 : 5) * clamp(cam.k * 1.6, .65, 1);
    function drawNode(n) {
      if (n.pop <= .01) return;
      const k = cam.k, p = n.pop;
      const hot = n === hover || n === selected;
      const dim = hover && !hoverNear.has(n.id) ? .35 : 1;
      const x = n.x - (1 - p) * 60 / k, y = n.y; // la hoja llega desde la izquierda
      const r = dotSize(n) * (p < 1 ? 1 + Math.sin(p * Math.PI) * .8 : 1) * (hot ? 1.3 : 1) / k;
      ctx.globalAlpha = p * dim;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
      gr.addColorStop(0, rgba(C.glow, .45)); gr.addColorStop(1, rgba(C.glow, 0));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = C.bolt; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      if (n.type !== 'leaf' || hot) {
        ctx.strokeStyle = hot ? C.sodium : n.type === 'hub' ? C.title[n.branch] : rgba(C.bolt, .45);
        ctx.lineWidth = (hot ? 2 : n.type === 'hub' ? 1.8 : 1.2) / k;
        ctx.beginPath(); ctx.arc(x, y, r + (n.type === 'hub' ? 7 : 5) / k, 0, 6.283); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // el retrato es el origen: la carga se acumula en su borde en pequeños arcos
    let crackle = [], crackleAt = 0;
    function drawPhoto(t) {
      const k = cam.k, hot = selected === graph.root || hover === graph.root;
      const R = PHOTO_R;
      const g = ctx.createRadialGradient(0, 0, R, 0, 0, R * 2.2);
      g.addColorStop(0, rgba(C.glow, .22 + flash * .3)); g.addColorStop(1, rgba(C.glow, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 2.2, 0, 6.283); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.clip();
      ctx.fillStyle = C.ridge; ctx.fillRect(-R, -R, R * 2, R * 2);
      if (photo.complete && photo.naturalWidth) {
        ctx.drawImage(photo, -R, -R, R * 2, R * 2);
        if (!hot) { // en reposo, en verde de terminal; al pasar el cursor, a color
          ctx.globalCompositeOperation = 'color';
          ctx.fillStyle = rgba(C.glow, .75); ctx.fillRect(-R, -R, R * 2, R * 2);
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.fillStyle = rgba(C.sky, .22);
        for (let y = -R; y < R; y += 3 / k) ctx.fillRect(-R, y, R * 2, 1 / k);
      }
      ctx.restore();
      ctx.strokeStyle = hot ? C.sodium : rgba(C.bolt, .85); ctx.lineWidth = (hot ? 2 : 1.4) / k;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.stroke();
      if (REDUCED) return;
      if (t > crackleAt) {
        crackle = Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => {
          const a = Math.random() * 6.283, b = a + .25 + Math.random() * .4, r2 = R + 3 + Math.random() * 8;
          return boltPath(Math.cos(a) * (R + 1), Math.sin(a) * (R + 1), Math.cos(b) * r2, Math.sin(b) * r2, .3, 4);
        });
        crackleAt = t + 70 + Math.random() * 160;
      }
      ctx.globalCompositeOperation = 'lighter';
      for (const c of crackle) {
        strokePts(c, c.length - 1);
        ctx.strokeStyle = rgba(C.bolt, .35 + Math.random() * .3); ctx.lineWidth = .9 / k; ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    function drawLabels() {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      const m = stacked();
      // las etiquetas se colocan por prioridad; si una choca con otra se desplaza una línea o se omite
      const placed = [], textEdge = viewArea().x - 8;
      const rank = n => (n === hover || n === selected ? 0 : n.type === 'hub' ? 1 : n.type === 'sub' ? 2 : 3);
      const order = graph.nodes.filter(n => n.type !== 'root').sort((a, b) => rank(a) - rank(b));
      for (const n of order) {
        if (n.pop < .5 || n.type === 'root') continue;
        const near = hover && hoverNear.has(n.id);
        const focus = n.branch === activeBranch || near || n === selected;
        const show = n.type === 'hub' || focus || (n.type === 'sub' ? cam.k >= .4 : cam.k >= .62);
        if (!show) continue;
        const c = Math.cos(n.angle), s = Math.sin(n.angle);
        // rama activa: nombre bajo su punto; resto de ramas: en la punta exterior, fuera de sus hojas
        const tip = n.type === 'hub' && n.branch !== activeBranch && n.children.length;
        const [sx, sy] = tip ? toScreen(n.x + c * n.reach, n.y + s * n.reach) : toScreen(n.x, n.y);
        const rr = tip ? 16 : dotSize(n) + (n.type === 'hub' ? 18 : 12);
        let x = sx - (1 - n.pop) * 60, y = sy; // el nombre se desliza de izquierda a derecha
        if (n.type === 'hub' && !tip) { y = sy + rr + 6; ctx.textAlign = 'center'; }
        else if (Math.abs(c) > .35) { x = sx + Math.sign(c) * rr; ctx.textAlign = c > 0 ? 'left' : 'right'; }
        else { y = sy + Math.sign(s || 1) * (rr + 4); ctx.textAlign = 'center'; }
        ctx.font = n.type === 'hub' ? `600 ${m ? 16 : 20}px ${C.display}`
          : n.type === 'sub' ? `600 ${m ? 13 : 15}px ${C.display}`
          : `600 ${m ? 13 : 14.5}px ${C.display}`;
        const text = n.type === 'hub' ? `${n.label.toLowerCase()}/` : n.label;
        const w = ctx.measureText(text).width, lh = m ? 17 : n.type === 'hub' ? 24 : 19;
        const left = () => ctx.textAlign === 'left' ? x : ctx.textAlign === 'right' ? x - w : x - w / 2;
        const hits = () => placed.some(r => left() < r.x + r.w && left() + w > r.x && y - lh / 2 < r.y + r.h && y + lh / 2 > r.y);
        let tries = 0;
        while (hits() && tries < 4) { y += (tries % 2 ? -1 : 1) * lh * (tries + 1); tries++; }
        if (hits() && rank(n) > 1) continue;
        // en escritorio, una hoja que invadiría la columna de texto solo se muestra al señalarla
        if (!m && left() < textEdge && rank(n) > 1) continue;
        placed.push({ x: left() - 3, y: y - lh / 2, w: w + 6, h: lh });
        ctx.globalAlpha = n.pop * (hover && !near ? .3 : 1);
        // al estilo Matrix: el verde de su rama con resplandor de fósforo, sobre un halo oscuro que la separa de la lluvia
        const tone = n === hover || n === selected ? C.bolt : C.title[n.branch] || C.glow;
        ctx.lineWidth = 6; ctx.strokeStyle = rgba(C.sky, .92); ctx.strokeText(text, x, y);
        ctx.lineWidth = n.type === 'leaf' ? 3 : 4; ctx.strokeStyle = rgba(C.glow, .28); ctx.strokeText(text, x, y);
        ctx.fillStyle = tone; ctx.fillText(text, x, y);
      }
      ctx.globalAlpha = 1;
    }

    // ---------- bucle ----------
    let alive = true, rafId = 0, focusTimer = 0;
    let nextAmbient = 0;
    function frame(t) {
      if (!alive) return;
      const dt = Math.min(.05, (t - lastT) / 1000); lastT = t;
      if (document.body.classList.contains('cv-mode')) {
        flash = 0;
        drawLandscape(t, dt, true);
        if (alive) rafId = requestAnimationFrame(frame);
        return;
      }
      const { target, reveal } = scrollState();
      const ease = REDUCED ? 1 : 1 - Math.pow(.0015, dt);
      cam.x = lerp(cam.x, target.x, ease); cam.y = lerp(cam.y, target.y, ease); cam.k = lerp(cam.k, target.k, ease);

      // los rayos crecen según el scroll
      graph.hubs.forEach((h, i) => {
        const r = reveal[i];
        (function walk(n) {
          const e = incoming.get(n.id);
          const want = r > e.threshold + .02 ? 1 : 0;
          if (want && !e.target) lightUp(e, 1);
          e.target = want;
          n.children.forEach(walk);
        })(h);
      });
      for (const e of tree) {
        if (REDUCED) e.grow = e.target;
        else e.grow = e.target ? Math.min(1, e.grow + dt / (e.b.type === 'hub' ? .38 : .26)) : Math.max(0, e.grow - dt / .2);
        const on = e.grow > .98 ? 1 : 0;
        e.b.pop = REDUCED ? on : on ? Math.min(1, e.b.pop + dt / .35) : Math.max(0, e.b.pop - dt / .2);
      }
      for (const e of crossE) {
        const ok = e.a.pop > .9 && e.b.pop > .9;
        const want = ok && (crossReveal > 0 || (hover && (hover === e.a || hover === e.b))) ? 1 : 0;
        if (want && !e.target) { regen(e); e.strike = .35; }
        e.target = want;
        e.grow = REDUCED ? want : want ? Math.min(1, e.grow + dt / .35) : Math.max(0, e.grow - dt / .3);
      }

      // tormenta: una descarga cada pocos segundos, con sus réplicas, que baja por la rama
      if (!REDUCED && t > nextAmbient && !document.hidden) {
        const live = tree.filter(e => e.grow > .99);
        if (live.length) { const e = live[Math.floor(Math.random() * live.length)]; strike(e); e.depth = 0; }
        nextAmbient = t + 2800 + Math.random() * 4000;
      }
      for (let i = queue.length - 1; i >= 0; i--) {
        if (queue[i].t > t) continue;
        const { e, power, restrike } = queue[i]; queue.splice(i, 1);
        lightUp(e, power);
        if (restrike) { strike(e, 60 + Math.random() * 40, power * .6, false); strike(e, 150 + Math.random() * 80, power * .4, false); }
        if (e.kind === 'tree' && power > .8) cascade(e, e.depth || 0);
      }
      for (const e of edges) {
        e.strike *= Math.pow(.015, dt);
        if (e.strike > .15 && t > e.regenAt) { regen(e); e.regenAt = t + 45 + Math.random() * 40; } // parpadeo
      }
      flash *= Math.pow(.003, dt);

      drawLandscape(t, dt);
      worldTransform();
      ctx.globalCompositeOperation = 'lighter';
      for (const e of crossE) drawBolt(e, hover && (hover === e.a || hover === e.b) ? 2.2 : crossReveal * .3);
      for (const e of tree) drawBolt(e, hover && !(e.a === hover || e.b === hover) ? .45 : 1);
      ctx.globalCompositeOperation = 'source-over';
      for (const n of graph.nodes) if (n.type !== 'root') drawNode(n);
      drawPhoto(t);
      drawLabels();
      if (alive) rafId = requestAnimationFrame(frame);
    }

    // ---------- interacción ----------
    function pick(sx, sy) {
      const [wx, wy] = toWorld(sx, sy);
      let best = null, bd = Infinity;
      for (const n of graph.nodes) {
        if (n.pop < .6) continue;
        const d = Math.hypot(n.x - wx, n.y - wy) * cam.k;
        const lim = n.type === 'root' ? PHOTO_R * cam.k + 6 : 20;
        if (d < lim && d < bd) { best = n; bd = d; }
      }
      return best;
    }
    function setHover(n) {
      if (n === hover) return;
      hover = n;
      hoverNear = new Set(n ? [n.id] : []);
      canvas.style.cursor = n ? 'pointer' : '';
      story.mark(n);
      if (!n) return;
      for (const e of edges) {
        if (e.a !== n && e.b !== n) continue;
        hoverNear.add(e.a.id); hoverNear.add(e.b.id);
        if (e.grow > .99) strike(e, Math.random() * 120, .8, false);
      }
    }
    const onMove = e => { if (e.pointerType === 'mouse') setHover(pick(e.clientX, e.clientY)); };
    const onLeave = () => setHover(null);
    const onClick = e => {
      const n = pick(e.clientX, e.clientY);
      if (n) { select(n); if (e.pointerType !== 'mouse') setHover(n); }
      else { selected = null; setHover(null); closePanel(); }
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);

    function select(n) {
      selected = n;
      for (const e of edges) if ((e.a === n || e.b === n) && e.grow > .99) strike(e, Math.random() * 100);
      openPanel(n);
    }
    function focusNode(n) {
      clearTimeout(focusTimer);
      if (n.type === 'root') { story.goTo(0); select(n); return; }
      if (n.pop < .9) {
        let h = n; while (h.parent && h.parent.type !== 'root') h = h.parent;
        story.goTo(graph.hubs.indexOf(h) + 1);
        focusTimer = setTimeout(() => { if (alive) select(n); }, 900);
      } else select(n);
    }

    addEventListener('resize', resize);
    resize();
    rafId = requestAnimationFrame(frame);
    return {
      focusNode,
      selectNode(n) { selected = n; openPanel(n); },
      hover: setHover,
      clearSelection() { selected = null; },
      destroy() {
        alive = false;
        cancelAnimationFrame(rafId);
        clearTimeout(focusTimer);
        removeEventListener('resize', resize);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerleave', onLeave);
        canvas.removeEventListener('click', onClick);
      },
    };
  }

  // ---------- capítulos de texto sobre el cielo ----------
  const story = {
    sections: [], tops: [], hubIndex: {}, bound: false,
    build(graph, P) {
      const t = T();
      const item = (n, sub) => `<li><button type="button" class="item" data-node="${esc(n.id)}"><b>${esc(n.label)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button></li>`;
      const projectItem = n => {
        const r = n.data.repo, sub = brief(r.description);
        return `<li><button type="button" class="item" data-node="${esc(n.id)}"><b>${esc(n.label)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button>${r.homepage ? `<a class="item-link" href="${esc(r.homepage)}" target="_blank" rel="noopener">↗ ${esc(bare(r.homepage))}</a>` : ''}</li>`;
      };
      const inline = list => `<ul class="inline">${list.map(n => item(n)).join('')}</ul>`;
      const extraCount = graph.repos.filter(r => r.extra).length;
      const body = {
        about: h => `<h2>${esc(t.branches.about)}</h2><p>${esc(P.bio)}</p>${inline(h.children.filter(c => c.id !== 'about:loc'))}`,
        projects: h => `<h2>${esc(t.branches.projects)}</h2><p>${esc(t.projectsCopy(graph.repos.length - extraCount, extraCount > 0))}</p>
          <ul class="items">${h.children.map(projectItem).join('')}</ul>`,
        langs: h => `<h2>${esc(t.branches.langs)}</h2><p>${esc(t.langsCopy)}</p>
          <ul class="items">${h.children.map(n => item(n, plural(n.data.count, t.projectWord[0], t.projectWord[1]))).join('')}</ul>`,
        skills: h => `<h2>${esc(t.branches.skills)}</h2><p>${esc(t.skillsCopy)}</p>
          ${h.children.map(s => `<h3>${esc(s.label)}</h3>${inline(s.children)}`).join('')}`,
        career: h => {
          const li = (P.links || []).find(l => /linkedin/i.test(l.label) && l.url);
          const liHtml = li ? `<a href="${esc(li.url)}" target="_blank" rel="noopener">LinkedIn</a>` : '';
          const sub = j => [j.org || j.school, j.period].filter(Boolean).join(', ');
          return `<h2>${esc(t.branches.career)}</h2><p>${t.careerCopy(liHtml)}</p>
            ${h.children.map(g => g.type === 'sub'
              ? `<h3>${esc(g.label)}</h3>${g.id === 'cg:cert' ? inline(g.children) : `<ul class="items">${g.children.map(n => item(n, sub(n.data.job))).join('')}</ul>`}`
              : '').join('')}`;
        },
        social: h => `<h2>${esc(t.branches.social)}</h2><p>${esc(t.socialCopy)}</p>
          <ul class="items">${h.children.map(n => `<li><a class="item" data-node="${esc(n.id)}" href="${esc(n.data.link.url)}" ${/^mailto:/.test(n.data.link.url) ? '' : 'target="_blank" rel="noopener"'}><b>${esc(n.label)}</b><span>${esc(bare(n.data.link.url))}</span></a></li>`).join('')}</ul>`,
      };
      const email = (P.links || []).find(l => /^mailto:/.test(l.url));
      const colophon = `<p class="colophon">${esc(t.colophon(new Date().getFullYear(), P.name, P.alias))}</p>`;
      const html = [`
        <section class="chapter intro" data-i="0" id="inicio"><div class="copy">
          <h1>${esc(P.name)}</h1>
          ${P.alias ? `<p class="alias">${esc(P.alias)}</p>` : ''}
          <p class="lede">${esc(t.introLede((P.location || 'Venezuela').split(',')[0]))}</p>
          <div class="actions">
            <a class="btn" href="#projects" data-jump="projects">${esc(t.viewProjects)}</a>
            <button class="btn quiet" type="button" data-cv>${esc(t.viewCV)}</button>
          </div>
        </div></section>`];
      graph.hubs.forEach((h, i) => html.push(`<section class="chapter" data-i="${i + 1}" data-branch="${h.branch}" id="${h.branch}"><div class="copy">${body[h.branch](h)}</div></section>`));
      html.push(`
        <section class="chapter final" data-i="${graph.hubs.length + 1}"><div class="copy">
          <h2>${esc(t.finalTitle)}</h2>
          <p>${esc(t.finalCopy)}</p>
          <div class="actions">
            ${email ? `<a class="btn" href="${esc(email.url)}">${esc(t.emailMe)}</a>` : ''}
            <button class="btn quiet" type="button" data-cv>${esc(t.viewCV)}</button>
          </div>
          ${P.video ? '' : colophon}
        </div></section>`);
      // al final, un vídeo de muestra en una ventana de terminal; el reproductor solo se carga al pulsarlo
      if (P.video) html.push(`
        <section class="chapter demo" data-i="${graph.hubs.length + 2}" id="sneak-peek"><div class="copy">
          <h2>Sneak peek</h2>
          <p>${esc(P.video.text)}</p>
          <div class="video-win">
            <div class="term-bar"><span class="term-path">play sneak-peek.mp4</span></div>
            <button type="button" class="video-play" data-video="${esc(P.video.id)}" aria-label="${esc(t.videoPlayLabel(P.video.title))}">
              <img src="https://i.ytimg.com/vi/${esc(P.video.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
              <span class="play">${esc(t.videoPlayBtn)}</span>
            </button>
          </div>
          <div class="actions"><a class="btn quiet" href="https://youtu.be/${esc(P.video.id)}" target="_blank" rel="noopener">${esc(t.watchOnYouTube)}</a></div>
          ${colophon}
        </div></section>`);
      $('#story').innerHTML = html.join('');
      this.sections = [...document.querySelectorAll('.chapter')];
      asCommands(this.sections);
      reveal(this.sections);
      this.hubIndex = Object.fromEntries(graph.hubs.map((h, i) => [h.branch, i + 1]));

      if (!this.bound) {
        this.bound = true;
        const root = $('#story');
        root.addEventListener('click', e => {
          const a = e.target.closest('[data-node]');
          if (a && a.tagName === 'BUTTON') { e.preventDefault(); scene.focusNode(GRAPH.byId.get(a.dataset.node)); }
          if (e.target.closest('[data-cv]')) setView('cv');
          const play = e.target.closest('[data-video]');
          if (play) {
            const f = document.createElement('iframe');
            f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(play.dataset.video)}?autoplay=1&rel=0`;
            f.title = play.getAttribute('aria-label').replace(/^.*?: /, '');
            f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            f.allowFullscreen = true;
            f.className = 'video-frame';
            play.replaceWith(f);
          }
        });
        // pasar el ratón por el texto ilumina su punto en la red
        root.addEventListener('pointerover', e => {
          const a = e.target.closest('[data-node]');
          if (a) scene.hover(GRAPH.byId.get(a.dataset.node));
        });
        root.addEventListener('pointerout', e => {
          const a = e.target.closest('[data-node]');
          if (a && !a.contains(e.relatedTarget)) scene.hover(null);
        });
      }
      this.measure();
    },
    mark(n) {
      document.querySelectorAll('.item.hot').forEach(x => x.classList.remove('hot'));
      if (n) document.querySelectorAll(`.item[data-node="${CSS.escape(n.id)}"]`).forEach(x => x.classList.add('hot'));
    },
    measure() { this.tops = this.sections.map(s => ({ top: s.offsetTop, h: s.offsetHeight })); },
    progress() {
      const c = scrollY + innerHeight * .5;
      let i = 0;
      while (i < this.tops.length - 1 && this.tops[i + 1].top <= c) i++;
      const s = this.tops[i] || { top: 0, h: 1 };
      return { u: i + clamp((c - s.top) / s.h), i };
    },
    goTo(i) {
      const s = this.tops[i];
      if (s) scrollTo({ top: s.top + (i === 0 ? 0 : s.h * .25), behavior: REDUCED ? 'auto' : 'smooth' });
    },
  };

  // ---------- títulos como comandos de terminal ----------
  function asCommands(sections) {
    const cmd = T().cmd;
    for (const sec of sections) {
      const h = sec.querySelector('h1, h2');
      if (!h) continue;
      const label = h.textContent;
      const text = sec.classList.contains('intro') ? label : sec.classList.contains('final') ? cmd.final : sec.classList.contains('demo') ? cmd.demo : cmd[sec.dataset.branch] || label;
      h.innerHTML = `<span class="sr">${esc(label)}</span><span aria-hidden="true"><span class="ps1">❯</span><span class="cmd">${esc(text)}</span><span class="caret"></span></span>`;
    }
  }
  // ---------- escritura de terminal ----------
  // el texto de un bloque se guarda, se vacía y vuelve a entrar carácter a carácter;
  // en la posición del cursor parpadea un dígito binario
  const pending = new Map();
  const typeTimers = new Set();
  const later = (fn, ms) => {
    const id = setTimeout(() => { typeTimers.delete(id); fn(); }, ms);
    typeTimers.add(id);
    return id;
  };
  function clearTyping() {
    for (const id of typeTimers) clearTimeout(id);
    typeTimers.clear();
    pending.clear();
  }
  // los textos nacen en binario: cada carácter aún no escrito es un 0 o un 1 que parpadea
  const toBits = t => t.replace(/\S/g, () => (Math.random() < .5 ? '0' : '1'));
  function prepType(el) {
    const nodes = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (walk.currentNode.nodeValue.trim()) nodes.push([walk.currentNode, walk.currentNode.nodeValue]);
    if (!nodes.length) return;
    nodes.forEach(([n, full]) => { n.nodeValue = toBits(full); });
    pending.set(el, nodes);
  }
  function type(el, seconds) {
    const nodes = pending.get(el);
    if (!nodes) return Promise.resolve();
    pending.delete(el);
    const total = nodes.reduce((sum, [, t]) => sum + t.length, 0);
    const cps = total / seconds;
    el.classList.add('typing');
    return new Promise(done => {
      const t0 = performance.now();
      // temporizadores y no fotogramas: el tecleo nunca se queda a medias con la pestaña en segundo plano
      (function step() {
        if (!el.isConnected) { done(); return; }
        const typedCount = Math.floor((performance.now() - t0) / 1000 * cps);
        let budget = typedCount;
        for (const [n, full] of nodes) {
          const k = clamp(budget, 0, full.length);
          n.nodeValue = full.slice(0, k) + toBits(full.slice(k));
          budget -= full.length;
        }
        if (typedCount < total) later(step, 30);
        else { nodes.forEach(([n, full]) => { n.nodeValue = full; }); el.classList.remove('typing'); done(); }
      })();
    });
  }
  // un capítulo: primero el comando del título, después el resto tecleado como código, en cascada
  async function typeChapter(sec) {
    if (sec.dataset.typed) return;
    sec.dataset.typed = '1';
    const cmd = sec.querySelector('.cmd');
    if (cmd) await type(cmd, clamp(cmd.dataset.len * .055, .35, .9));
    if (!sec.isConnected) return;
    sec.querySelectorAll('.tp').forEach((b, i) => {
      later(() => type(b, clamp(b.dataset.len / 160, .25, .9)), i * 110);
    });
  }

  // ---------- revelado al hacer scroll (GSAP ScrollTrigger) ----------
  // cada bloque entra de izquierda a derecha, de desenfocado a nítido, descubierto por un gradiente difuso,
  // y su texto se teclea al llegar
  function reveal(sections) {
    if (!window.gsap || !window.ScrollTrigger) return; // sin GSAP el texto se ve tal cual
    gsap.registerPlugin(ScrollTrigger);
    sections.forEach((sec, i) => {
      const parts = sec.querySelectorAll('.copy > h1, .copy > h2, .copy > p, .copy > h3, .copy > .actions, .copy > .inline > li, .copy > .items > li, .copy > .colophon, .copy > .video-win');
      parts.forEach(p => {
        p.classList.add('rv');
        if (p.matches('h1, h2, .video-win')) return;
        p.classList.add('tp');
        p.dataset.len = p.textContent.length;
        prepType(p);
      });
      const cmd = sec.querySelector('.cmd');
      if (cmd) { cmd.dataset.len = cmd.textContent.length; prepType(cmd); }
      const soft = CALM || innerWidth <= 760; // el filtro blur en ~80 elementos pesa demasiado en un móvil
      const from = { opacity: 0, x: CALM ? -28 : soft ? -60 : -110, filter: soft ? 'blur(0px)' : 'blur(16px)', '--m': '-35%' };
      const to = { opacity: 1, x: 0, filter: 'blur(0px)', '--m': '100%', ease: 'power3.out', stagger: .05 };
      if (i === 0) {
        gsap.fromTo(parts, from, { ...to, duration: 1.1, delay: .15 });
        later(() => typeChapter(sec), 250);
      } else {
        gsap.fromTo(parts, from, { ...to, scrollTrigger: { trigger: sec, start: 'top 92%', end: 'top 50%', scrub: .6 } });
        ScrollTrigger.create({ trigger: sec, start: 'top 78%', once: true, onEnter: () => typeChapter(sec) });
      }
    });
  }

  // ---------- panel de detalle ----------
  let scene, GRAPH, PROFILE, GH, activeNodeId = null;
  const PROFILES = { es: null, en: null };
  const panel = $('#panel'), body = panel.querySelector('.panel-body');

  // la barra del panel muestra el comando que lo abrió, como en una terminal
  const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function panelCommand(d) {
    if (d.type === 'root') return 'whoami';
    const dir = (T().cmd[d.branch] || './').replace('./', '~/');
    if (d.type === 'hub') return `ls ${dir}/`;
    if (d.type === 'sub') return `ls ${dir}/${slug(d.label)}/`;
    if (d.data.kind === 'link') return `open ${bare(d.data.link.url)}`;
    const folder = d.parent?.type === 'sub' ? `${slug(d.parent.label)}/` : '';
    return `cat ${dir}/${folder}${slug(d.label)}`;
  }
  let commandTimer = 0;
  function typeCommand(text) {
    const el = panel.querySelector('.term-path');
    clearTimeout(commandTimer);
    const t0 = performance.now(), dur = clamp(text.length * 18, 200, 600);
    (function step() {
      const k = Math.floor(clamp((performance.now() - t0) / dur) * text.length);
      el.textContent = text.slice(0, k) + toBits(text.slice(k));
      if (k < text.length) commandTimer = setTimeout(step, 28);
    })();
  }

  function openPanel(d) {
    activeNodeId = d.id;
    body.innerHTML = panelHTML(d);
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    body.querySelectorAll('button[data-node]').forEach(el => el.addEventListener('click', () => scene.focusNode(GRAPH.byId.get(el.dataset.node))));
    body.scrollTop = 0;
    typeCommand(panelCommand(d));
    // el contenido sale tecleado desde binario, en cascada rápida
    body.querySelectorAll(':scope > h2, :scope > p, :scope > dl, .items li').forEach((el, i) => {
      prepType(el);
      later(() => type(el, .3), 120 + i * 60);
    });
  }
  function closePanel() { activeNodeId = null; panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); scene?.clearSelection(); }
  panel.querySelector('.close').addEventListener('click', closePanel);
  addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

  const nodeList = list => `<ul class="items">${list.map(n => `<li><button type="button" class="item" data-node="${esc(n.id)}"><b>${esc(n.label)}</b></button></li>`).join('')}</ul>`;
  const linkBtn = (label, url, quiet) => `<a class="btn${quiet ? ' quiet' : ''}" href="${esc(url)}" ${/^mailto:/.test(url) ? '' : 'target="_blank" rel="noopener"'}>${esc(label)}</a>`;
  const facts = rows => `<dl class="facts">${rows.filter(r => r[1] !== '' && r[1] != null).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;

  function panelHTML(d) {
    const x = d.data, P = PROFILE, U = GH.user, t = T();
    const where = d.type === 'hub' ? t.branchHub : t.branches[d.branch];
    switch (x.kind) {
      case 'root':
        return `<img class="avatar" src="${esc(P.avatar || U.avatar_url)}" alt="">
          <h2>${esc(P.name)}</h2>
          <p>${esc(P.bio || U.bio)}</p>
          ${facts([[t.rootHandle, P.handle], [t.rootLoc, P.location], [t.rootProjects, GRAPH.repos.length], [t.rootSince, new Date(U.created_at).getFullYear()]])}
          <div class="actions">${(P.links || []).filter(l => /^mailto:/.test(l.url)).map(l => linkBtn(t.emailMe, l.url)).join('')}${linkBtn('GitHub', U.html_url || `https://github.com/${P.github}`, true)}</div>`;
      case 'hub':
      case 'group':
        return `<p class="branch">${esc(where)}</p><h2>${esc(d.label)}</h2>${nodeList(d.children)}`;
      case 'repo': {
        const r = x.repo;
        const skills = GRAPH.nodes.filter(n => n.data.kind === 'skill' && n.data.repos.includes(r.name));
        const code = r.url && /github\.com/.test(r.url);
        return `<p class="branch">${esc(t.projectLabel)}</p><h2>${esc(r.title)}</h2>
          ${r.description ? `<p>${esc(r.description)}</p>` : ''}
          ${facts([[t.langLabelFact, r.language || ''], [t.webLabel, r.homepage ? bare(r.homepage) : ''], [t.starsLabel, r.extra ? '' : r.stars], [t.updatedLabel, r.pushed_at ? ago(r.pushed_at) : ''], [t.topicsLabel, r.topics.join(', ')]])}
          ${skills.length ? `<p>${esc(t.skillsUsed)}</p>${nodeList(skills)}` : ''}
          <div class="actions">${r.homepage ? linkBtn(t.openItem(r.title), r.homepage) : ''}${code ? linkBtn(t.viewCode, r.url, !!r.homepage) : ''}</div>`;
      }
      case 'lang': {
        const rs = GRAPH.nodes.filter(n => n.data.kind === 'repo' && n.data.repo.language === x.lang);
        return `<p class="branch">${esc(t.langLabelFact)}</p><h2>${esc(x.lang)}</h2><p>${esc(t.langLead(x.count))}</p>${nodeList(rs)}`;
      }
      case 'skill': {
        const rs = x.repos.map(n => GRAPH.byId.get(`repo:${n}`));
        return `<p class="branch">${esc(t.skillBranch(x.group))}</p><h2>${esc(x.skill.name)}</h2>
          ${x.skill.note ? `<p>${esc(x.skill.note)}</p>` : ''}
          ${rs.length ? `<p>${esc(t.usedIn)}</p>${nodeList(rs)}` : `<p>${esc(t.exploringSkill)}</p>`}`;
      }
      case 'job': {
        const j = x.job;
        return `<p class="branch">${esc(x.cert ? t.certLabel : x.edu ? t.eduLabel : t.expLabel)}</p><h2>${esc(j.role || j.title)}</h2>
          ${facts([[t.whereLabel, j.org || j.school || ''], [t.whenLabel, j.period || ''], [t.placeLabel, j.place || '']])}
          ${j.description ? `<p>${esc(j.description)}</p>` : ''}
          ${j.url ? `<div class="actions">${linkBtn(t.moreInfo, j.url)}</div>` : ''}`;
      }
      case 'link':
        return `<p class="branch">${esc(t.contactLabel)}</p><h2>${esc(x.link.label)}</h2>
          <p>${esc(bare(x.link.url))}</p>
          <div class="actions">${linkBtn(/^mailto:/.test(x.link.url) ? t.sendEmail : t.openItem(x.link.label), x.link.url)}</div>`;
      default:
        return `<p class="branch">${esc(where)}</p><h2>${esc(x.title || d.label)}</h2><p>${esc(x.text || '')}</p>`;
    }
  }

  // ---------- vista CV ----------
  function renderCV(P, G, graph) {
    const U = G.user, t = T();
    const links = (P.links || []).filter(l => l.url);
    const rows = list => `<ul class="items">${list.map(j => `<li><div class="item"><b>${esc(j.role || j.title)}</b><span>${esc([j.org || j.school, j.period].filter(Boolean).join(', '))}${j.description ? `. ${esc(j.description)}` : ''}</span></div></li>`).join('')}</ul>`;
    $('#cv').innerHTML = `<div class="cv">
      <div class="cv-head">
        <img src="${esc(P.avatar || U.avatar_url)}" alt="${esc(t.photoAlt(P.name))}">
        <div><h1>${esc(P.name)}</h1>${P.alias ? `<p class="cv-alias">${esc(P.alias)}</p>` : ''}<p>${esc(t.headlineIn(P.headline, P.location || ''))}</p></div>
      </div>
      <ul class="cv-contact">${links.map(l => `<li><span>${esc(l.label)}</span> ${esc(bare(l.url))}</li>`).join('')}</ul>
      <div class="actions">
        <button class="btn" type="button" onclick="print()">${esc(t.printPdf)}</button>
        ${links.map(l => linkBtn(l.label, l.url, true)).join('')}
      </div>
      <h2>${esc(t.cvProfile)}</h2><p class="bio">${esc(P.bio)}</p>
      ${P.experience?.length ? `<h2>${esc(t.cvExperience)}</h2>${rows(P.experience)}` : ''}
      <h2>${esc(t.cvProjects)}</h2>
      <ul class="items">${graph.repos.map(r => {
        const href = r.homepage || r.url;
        const inner = `<b>${esc(r.title)}</b><span>${esc(brief(r.description, 200) || r.language || '')}</span>${href ? `<span class="cv-url">${esc(bare(href))}</span>` : ''}`;
        return `<li>${href ? `<a class="item" href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="item">${inner}</div>`}</li>`;
      }).join('')}</ul>
      ${P.skills?.length ? `<h2>${esc(t.cvSkills)}</h2><dl class="cv-skills">${P.skills.map(g => `<dt>${esc(g.group)}</dt><dd>${esc(g.items.map(s => s.name).join(', '))}</dd>`).join('')}</dl>` : ''}
      ${P.education?.length ? `<h2>${esc(t.cvEducation)}</h2>${rows(P.education)}` : ''}
      ${P.certifications?.length ? `<h2>${esc(t.cvCertifications)}</h2>${rows(P.certifications)}` : ''}
      <h2>${esc(t.cvInterests)}</h2><p>${esc((P.interests || []).join(', '))}</p>
    </div>`;
  }

  // ---------- idioma y vistas ----------
  function applyChrome() {
    const t = T();
    document.documentElement.lang = LANG;
    document.title = t.title;
    $('meta[name="description"]')?.setAttribute('content', t.metaDesc);
    $('meta[property="og:title"]')?.setAttribute('content', t.title);
    $('meta[property="og:description"]')?.setAttribute('content', t.metaDesc);
    const skip = $('.skip');
    if (skip) skip.textContent = t.skip;
    const nav = $('.nav');
    if (nav) {
      nav.setAttribute('aria-label', t.navLabel);
      const pLink = nav.querySelector('[data-jump="projects"]');
      const sLink = nav.querySelector('[data-jump="skills"]');
      const cLink = nav.querySelector('[data-jump="social"]');
      if (pLink) pLink.textContent = t.navProjects;
      if (sLink) sLink.textContent = t.navSkills;
      if (cLink) cLink.textContent = t.navContact;
    }
    const sw = $('.lang-switch');
    if (sw) {
      sw.setAttribute('aria-label', t.langLabel);
      sw.querySelectorAll('button[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === LANG)));
    }
    panel.querySelector('.close')?.setAttribute('aria-label', t.closePanel);
  }

  async function ensureProfile(lang) {
    if (!PROFILES.es) PROFILES.es = await getJSON('data/profile.json');
    if (lang === 'en' && !PROFILES.en) {
      const en = await getJSON('data/profile.en.json');
      PROFILES.en = {
        ...PROFILES.es,
        ...en,
        video: PROFILES.es.video ? { ...PROFILES.es.video, ...(en.video || {}) } : en.video,
      };
    }
    return PROFILES[lang] || PROFILES.es;
  }

  async function setLang(next) {
    next = next === 'en' ? 'en' : 'es';
    if (next === LANG) return;
    LANG = next;
    store.set(LANG_KEY, LANG);
    const sp = new URLSearchParams(location.search);
    if (sp.has('lang')) {
      sp.set('lang', LANG);
      const q = sp.toString();
      history.replaceState(null, '', `${location.pathname}${q ? `?${q}` : ''}${location.hash}`);
    }
    PROFILE = await ensureProfile(LANG);
    applyChrome();
    const prevNode = panel.classList.contains('open') ? activeNodeId : null;
    const savedY = scrollY;
    const inCV = document.body.classList.contains('cv-mode');
    clearTyping();
    window.ScrollTrigger?.getAll().forEach(st => st.kill());
    scene?.destroy();
    GRAPH = buildGraph(PROFILE, GH);
    layout(GRAPH);
    story.build(GRAPH, PROFILE);
    scene = createScene(GRAPH, PROFILE, GH);
    renderCV(PROFILE, GH, GRAPH);
    window.ScrollTrigger?.refresh();
    if (!inCV) {
      scrollTo(0, savedY);
      story.measure();
      story.sections.forEach(sec => {
        if (sec.getBoundingClientRect().top < innerHeight * .85) typeChapter(sec);
      });
    }
    if (prevNode && !inCV && GRAPH.byId.has(prevNode)) {
      scene.selectNode(GRAPH.byId.get(prevNode));
    } else {
      closePanel();
    }
  }

  let netScroll = 0;
  function setView(v) {
    const cv = v === 'cv';
    if (cv === document.body.classList.contains('cv-mode')) return;
    if (cv) netScroll = scrollY;
    $('#cv-toggle').setAttribute('aria-pressed', cv);
    document.body.classList.toggle('cv-mode', cv);
    $('#cv').hidden = !cv;
    closePanel();
    history.replaceState(null, '', `${location.pathname}${location.search}${cv ? '#cv' : ''}`);
    if (cv) scrollTo(0, 0);
    else { story.measure(); scrollTo(0, netScroll); }
  }
  function setupNav() {
    $('#cv-toggle').addEventListener('click', () => setView(document.body.classList.contains('cv-mode') ? 'net' : 'cv'));
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => { setLang(btn.dataset.lang).catch(console.error); });
    });
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-jump]');
      if (!a) return;
      e.preventDefault();
      setView('net');
      const i = story.hubIndex[a.dataset.jump];
      if (i) story.goTo(i);
    });
    $('#brand').addEventListener('click', e => { e.preventDefault(); setView('net'); story.goTo(0); });
    if (location.hash === '#cv') setView('cv');
  }

  // ---------- arranque ----------
  // ---------- arranque de terminal: cada línea nace en binario y se teclea ----------
  // usa temporizadores y no fotogramas, para no quedarse parada con la pestaña en segundo plano
  const boot = (() => {
    const el = $('#loader');
    let chain = Promise.resolve();
    return {
      start() { el.textContent = ''; el.classList.add('boot'); },
      line(text) {
        chain = chain.then(() => new Promise(done => {
          const row = document.createElement('div');
          row.className = 'boot-line';
          el.append(row);
          const t0 = performance.now(), dur = clamp(text.length * 12, 140, 340);
          (function step() {
            const k = Math.floor(clamp((performance.now() - t0) / dur) * text.length);
            row.textContent = `> ${text.slice(0, k)}${toBits(text.slice(k))}`;
            if (k < text.length) setTimeout(step, 28); else done();
          })();
        }));
      },
      // espera a que termine de teclear, pero nunca más de 3 s
      finished: () => Promise.race([chain, new Promise(r => setTimeout(r, 700))]),
    };
  })();

  async function main() {
    readTokens();
    applyChrome();
    boot.start();
    boot.line(T().bootStart);
    PROFILE = await ensureProfile(LANG);
    boot.line(T().bootReading(PROFILE.github));
    GH = await loadGitHub(PROFILE.github);
    $('#brand').innerHTML = `${esc(PROFILE.name)}${PROFILE.alias ? ` <span class="handle">${esc(PROFILE.alias)}</span>` : ''}`;
    GRAPH = buildGraph(PROFILE, GH);
    layout(GRAPH);
    story.build(GRAPH, PROFILE);
    scene = createScene(GRAPH, PROFILE, GH);
    renderCV(PROFILE, GH, GRAPH);
    setupNav();
    document.fonts?.ready.then(() => story.measure());
    const visible = GRAPH.repos.length;
    boot.line(T().bootFound(visible));
    boot.line(T().bootPower);
    await boot.finished();
    $('#loader').classList.add('gone');
    performance.mark?.('portafolio:listo'); // para medir cuánto tarda en aparecer la página
  }

  main().catch(err => {
    console.error(err);
    $('#loader').textContent = T().loadError(err.message.replace(/\.$/, ''));
  });
})();
