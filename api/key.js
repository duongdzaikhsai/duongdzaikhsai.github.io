const ALLOWED_HOST = "daiduong.baby";
// luôn cho phép: localhost, 127.0.0.1, mạng LAN, và link preview *.vercel.app
const LOCAL_RE = /^(localhost|127\.0\.0\.1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|[^.]+\.vercel\.app)$/;

function hostOf(u) {
  try { return new URL(u).hostname.toLowerCase(); } catch (e) { return ""; }
}
function okHost(h) {
  return !!h && (h === ALLOWED_HOST || h.endsWith("." + ALLOWED_HOST) || LOCAL_RE.test(h));
}

module.exports = (req, res) => {
  const ok = okHost(hostOf(req.headers.referer || "")) || okHost(hostOf(req.headers.origin || ""));

  if (!ok) {
    res.status(403).json({ error: "forbidden" });
    return;
  }

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    k: "1HMVliIOu0Ek/q7GV3a6n1o3gQSjE8P5KdKKbVEMIb0=",
    n: "yHMMxc9GvEmTbYgo"
  });
};
