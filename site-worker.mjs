/**
 * Worker for Freebuff Sites hosting.
 * Serves the static Astro build (dist/) and shows the branded 404 page for
 * missing addresses. Turns directory redirects (307) into permanent 301s.
 */
export default {
  async fetch(request, env) {
    // Permanent redirect for directory URLs without a trailing slash.
    if (request.method === 'GET' || request.method === 'HEAD') {
      const url = new URL(request.url);
      const lastSegment = url.pathname.split('/').pop() ?? '';
      if (!url.pathname.endsWith('/') && !lastSegment.includes('.')) {
        url.pathname = `${url.pathname}/`;
        return new Response(null, {
          status: 301,
          headers: { location: `${url.pathname}${url.search}` },
        });
      }
    }

    const response = await env.ASSETS.fetch(request);

    if (request.method === 'GET' && (response.status === 307 || response.status === 308)) {
      const location = response.headers.get('location');
      if (location) {
        const url = new URL(request.url);
        const target = new URL(location, url);
        const wantSlash = `${url.pathname.replace(/\/+$/, '')}/`;
        if (target.origin === url.origin && target.pathname === wantSlash) {
          return new Response(null, {
            status: 301,
            headers: { location: `${target.pathname}${target.search}` },
          });
        }
      }
    }

    if (response.status === 404 && request.method === 'GET') {
      const url = new URL(request.url);
      url.pathname = '/404.html';
      url.search = '';
      const notFound = await env.ASSETS.fetch(new Request(url.toString(), { method: 'GET' }));
      if (notFound.ok) {
        return new Response(notFound.body, {
          status: 404,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        });
      }
    }

    return response;
  },
};
