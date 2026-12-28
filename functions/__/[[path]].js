// Serves Firebase's sign-in pages from this site's own address, so Google sign-in shows it.
export function onRequest({ request }) {
  const url = new URL(request.url);
  url.protocol = 'https:';
  url.hostname = 'trainwithj.firebaseapp.com';
  url.port = '';
  return fetch(new Request(url, request), { redirect: 'manual' });
}
