// Deploy this 10-line script on Cloudflare Workers (free) and set
// TELEGRAM_API_BASE=https://your-worker.workers.dev in Darkube Environment Variables.
export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.hostname = "api.telegram.org";
    const newReq = new Request(url.toString(), {
      method: request.method,
      headers: request.headers,
      body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined,
    });
    return fetch(newReq);
  },
};
