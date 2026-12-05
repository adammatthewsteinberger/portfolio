/**
 * Host-based routing for the Cloudflare Worker (see worker-entry.ts).
 *
 * The same rules exist in next.config.ts for `next start` and tests, but the
 * OpenNext router does not honour host-conditioned rewrites or regex sources,
 * so the Worker applies them before handing the request to Next. Pure and
 * unit-tested; nothing here touches the runtime.
 */
/** The canonical host of the main site; the chat has its own, CHAT_HOST. */
export const SITE_HOST = 'vibewithadam.matthewsteinberger.com';
export const CHAT_HOST = 'chatwithadam.matthewsteinberger.com';

/** The develop-branch preview: same app, second Worker, its own site/chat pair. */
export const PREVIEW_SITE_HOST = 'preview.vibewithadam.matthewsteinberger.com';
export const PREVIEW_CHAT_HOST = 'preview.chatwithadam.matthewsteinberger.com';

/** Each site host and the chat host that belongs with it. */
export const HOST_PAIRS: { site: string; chat: string }[] = [
  { site: SITE_HOST, chat: CHAT_HOST },
  { site: PREVIEW_SITE_HOST, chat: PREVIEW_CHAT_HOST },
];

/**
 * Deprecated hosts, each permanently forwarded (path and query preserved).
 * hire.adam.* was the site's home until 2026-08-28; chat.adam.* was the chat's.
 */
export const LEGACY_HOSTS: Record<string, string> = {
  'hire.adam.matthewsteinberger.com': SITE_HOST,
  'www.hire.adam.matthewsteinberger.com': SITE_HOST,
  'chat.adam.matthewsteinberger.com': CHAT_HOST,
  'matthewsteinberger.com': SITE_HOST,
  'www.matthewsteinberger.com': SITE_HOST,
  [`www.${SITE_HOST}`]: SITE_HOST,
};

export type HostRoute =
  | { kind: 'redirect'; location: string; status: 301 | 308 }
  | { kind: 'rewrite'; pathname: string }
  | { kind: 'pass' };

/** Paths on the chat host that must keep serving there (assets, API, files). */
const CHAT_PASSTHROUGH = /^\/(api\/|_next\/|.*\.[a-zA-Z0-9]+$)/;

/**
 * @param url  the request URL
 * @param hostHeader  the incoming Host header, authoritative on Workers (behind
 *   `wrangler dev` and some proxies `url.hostname` names the listener and the site goes unnamed)
 */
export function routeByHost(url: URL, hostHeader?: string | null): HostRoute {
  const host = (hostHeader ?? url.hostname).split(':')[0].toLowerCase();
  const path = url.pathname;

  const target = LEGACY_HOSTS[host];
  if (target) {
    // /chat on the old chat host is the new chat root, so skip the second hop.
    const newPath = target === CHAT_HOST && path === '/chat' ? '/' : path;
    return { kind: 'redirect', status: 301, location: `https://${target}${newPath}${url.search}` };
  }

  const pair = HOST_PAIRS.find((p) => p.site === host || p.chat === host);
  if (!pair) return { kind: 'pass' };

  if (host === pair.chat) {
    if (path === '/') return { kind: 'rewrite', pathname: '/chat' };
    if (path === '/chat') return { kind: 'redirect', status: 308, location: `https://${pair.chat}/` };
    if (CHAT_PASSTHROUGH.test(path)) return { kind: 'pass' };
    return { kind: 'redirect', status: 308, location: `https://${pair.site}${path}${url.search}` };
  }

  if (path === '/chat') {
    return { kind: 'redirect', status: 308, location: `https://${pair.chat}/` };
  }

  return { kind: 'pass' };
}
