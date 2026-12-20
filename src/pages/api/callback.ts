// Step 2 of the CMS login: trade GitHub's code for a token and hand it to the CMS window.
import type { APIRoute } from 'astro';
export const prerender = false;

const page = (status: 'success' | 'error', content: object, origin: string) => `<!doctype html><html><body><script>
(function () {
  var msg = 'authorization:github:${status}:' + ${JSON.stringify(JSON.stringify(content))};
  function receive(e) {
    if (e.origin !== ${JSON.stringify(origin)}) return;
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:github', ${JSON.stringify(origin)});
})();
</script></body></html>`;

export const GET: APIRoute = async ({ url, cookies }) => {
  const html = (status: 'success' | 'error', content: object) =>
    new Response(page(status, content, url.origin), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = cookies.get('cms_oauth_state')?.value;
  cookies.delete('cms_oauth_state', { path: '/api' });
  if (!code || !state || state !== expected) return html('error', { message: 'Login expired, please try again.' });

  const env = (k: string) => import.meta.env[k] ?? process.env[k];
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: env('GITHUB_CLIENT_ID'), client_secret: env('GITHUB_CLIENT_SECRET'), code }),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!data.access_token) return html('error', { message: data.error_description ?? 'GitHub login failed.' });
  return html('success', { token: data.access_token, provider: 'github' });
};
