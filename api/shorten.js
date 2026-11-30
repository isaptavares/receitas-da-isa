export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const targetUrl = req.query?.url || req.body?.url;
  if (!targetUrl || typeof targetUrl !== 'string') {
    return res.status(400).json({ error: 'Missing url parameter' });
  }

  // 1. TinyURL
  try {
    const tinyRes = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(targetUrl)}`);
    if (tinyRes.ok) {
      const short = (await tinyRes.text()).trim();
      if (short.startsWith('http')) {
        return res.status(200).json({ shortUrl: short });
      }
    }
  } catch (e) {}

  // 2. Fallback: is.gd
  try {
    const isgdRes = await fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(targetUrl)}`);
    if (isgdRes.ok) {
      const short = (await isgdRes.text()).trim();
      if (short.startsWith('http')) {
        return res.status(200).json({ shortUrl: short });
      }
    }
  } catch (e) {}

  return res.status(502).json({ error: 'Could not shorten URL' });
}
