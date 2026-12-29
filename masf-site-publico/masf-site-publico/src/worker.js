// Worker da MASF: serve o site e salva pedidos do formulário no Neon.
// A DATABASE_URL é um Secret configurado no Cloudflare (Settings > Variables and Secrets).
// NUNCA coloque a DATABASE_URL neste código nem no GitHub.
async function salvarPedido(request, env) {
  if (!env.DATABASE_URL) return Response.json({ ok: false, error: "DATABASE_URL não configurada" }, { status: 500 });
  let d;
  try { d = await request.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const name = String(d.name || "").trim().slice(0, 200);
  const contact = String(d.contact || "").trim().slice(0, 200);
  if (!name || !contact) return Response.json({ ok: false, error: "nome e contato obrigatórios" }, { status: 400 });
  const host = new URL(env.DATABASE_URL).host;
  const query = `INSERT INTO quote_requests (name, contact, service, city, event_date, participants, estimate, message)
                 VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`;
  const params = [name, contact, String(d.service || ""), String(d.city || ""),
    d.event_date || null, parseInt(d.participants) || null,
    String(d.estimate || ""), String(d.message || "")];
  const res = await fetch(`https://${host}/sql`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Neon-Connection-String": env.DATABASE_URL },
    body: JSON.stringify({ query, params })
  });
  if (!res.ok) return Response.json({ ok: false, error: "falha ao salvar" }, { status: 502 });
  return Response.json({ ok: true });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/quotes" && request.method === "POST") return salvarPedido(request, env);
    return env.ASSETS.fetch(request);
  }
};
