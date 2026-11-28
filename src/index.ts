import { links } from "./links";

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const key = url.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    const target = links[key];
    if (target) return Response.redirect(target, 302);
    return new Response(`No short link for /${key}`, {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
