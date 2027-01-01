/* ==========================================================================
   Modern Developer Portfolio — Interactive Logic
   ========================================================================== */

const PROJECTS = [
  {
    id: 'pulsedb-studio',
    index: '01',
    title: 'PulseDB Studio',
    category: 'Full-Stack',
    year: '2026',
    role: 'Lead Engineer & Architect',
    stack: 'TypeScript · Go · Postgres · WS',
    scope: 'Commercial SaaS',
    repoUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    image: 'assets/project-ledger.jpg',
    imageAlt: 'PulseDB Studio analytics interface on a laptop over travertine stone',
    tagline:
      'Real-time PostgreSQL query workbench and visual execution-plan inspector built to render 50k+ rows smoothly in the browser.',
    challenge:
      'Engineering teams debugging slow production queries had to bounce between psql terminals, raw JSON explain outputs, and sluggish Electron GUIs that froze whenever result sets exceeded a few thousand rows.',
    approach:
      'Paired a bounded Go streaming worker pool with a zero-GC WebSocket framing protocol on the backend, and a canvas-backed virtualized grid in TypeScript on the client. Query plans render as interactive DAG nodes with hotspot highlights.',
    outcomes: [
      { stat: '88ms', label: 'p95 query round-trip latency' },
      { stat: '60fps', label: 'Scroll perf on 50k-row grids' },
      { stat: '45k+', label: 'Monthly active developers' }
    ],
    filename: 'stream_pool.go',
    codeCaption: 'Bounded worker pool streaming PostgreSQL rows directly over a buffered WebSocket channel with context cancellation.',
    code: `func (p *Pool) StreamQuery(ctx context.Context, sql string, out chan<- []byte) error {
  ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
  defer cancel()

  rows, err := p.db.Query(ctx, sql)
  if err != nil {
    return fmt.Errorf("execute query: %w", err)
  }
  defer rows.Close()

  buf := make([]byte, 0, 16<<10)
  for rows.Next() {
    frame, err := encodeRowJSON(buf[:0], rows)
    if err != nil {
      return err
    }
    select {
    case out <- append([]byte(nil), frame...):
    case <-ctx.Done():
      return ctx.Err()
    }
  }
  return rows.Err()
}`
  },
  {
    id: 'edgeflow-cdn',
    index: '02',
    title: 'EdgeFlow CDN',
    category: 'Systems',
    year: '2025',
    role: 'Systems Engineer',
    stack: 'Rust · HTTP/3 · Redis · Docker',
    scope: 'Production Infra',
    repoUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    image: 'assets/project-pavilion.jpg',
    imageAlt: 'Coastal concrete pavilion symbolizing resilient distributed edge architecture',
    tagline:
      'Multi-region HTTP/3 reverse proxy and on-the-fly AVIF/WebP optimizer serving 1.2B monthly asset requests.',
    challenge:
      'A growing media platform suffered 350ms+ cold-start image resizes and uneven cache hit ratios across Asia-Pacific and European POPs, driving up origin egress costs every quarter.',
    approach:
      'Replaced a Node.js resize microservice with a memory-safe Rust edge proxy using consistent-hash cache keys, stale-while-revalidate headers, and request coalescing so duplicate cold misses hit origin exactly once.',
    outcomes: [
      { stat: '36ms', label: 'Global p95 edge TTFB' },
      { stat: '97.4%', label: 'Sustained cache hit ratio' },
      { stat: '-58%', label: 'Origin egress bill reduction' }
    ],
    filename: 'coalesce.rs',
    codeCaption: 'Singleflight request coalescing prevents thundering-herd origin fetches on simultaneous cache misses.',
    code: `pub async fn fetch_or_coalesce(&self, key: CacheKey) -> Result<Bytes, ProxyErr> {
    if let Some(hit) = self.l1.get(&key).await {
        return Ok(hit);
    }

    let flight = self.inflight.entry(key.clone())
        .or_insert_with(|| Arc::new(Notify::new()));

    let res = self.origin.transform_and_fetch(&key).await?;
    self.l1.insert(key.clone(), res.clone(), TTL_7D).await;
    flight.notify_waiters();
    self.inflight.remove(&key);
    Ok(res)
}`
  },
  {
    id: 'tattva-ui',
    index: '03',
    title: 'Tattva UI',
    category: 'Open Source',
    year: '2025',
    role: 'Creator & Maintainer',
    stack: 'TypeScript · CSS Vars · WAI-ARIA',
    scope: 'MIT · 2.4k ★',
    repoUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    image: 'assets/project-foundry.jpg',
    imageAlt: 'Structured tactile swatches and typographic grid sheets representing Tattva UI tokens',
    tagline:
      'Zero-dependency accessible UI primitives and CSS custom-property token engine with full keyboard and screen-reader parity.',
    challenge:
      'Most React component libraries ship heavy runtime CSS-in-JS layers or lock styling behind rigid opinions, inflating bundles and complicating multi-brand theming.',
    approach:
      'Built composable state-machine hooks decoupled from markup and styled solely with native CSS custom properties. Automated Playwright focus-trap and ARIA assertions run on every pull request.',
    outcomes: [
      { stat: '3.8kB', label: 'Gzipped core runtime' },
      { stat: '2.4k', label: 'GitHub stars (MIT)' },
      { stat: '34', label: 'WCAG AA primitives' }
    ],
    filename: 'useRovingFocus.ts',
    codeCaption: 'Lightweight roving tabindex hook keeping keyboard navigation responsive across toolbars and menus.',
    code: `export function useRovingFocus(items: HTMLElement[], activeIndex: number) {
  return (event: KeyboardEvent) => {
    const dir = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;

    if (!dir || items.length === 0) return;
    event.preventDefault();

    const next = (activeIndex + dir + items.length) % items.length;
    items[activeIndex]?.setAttribute('tabindex', '-1');
    items[next]?.setAttribute('tabindex', '0');
    items[next]?.focus();
  };
}`
  },
  {
    id: 'drift-cli',
    index: '04',
    title: 'Drift CLI & Companion',
    category: 'Open Source',
    year: '2024',
    role: 'Creator',
    stack: 'Go · SQLite · gRPC · SwiftUI',
    scope: 'Apache-2.0 · 1.8k ★',
    repoUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    image: 'assets/project-solis.jpg',
    imageAlt: 'Minimalist smartphone on fluted limestone running the Drift companion interface',
    tagline:
      'Local-first deep-work session daemon and terminal focus timer backed by embedded SQLite and a calm companion app.',
    challenge:
      'Cloud productivity apps required accounts, telemetry, and constant tab-switching—pulling developers straight out of terminal flow state.',
    approach:
      'Engineered a single-binary Go daemon exposing a Unix socket and lightweight gRPC sync channel. Session history stays in local SQLite WAL mode with zero cloud lock-in.',
    outcomes: [
      { stat: '1.8k', label: 'GitHub stars' },
      { stat: '6.2MB', label: 'Static binary footprint' },
      { stat: '0ms', label: 'Offline startup latency' }
    ],
    filename: 'session_store.sql',
    codeCaption: 'Embedded SQLite WAL schema optimized for append-only focus sessions and fast weekly rollups.',
    code: `PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;

CREATE TABLE IF NOT EXISTS sessions (
  id          TEXT PRIMARY KEY,
  project     TEXT NOT NULL,
  started_at  INTEGER NOT NULL,
  ended_at    INTEGER,
  focused_sec INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_sessions_started
  ON sessions (started_at DESC);`
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeaderScroll();
  initMobileMenu();
  initFilters();
  initCaseStudyModal();
  initCommandPalette();
  initContributionGrid();
  initCopyEmail();
  initContactForm();
  initScrollReveal();
  initLiveClock();
});

/* Theme Switcher */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('dev-portfolio-theme');
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  toggle?.addEventListener('click', toggleTheme);
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('dev-portfolio-theme', next);
}

/* Sticky Header & Active Section */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 12);
    const pos = window.scrollY + 140;
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Mobile Menu */
function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const close = () => {
    menu?.classList.remove('open');
    btn?.setAttribute('aria-expanded', 'false');
  };
  btn?.addEventListener('click', () => {
    const open = menu?.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(Boolean(open)));
  });
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) close();
  });
}

/* Category Filter */
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      cards.forEach((card) => {
        const show = cat === 'All' || card.getAttribute('data-category') === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

/* Case Study Modal with Tabs */
let openModalById = () => {};

function initCaseStudyModal() {
  const backdrop = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const tabOverview = document.getElementById('tab-overview');
  const tabCode = document.getElementById('tab-code');
  const panelOverview = document.getElementById('panel-overview');
  const panelCode = document.getElementById('panel-code');
  const copyCodeBtn = document.getElementById('copy-code-btn');

  let activeIdx = 0;
  let lastFocused = null;

  const setTab = (which) => {
    const isCode = which === 'code';
    tabOverview.classList.toggle('active', !isCode);
    tabOverview.setAttribute('aria-selected', String(!isCode));
    tabCode.classList.toggle('active', isCode);
    tabCode.setAttribute('aria-selected', String(isCode));
    panelOverview.hidden = isCode;
    panelCode.hidden = !isCode;
  };

  tabOverview?.addEventListener('click', () => setTab('overview'));
  tabCode?.addEventListener('click', () => setTab('code'));

  const render = (idx) => {
    const p = PROJECTS[idx];
    if (!p) return;
    activeIdx = idx;

    document.getElementById('modal-kicker').textContent = `${p.index} — ${p.category} · ${p.year}`;
    const img = document.getElementById('modal-image');
    img.src = p.image;
    img.alt = p.imageAlt;

    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-tagline').textContent = p.tagline;
    document.getElementById('modal-role').textContent = p.role;
    document.getElementById('modal-year').textContent = p.year;
    document.getElementById('modal-stack').textContent = p.stack;
    document.getElementById('modal-scope').textContent = p.scope;
    document.getElementById('modal-challenge').textContent = p.challenge;
    document.getElementById('modal-approach').textContent = p.approach;
    document.getElementById('code-filename').textContent = p.filename;
    document.getElementById('code-content').textContent = p.code;
    document.getElementById('code-caption').textContent = p.codeCaption;

    document.getElementById('modal-outcomes').innerHTML = p.outcomes
      .map((o) => `<div><div class="outcome-stat">${o.stat}</div><div class="outcome-label">${o.label}</div></div>`)
      .join('');

    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    prevBtn.textContent = `← ${prev.title}`;
    nextBtn.textContent = `${next.title} →`;

    setTab('overview');
    backdrop?.querySelector('.modal-dialog')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  openModalById = (id) => {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return;
    lastFocused = document.activeElement;
    render(idx);
    backdrop?.classList.add('open');
    backdrop?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    backdrop?.classList.remove('open');
    backdrop?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocused?.focus();
  };

  document.querySelectorAll('[data-project-id]').forEach((el) => {
    el.addEventListener('click', () => openModalById(el.getAttribute('data-project-id')));
  });

  copyCodeBtn?.addEventListener('click', async () => {
    const code = document.getElementById('code-content')?.textContent || '';
    try {
      await navigator.clipboard.writeText(code);
    } catch {}
    const orig = copyCodeBtn.textContent;
    copyCodeBtn.textContent = 'Copied';
    setTimeout(() => (copyCodeBtn.textContent = orig), 1800);
  });

  closeBtn?.addEventListener('click', closeModal);
  prevBtn?.addEventListener('click', () => render((activeIdx - 1 + PROJECTS.length) % PROJECTS.length));
  nextBtn?.addEventListener('click', () => render((activeIdx + 1) % PROJECTS.length));
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!backdrop?.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') render((activeIdx - 1 + PROJECTS.length) % PROJECTS.length);
    if (e.key === 'ArrowRight') render((activeIdx + 1) % PROJECTS.length);
  });
}

/* Command Palette (⌘K / Ctrl+K) */
function initCommandPalette() {
  const trigger = document.getElementById('cmdk-trigger');
  const backdrop = document.getElementById('cmdk-backdrop');
  const input = document.getElementById('cmdk-input');
  const list = document.getElementById('cmdk-list');

  const items = [
    ...PROJECTS.map((p) => ({
      label: p.title,
      group: 'Project',
      action: () => openModalById(p.id)
    })),
    { label: 'Jump to Projects', group: 'Section', action: () => (location.hash = '#projects') },
    { label: 'Jump to Technical Stack', group: 'Section', action: () => (location.hash = '#stack') },
    { label: 'Jump to Experience', group: 'Section', action: () => (location.hash = '#experience') },
    { label: 'Jump to Writing', group: 'Section', action: () => (location.hash = '#writing') },
    { label: 'Jump to Contact', group: 'Section', action: () => (location.hash = '#contact') },
    { label: 'Toggle Light / Dark Theme', group: 'Action', action: toggleTheme },
    {
      label: 'Copy Email Address',
      group: 'Action',
      action: () => document.getElementById('copy-email-btn')?.click()
    }
  ];

  const close = () => {
    backdrop?.classList.remove('open');
    backdrop?.setAttribute('aria-hidden', 'true');
    input.value = '';
  };

  const renderList = (query = '') => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
    list.innerHTML = filtered.length
      ? filtered
          .map(
            (item, idx) =>
              `<button type="button" class="cmdk-item" data-cmd-idx="${items.indexOf(item)}" role="option" ${idx === 0 ? 'aria-selected="true"' : ''}>
                <span>${item.label}</span>
                <span class="cmdk-group">${item.group}</span>
              </button>`
          )
          .join('')
      : `<div style="padding: 1rem; font-size: 0.875rem; color: var(--text-muted);">No matching commands.</div>`;

    list.querySelectorAll('.cmdk-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cmd-idx'));
        close();
        items[idx]?.action();
      });
    });
  };

  const open = () => {
    backdrop?.classList.add('open');
    backdrop?.setAttribute('aria-hidden', 'false');
    renderList('');
    setTimeout(() => input?.focus(), 30);
  };

  trigger?.addEventListener('click', open);
  input?.addEventListener('input', () => renderList(input.value));
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop?.classList.contains('open')) close();
      else open();
    } else if (e.key === 'Escape' && backdrop?.classList.contains('open')) {
      close();
    }
  });
}

/* Deterministic 52-Week Contribution Heatmap */
function initContributionGrid() {
  const grid = document.getElementById('contrib-grid');
  if (!grid) return;
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const cells = [];
  for (let i = 0; i < 52 * 7; i++) {
    const r = rand();
    const weekend = i % 7 === 0 || i % 7 === 6;
    let lvl = 0;
    if (r > (weekend ? 0.58 : 0.25)) lvl = 1;
    if (r > (weekend ? 0.78 : 0.48)) lvl = 2;
    if (r > (weekend ? 0.90 : 0.72)) lvl = 3;
    if (r > 0.91) lvl = 4;
    cells.push(`<span class="contrib-cell lvl-${lvl}" title="${lvl * 3} commits"></span>`);
  }
  grid.innerHTML = cells.join('');
}

/* Copy Email */
function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  const emailEl = document.getElementById('contact-email');
  if (!btn || !emailEl) return;

  btn.addEventListener('click', async () => {
    const email = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const orig = btn.textContent;
    btn.textContent = 'Copied';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 2200);
  });
}

/* Contact Form Validation */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('input-name');
    const email = document.getElementById('input-email');
    const msg = document.getElementById('input-message');
    const eName = document.getElementById('error-name');
    const eEmail = document.getElementById('error-email');
    const eMsg = document.getElementById('error-message');

    [eName, eEmail, eMsg].forEach((el) => (el.textContent = ''));
    let ok = true;

    if (name.value.trim().length < 2) {
      eName.textContent = 'Please enter your name.';
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      eEmail.textContent = 'Please enter a valid email address.';
      ok = false;
    }
    if (msg.value.trim().length < 10) {
      eMsg.textContent = 'Please share a short note (at least 10 characters).';
      ok = false;
    }
    if (!ok) return;

    const first = name.value.trim().split(' ')[0];
    status.textContent = `Thanks, ${first}. Your message was captured in this local preview — wire this form handler to Resend, Formspree, or an API route for live delivery.`;
    status.classList.add('visible');
    form.reset();
  });
}

/* Scroll Reveal */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  targets.forEach((el) => obs.observe(el));
}

/* Live Local Time */
function initLiveClock() {
  const el = document.getElementById('local-time');
  if (!el) return;
  const tick = () => {
    const t = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
    el.textContent = `Bengaluru · ${t} IST`;
  };
  tick();
  setInterval(tick, 30000);
}
