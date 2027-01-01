// Estimates macros from a meal photo. Secrets live in Cloudflare settings, never in the app.
// Env: AI_API_KEY, ALLOWED_EMAILS (comma separated), optional AI_BASE_URL and AI_MODEL (OpenAI-compatible).
const FB_KEY = 'AIzaSyBCszcWSxQp6MpqGraFpchV0hbNvSU_Ap4';
const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
export async function onRequestPost({ request, env }) {
  if (!env.AI_API_KEY || !env.ALLOWED_EMAILS) return out({ error: 'Photo estimate is not set up yet (AI_API_KEY and ALLOWED_EMAILS in Cloudflare).' }, 503);
  try {
    const { image, token, note } = await request.json();
    const who = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + FB_KEY, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Referer: new URL(request.url).origin + '/' }, body: JSON.stringify({ idToken: token }) });
    const u = (await who.json()).users?.[0];
    const allow = env.ALLOWED_EMAILS.toLowerCase().split(',').map(x => x.trim());
    if (!u?.email || !u.emailVerified && !u.providerUserInfo?.some(p => p.providerId === 'password') || !allow.includes(u.email.toLowerCase())) return out({ error: 'This account may not use photo estimates.' }, 403);
    if (typeof image !== 'string' || !image.startsWith('data:image/') || image.length > 2e6) return out({ error: 'Photo is missing or too large.' }, 400);
    const prompt = 'Estimate the food in this photo. Reply with JSON only: {"items":[{"name":"","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0}]}. Values are for the portion shown. Include cooking fat. Count countable items and start the name with the count, for example "5 eggs"; grams and values are the total for all of them. If there is no food, return an empty list.' + (note ? ' The eater says: ' + String(note).slice(0, 200) : '');
    const r = await fetch((env.AI_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1') + '/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.AI_API_KEY },
      body: JSON.stringify({ model: env.AI_MODEL || 'qwen-vl-max', max_tokens: 1000, messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: image } }, { type: 'text', text: prompt }] }] }) });
    const j = await r.json();
    if (!r.ok) return out({ error: 'AI service said: ' + (j.error?.message || r.status) }, 502);
    const t = j.choices[0].message.content;
    return out(JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)));
  } catch (e) { return out({ error: 'Estimate failed. Try again.' }, 500); }
}
