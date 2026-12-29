// Passes sign-in and token renewal through this site, for networks where Google addresses are blocked.
const HOSTS = { id: 'identitytoolkit.googleapis.com', token: 'securetoken.googleapis.com' };
export function onRequest({ request }) {
  const url = new URL(request.url);
  const [, , which, ...rest] = url.pathname.split('/');
  if (!Object.hasOwn(HOSTS, which)) return new Response('Not found', { status: 404 });
  url.protocol = 'https:';
  url.hostname = HOSTS[which];
  url.port = '';
  url.pathname = '/' + rest.join('/');
  return fetch(new Request(url, request), { redirect: 'manual' });
}
