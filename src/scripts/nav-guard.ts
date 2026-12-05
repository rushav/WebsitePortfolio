/**
 * Keeps client-side navigation styled across deploys.
 *
 * The failure this prevents: GitHub Pages serves HTML with `max-age=600`, and
 * every deploy renames the hashed stylesheets (`_astro/BaseLayout.<hash>.css`)
 * and deletes the old ones. The client router fetches the next page with a
 * plain fetch(), so for up to ten minutes after a deploy it can be handed a
 * cached copy whose <link> points at a stylesheet that no longer exists. The
 * router waits for that preload, treats the 404 the same as a success, swaps
 * the head (dropping the current, working stylesheet) and the page renders
 * unstyled until a hard refresh.
 *
 *  1. Revalidate first: before the router's own loader runs, the next page is
 *     requested with `cache: 'no-cache'`. The server answers 304 when nothing
 *     changed (cheap) or sends the new HTML, and either way the HTTP cache now
 *     holds the current page, which the router's fetch then reads.
 *  2. Safety net: if a stylesheet on the swapped-in page still fails to load
 *     (e.g. a deploy landing mid-navigation), reload once. A reload revalidates
 *     the document, so it comes back with current asset URLs.
 */
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';

const RELOAD_KEY = 'nav-guard-reload';
const RELOAD_COOLDOWN_MS = 10_000; // never loop if the server itself is broken

document.addEventListener('astro:before-preparation', (e) => {
  const ev = e as TransitionBeforePreparationEvent;
  if (ev.formData || ev.to.origin !== location.origin) return;
  const load = ev.loader;
  ev.loader = async () => {
    try {
      await fetch(ev.to.href, { cache: 'no-cache', signal: ev.signal });
    } catch {
      /* offline or aborted: the router's own loader decides what happens */
    }
    await load();
  };
});

function recover() {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < RELOAD_COOLDOWN_MS) return;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    /* storage unavailable: still worth one reload */
  }
  location.reload();
}

document.addEventListener('astro:after-swap', () => {
  for (const link of document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')) {
    if (!link.sheet) link.addEventListener('error', recover, { once: true });
  }
});
