const ADMIN_CODE = "__ADMIN_CODE__", TRIP_KEY = "__TRIP_KEY__";
const NAMES = ["일룡이", "이룡이", "삼룡이", "사룡이", "오룡이", "육룡이"];
const PAGES = { "/": ["도쿄 여행, 오늘 일정", "당일 일정과 길, 식당을 여섯 명이 함께 봅니다."], "/prep": ["도쿄 여행, 출발 전 준비와 교통편", "앱 설치, 공항 오가는 길, 택시, 지하철 패스 설명입니다."], "/admin": ["관리자", "관리자 화면입니다."] };
const ID = /^[a-z0-9]{1,12}$/;
function json(d, s) { return new Response(JSON.stringify(d), { status: s || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } }); }
function same(a, b) { if (typeof a !== "string" || a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
async function init(db) {
  await db.batch(["CREATE TABLE IF NOT EXISTS go_done (id TEXT PRIMARY KEY, by TEXT, at TEXT)", "CREATE TABLE IF NOT EXISTS go_pick (meal TEXT, name TEXT, place TEXT, PRIMARY KEY (meal, name, place))", "CREATE TABLE IF NOT EXISTS go_fix (meal TEXT PRIMARY KEY, place TEXT, by TEXT)", "CREATE TABLE IF NOT EXISTS go_set (k TEXT PRIMARY KEY, v TEXT)", "CREATE TABLE IF NOT EXISTS fails (at TEXT)"].map(s => db.prepare(s)));
}
async function state(db) {
  const [a, b, c, d] = await db.batch(["SELECT id, by, at FROM go_done", "SELECT meal, name, place FROM go_pick ORDER BY rowid", "SELECT meal, place FROM go_fix", "SELECT k, v FROM go_set"].map(s => db.prepare(s)));
  const o = { done: {}, picks: b.results, fix: {}, set: {} };
  a.results.forEach(x => { o.done[x.id] = { by: x.by, at: x.at }; }); c.results.forEach(x => { o.fix[x.meal] = x.place; }); d.results.forEach(x => { o.set[x.k] = x.v; });
  return o;
}
async function api(request, env, path) {
  const db = env.DB;
  if (request.method !== "POST") return json({ error: "없는 주소입니다" }, 404);
  let b; try { b = await request.json(); } catch (e) { b = null; }
  if (!b || typeof b !== "object") return json({ error: "잘못된 요청입니다" }, 400);
  if (path === "/api/admin") {
    const f = await db.prepare("SELECT COUNT(*) AS n FROM fails WHERE at > ?").bind(new Date(Date.now() - 600000).toISOString()).first();
    if (f.n >= 10) return json({ error: "코드를 여러 번 틀렸습니다. 10분 뒤에 다시 해 주세요" }, 429);
    if (!same(b.code, ADMIN_CODE)) { await db.prepare("INSERT INTO fails (at) VALUES (?)").bind(new Date().toISOString()).run(); return json({ error: "관리자 코드가 맞지 않습니다" }, 403); }
    if (b.action === "save" && b.set) for (const k of ["notice", "h13", "h14"]) await db.prepare("INSERT OR REPLACE INTO go_set (k, v) VALUES (?, ?)").bind(k, String(b.set[k] || "").trim().slice(0, 200)).run();
    if (b.action === "reset") await db.batch(["go_done", "go_pick", "go_fix"].map(t => db.prepare("DELETE FROM " + t)));
    return json(await state(db));
  }
  if (!same(b.k, TRIP_KEY)) return json({ error: "단톡방에 있는 링크로 다시 들어와 주세요" }, 401);
  if (path === "/api/state") return json(await state(db));
  if (path === "/api/act") {
    if (NAMES.indexOf(b.name) < 0 || !ID.test(b.id || "")) return json({ error: "이름을 먼저 눌러 주세요" }, 400);
    const pl = b.place || "";
    if (["pick", "fix"].indexOf(b.type) >= 0 && !ID.test(pl)) return json({ error: "식당을 다시 골라 주세요" }, 400);
    if (b.type === "done") await db.prepare("INSERT OR IGNORE INTO go_done (id, by, at) VALUES (?, ?, ?)").bind(b.id, b.name, new Date().toISOString()).run();
    else if (b.type === "undo") await db.prepare("DELETE FROM go_done WHERE id = ?").bind(b.id).run();
    else if (b.type === "pick") { const r = await db.prepare("DELETE FROM go_pick WHERE meal = ? AND name = ? AND place = ?").bind(b.id, b.name, pl).run(); if (!r.meta.changes) await db.prepare("INSERT INTO go_pick (meal, name, place) VALUES (?, ?, ?)").bind(b.id, b.name, pl).run(); }
    else if (b.type === "fix") await db.prepare("INSERT OR REPLACE INTO go_fix (meal, place, by) VALUES (?, ?, ?)").bind(b.id, pl, b.name).run();
    else if (b.type === "unfix") await db.prepare("DELETE FROM go_fix WHERE meal = ?").bind(b.id).run();
    else return json({ error: "잘못된 요청입니다" }, 400);
    return json(await state(db));
  }
  return json({ error: "없는 주소입니다" }, 404);
}
let ready = false;
export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    if (path.indexOf("/api/") === 0) { try { if (!ready) { await init(env.DB); ready = true; } return await api(request, env, path); } catch (e) { return json({ error: "서버 오류가 났습니다. 잠시 뒤 다시 눌러 주세요" }, 500); } }
    const p = PAGES[path]; if (!p) return Response.redirect(url.origin + "/", 302);
    return new Response(HTML.split("__TITLE__").join(p[0]).split("__DESC__").join(p[1]), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-robots-tag": "noindex", "referrer-policy": "strict-origin-when-cross-origin" } });
  }
};
