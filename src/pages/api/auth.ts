// Step 1 of the CMS login: send the user to GitHub to authorize.
import type { APIRoute } from 'astro';
export const prerender = false;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  const clientId = import.meta.env.GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID;
  if (!clientId) return new Response('GITHUB_CLIENT_ID is not set in Vercel.', { status: 500 });
  const state = crypto.randomUUID();
  cookies.set('cms_oauth_state', state, { httpOnly: true, secure: true, sameSite: 'lax', path: '/api', maxAge: 600 });
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: new URL('/api/callback', url.origin).href,
    scope: 'repo,user',
    state,
  });
  return redirect(`https://github.com/login/oauth/authorize?${params}`);
};
