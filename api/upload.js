const { PASS, put } = require('./_lib');
module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return res.status(405).end();
    const b = req.body || {};
    if (b.pass !== PASS) return res.status(401).json({ error: 'wrong passcode' });
    const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(b.data || '');
    if (!m) return res.status(400).json({ error: 'bad image' });
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length > 3.5 * 1024 * 1024) return res.status(413).json({ error: 'too large' });
    const r = await put('bagshop/photos/p.' + m[1].replace('jpeg', 'jpg'), buf, { access: 'public', addRandomSuffix: true, contentType: 'image/' + m[1] });
    res.status(200).json({ url: r.url });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
