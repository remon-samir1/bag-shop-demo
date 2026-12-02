const { list, put } = require('@vercel/blob');
const PASS = process.env.ADMIN_PASSCODE || 'bagshop2026';
const KEY = 'bagshop/products.json';
async function readProducts() {
  const { blobs } = await list({ prefix: KEY });
  const b = blobs.find(x => x.pathname === KEY);
  if (!b) return null;
  const r = await fetch(b.url + '?v=' + new Date(b.uploadedAt).getTime(), { cache: 'no-store' });
  return r.ok ? r.json() : null;
}
async function writeProducts(arr) {
  await put(KEY, JSON.stringify(arr), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
}
module.exports = { PASS, readProducts, writeProducts, put };
