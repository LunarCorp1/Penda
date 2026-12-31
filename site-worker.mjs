/**
 * Worker for Freebuff Sites hosting.
 * Serves the static Astro build (dist/) and shows the branded 404 page for
 * missing addresses.
 */
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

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
