const PASS = process.env.ADMIN_PASSCODE || require('crypto').randomUUID();
const KEY = 'bagshop/products.json';
const blob = () => import('@vercel/blob');
async function readProducts() {
  const { list } = await blob();
  const { blobs } = await list({ prefix: KEY });
  const b = blobs.find(x => x.pathname === KEY);
  if (!b) return null;
  const r = await fetch(b.url + '?v=' + new Date(b.uploadedAt).getTime(), { cache: 'no-store' });
  return r.ok ? r.json() : null;
}
async function writeProducts(arr) {
  const { put } = await blob();
  await put(KEY, JSON.stringify(arr), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
}
async function putFile(name, buf, type) {
  const { put } = await blob();
  return put(name, buf, { access: 'public', addRandomSuffix: true, contentType: type });
}
module.exports = { PASS, readProducts, writeProducts, putFile };
