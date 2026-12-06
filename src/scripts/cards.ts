/**
 * Project card motion.
 *
 * Fine pointers (desktop): the media box tilts toward the cursor (max 2°)
 * and, if the card carries a `[data-card-loop]` video, the muted loop plays
 * in place of the cover while hovered; leaving returns to the cover.
 *
 * Touch (no hover): the loop autoplays muted and inline while the card's
 * media box is at least 60% in view, and pauses when it leaves.
 *
 * Under prefers-reduced-motion or Save-Data no loop ever plays: the cover
 * stays. Hover listeners are delegated at the document level and the
 * observer re-binds on every `astro:page-load`, so both survive
 * view-transition page swaps. CSS handles the lift, cover scale, arrow nudge
 * (`.pc:hover`) and the crossfade (`.pc.is-playing`).
 */
const TILT = 2; // degrees
const IN_VIEW = 0.6; // share of the media box that must be visible to autoplay on touch

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const coverOnly = () => reduce() || saveData();

const play = (v: HTMLVideoElement | null) => {
  if (v && !coverOnly()) v.play().catch(() => {});
};

/* ---------- Hover (fine pointers) ---------- */

let active: HTMLElement | null = null;
let media: HTMLElement | null = null;
let raf = 0;
let lastX = 0;
let lastY = 0;

function applyTilt() {
  raf = 0;
  if (!active || !media) return;
  const r = active.getBoundingClientRect();
  const rx = (lastX - r.left) / r.width - 0.5;
  const ry = (lastY - r.top) / r.height - 0.5;
  media.style.transform = `perspective(800px) rotateX(${(-ry * TILT * 2).toFixed(2)}deg) rotateY(${(rx * TILT * 2).toFixed(2)}deg) translateY(-2px)`;
}

function enter(card: HTMLElement) {
  active = card;
  media = card.querySelector<HTMLElement>('[data-card-media]');
  play(card.querySelector<HTMLVideoElement>('[data-card-loop]'));
}

function leave() {
  if (!active) return;
  const v = active.querySelector<HTMLVideoElement>('[data-card-loop]');
  if (v) v.pause();
  if (media) media.style.transform = '';
  active = null;
  media = null;
}

function initHover() {
  document.addEventListener('pointerover', (e) => {
    const card = (e.target as Element).closest<HTMLElement>('[data-card]');
    if (card === active) return;
    leave();
    if (card) enter(card);
  });
  document.addEventListener('pointerout', (e) => {
    if (!active) return;
    const to = e.relatedTarget as Element | null;
    if (!to || !active.contains(to)) leave();
  });
  document.addEventListener(
    'pointermove',
    (e) => {
      if (!active || reduce()) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(applyTilt);
    },
    { passive: true },
  );
  document.addEventListener('astro:before-swap', leave);
}

/* ---------- Scroll-in autoplay (touch) ---------- */

let io: IntersectionObserver | null = null;

function bindInView() {
  io?.disconnect();
  io = null;
  if (coverOnly()) return;
  const boxes = Array.from(document.querySelectorAll<HTMLElement>('[data-card]'))
    .filter((c) => c.querySelector('[data-card-loop]'))
    .map((c) => c.querySelector<HTMLElement>('[data-card-media]'))
    .filter((m): m is HTMLElement => !!m);
  if (boxes.length === 0) return;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target.querySelector<HTMLVideoElement>('[data-card-loop]');
        if (!v) continue;
        if (e.isIntersecting && e.intersectionRatio >= IN_VIEW) play(v);
        else v.pause();
      }
    },
    { threshold: [0, IN_VIEW] },
  );
  for (const b of boxes) io.observe(b);
}

function initInView() {
  document.addEventListener('astro:page-load', bindInView);
  document.addEventListener('astro:before-swap', () => {
    io?.disconnect();
    io = null;
    for (const v of document.querySelectorAll<HTMLVideoElement>('[data-card-loop]')) v.pause();
  });
}

/* ---------- Shared ---------- */

function initCards() {
  // Hides the hover hint under Save-Data. The client router replaces <html>'s
  // attributes on every swap, so set it again after each one.
  const mark = () => {
    if (saveData()) document.documentElement.classList.add('save-data');
  };
  mark();
  document.addEventListener('astro:after-swap', mark);

  // Crossfade the loop in only once it is actually rendering frames.
  const flag = (on: boolean) => (e: Event) => {
    const v = e.target as HTMLElement;
    if (v.matches?.('[data-card-loop]')) v.closest('[data-card]')?.classList.toggle('is-playing', on);
  };
  document.addEventListener('playing', flag(true), true);
  document.addEventListener('pause', flag(false), true);

  if (fine()) initHover();
  else initInView();
}

initCards();
