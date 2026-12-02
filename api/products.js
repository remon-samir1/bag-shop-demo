const { PASS, readProducts, writeProducts } = require('./_lib');
module.exports = async (req, res) => {
  try {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'GET') return res.status(200).json(await readProducts());
    if (req.method === 'POST') {
      const b = req.body || {};
      if (b.pass !== PASS) return res.status(401).json({ error: 'wrong passcode' });
      if (b.check) return res.status(200).json({ ok: true });
      if (!Array.isArray(b.products)) return res.status(400).json({ error: 'bad data' });
      await writeProducts(b.products);
      return res.status(200).json({ ok: true });
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
