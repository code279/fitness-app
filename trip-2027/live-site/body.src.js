const ADMIN_CODE = "__ADMIN_CODE__", TRIP_KEY = "__TRIP_KEY__";
const NAMES = ["일룡이", "이룡이", "삼룡이", "사룡이", "오룡이", "육룡이"];
const PAGES = { "/": ["도쿄 여행, 오늘 일정", "당일 일정과 길, 식당을 여섯 명이 함께 봅니다."], "/prep": ["도쿄 여행, 여행 전 준비", "할 일, 비짓재팬웹 등록, 앱 설치, 공항 오가는 길입니다."], "/admin": ["관리자", "관리자 화면입니다."] };
const KEEP = ["오룡이", "육룡이"]; /* 가계부는 이 두 사람만, 비밀번호로 엽니다 */
const ID = /^[a-z0-9]{1,12}$/;
function json(d, s) { return new Response(JSON.stringify(d), { status: s || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } }); }
function same(a, b) { if (typeof a !== "string" || a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
async function init(db) {
  await db.batch(["CREATE TABLE IF NOT EXISTS go_done (id TEXT PRIMARY KEY, by TEXT, at TEXT)", "CREATE TABLE IF NOT EXISTS go_pick (meal TEXT, name TEXT, place TEXT, PRIMARY KEY (meal, name, place))", "CREATE TABLE IF NOT EXISTS go_fix (meal TEXT PRIMARY KEY, place TEXT, by TEXT)", "CREATE TABLE IF NOT EXISTS go_set (k TEXT PRIMARY KEY, v TEXT)", "CREATE TABLE IF NOT EXISTS fails (at TEXT)", "CREATE TABLE IF NOT EXISTS go_money (id TEXT PRIMARY KEY, name TEXT, kind TEXT, wallet TEXT, amount INTEGER, yen INTEGER, wallet2 TEXT, amount2 INTEGER, cat TEXT, memo TEXT, at TEXT, how TEXT, saved TEXT)", "CREATE TABLE IF NOT EXISTS go_pin (name TEXT PRIMARY KEY, salt TEXT, hash TEXT)", "CREATE TABLE IF NOT EXISTS go_pinfail (name TEXT, at TEXT)"].map(s => db.prepare(s)));
}
async function state(db) {
  const [a, b, c, d] = await db.batch(["SELECT id, by, at FROM go_done", "SELECT meal, name, place FROM go_pick ORDER BY rowid", "SELECT meal, place FROM go_fix", "SELECT k, v FROM go_set"].map(s => db.prepare(s)));
  const o = { done: {}, picks: b.results, fix: {}, set: {} };
  a.results.forEach(x => { o.done[x.id] = { by: x.by, at: x.at }; }); c.results.forEach(x => { o.fix[x.meal] = x.place; }); d.results.forEach(x => { o.set[x.k] = x.v; });
  return o;
}
const WAL = ["krw", "card", "cash"], CATS = ["식사", "교통", "간식", "쇼핑", "입장료", "숙소", "기타"], COL = "id, name, kind, wallet, amount, yen, wallet2, amount2, cat, memo, at, how";
const whole = (n, min) => Number.isInteger(n) && n >= min && n <= 999999999;
async function mac(t) { const e = new TextEncoder(), k = await crypto.subtle.importKey("raw", e.encode(ADMIN_CODE + "|" + TRIP_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", k, e.encode(t)))).map(x => x.toString(16).padStart(2, "0")).join(""); }
async function setPin(db, name, pin) {
  if (KEEP.indexOf(name) < 0 || !/^\d{6}$/.test(pin || "")) return null;
  const salt = crypto.randomUUID(), hash = await mac("pin|" + name + "|" + salt + "|" + pin);
  await db.batch([db.prepare("INSERT OR REPLACE INTO go_pin (name, salt, hash) VALUES (?, ?, ?)").bind(name, salt, hash), db.prepare("DELETE FROM go_pinfail WHERE name = ?").bind(name)]);
  return mac("tok|" + name + "|" + hash);
}
async function login(db, b) {
  if (KEEP.indexOf(b.name) < 0) return json({ error: "볼 수 없는 화면입니다" }, 403);
  const f = await db.prepare("SELECT COUNT(*) AS n FROM go_pinfail WHERE name = ? AND at > ?").bind(b.name, new Date(Date.now() - 600000).toISOString()).first();
  if (f.n >= 5) return json({ error: "여러 번 틀렸습니다. 10분 뒤에 다시 해 주세요" }, 429);
  const p = await db.prepare("SELECT salt, hash FROM go_pin WHERE name = ?").bind(b.name).first();
  if (!p || !same(await mac("pin|" + b.name + "|" + p.salt + "|" + String(b.pin || "")), p.hash)) { await db.prepare("INSERT INTO go_pinfail (name, at) VALUES (?, ?)").bind(b.name, new Date().toISOString()).run(); return json({ error: "비밀번호가 맞지 않습니다" }, 422); }
  await db.prepare("DELETE FROM go_pinfail WHERE name = ?").bind(b.name).run();
  return json({ token: await mac("tok|" + b.name + "|" + p.hash) });
}
async function signed(db, b) {
  const p = KEEP.indexOf(b.name) < 0 ? null : await db.prepare("SELECT hash FROM go_pin WHERE name = ?").bind(b.name).first();
  return !!p && same(b.token, await mac("tok|" + b.name + "|" + p.hash));
}
/* 가계부: 이름마다 자기 것만 고치고, 두 사람은 서로의 내역을 볼 수 있습니다 */
async function money(db, b) {
  if (!(await signed(db, b))) return json({ error: "비밀번호를 넣어 주세요" }, 403);
  const x = b.item || {};
  if (b.op === "save") {
    const mv = x.kind === "move";
    if (!ID.test(x.id || "") || ["in", "out", "move"].indexOf(x.kind) < 0 || WAL.indexOf(x.wallet) < 0 || !whole(x.amount, 1) || !whole(x.yen || 0, 0) || !/^20\d\d-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d$/.test(x.at || "")) return json({ error: "금액과 날짜를 확인해 주세요" }, 400);
    if (mv && (WAL.indexOf(x.wallet2) < 0 || x.wallet2 === x.wallet || !whole(x.amount2, 1))) return json({ error: "들어온 지갑과 금액을 확인해 주세요" }, 400);
    await db.prepare("INSERT INTO go_money (" + COL + ", saved) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, wallet=excluded.wallet, amount=excluded.amount, yen=excluded.yen, wallet2=excluded.wallet2, amount2=excluded.amount2, cat=excluded.cat, memo=excluded.memo, at=excluded.at, how=excluded.how, saved=excluded.saved WHERE go_money.name = excluded.name")
      .bind(x.id, b.name, x.kind, x.wallet, x.amount, x.wallet === "krw" && x.kind === "out" ? x.yen || 0 : 0, mv ? x.wallet2 : "", mv ? x.amount2 : 0, x.kind === "out" ? (CATS.indexOf(x.cat) < 0 ? "기타" : x.cat) : "", String(x.memo || "").slice(0, 80), x.at, String(x.how || "").slice(0, 8), new Date().toISOString()).run();
  } else if (b.op === "del") { if (!ID.test(x.id || "")) return json({ error: "잘못된 요청입니다" }, 400); await db.prepare("DELETE FROM go_money WHERE id = ? AND name = ?").bind(x.id, b.name).run(); }
  else if (b.op !== "list") return json({ error: "잘못된 요청입니다" }, 400);
  const [a, c, d] = await db.batch([db.prepare("SELECT " + COL + " FROM go_money WHERE name = ? ORDER BY at DESC").bind(b.name), db.prepare("SELECT " + COL + " FROM go_money WHERE name <> ? ORDER BY at DESC").bind(b.name), db.prepare("SELECT v FROM go_set WHERE k = 'rate'")]);
  return json({ items: a.results, mate: c.results, rate: d.results.length ? +d.results[0].v : 0 });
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
    if (b.action === "save" && b.set) for (const k of ["notice", "h13", "h14", "n13", "n14"]) await db.prepare("INSERT OR REPLACE INTO go_set (k, v) VALUES (?, ?)").bind(k, String(b.set[k] || "").trim().slice(0, 600)).run();
    if (b.action === "save" && b.set && +b.set.rate >= 300 && +b.set.rate <= 3000) await db.prepare("INSERT OR REPLACE INTO go_set (k, v) VALUES ('rate', ?)").bind(String(+b.set.rate)).run();
    if (b.action === "reset") await db.batch(["go_done WHERE id NOT LIKE 'r%'", "go_pick WHERE meal <> 'todo'", "go_fix"].map(t => db.prepare("DELETE FROM " + t)));
    if (b.action === "pin" && !(await setPin(db, b.name, b.pin))) return json({ error: "숫자 여섯 자리로 넣어 주세요" }, 400);
    return json(Object.assign(await state(db), { money: (await db.prepare("SELECT " + COL + " FROM go_money ORDER BY at DESC").all()).results }));
  }
  if (!same(b.k, TRIP_KEY)) return json({ error: "단톡방에 있는 링크로 다시 들어와 주세요" }, 401);
  if (path === "/api/state") return json(await state(db));
  if (path === "/api/login") return login(db, b);
  if (path === "/api/pin") { if (!(await signed(db, b))) return json({ error: "비밀번호를 넣어 주세요" }, 403); const t = await setPin(db, b.name, b.pin); return t ? json({ token: t }) : json({ error: "숫자 여섯 자리로 넣어 주세요" }, 400); }
  if (path === "/api/money") return money(db, b);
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
