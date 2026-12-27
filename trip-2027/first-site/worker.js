import HTML from "./index.html";
const ADMIN_CODE = "__ADMIN_CODE__";
const NAMES = ["삼룡이", "오룡이", "육룡이"];
const IDS = ["mn","nt","tg","ts","ry"];
const PHOTOS = {"a-mn-10":"https://trvimg.r10s.jp/share/image_up/165726/LARGE/8ce3f51c035b8234c7465c52187611719d509fe3.47.9.26.3.jpg?fit=inside|1200:800","a-mn-2":"https://trvimg.r10s.jp/share/image_up/165726/LARGE/db0e71cc2b1e703fd6848dcf8d1caf5fd8b9093e.47.9.26.3.jpg?fit=inside|1200:800","a-mn-1":"https://trvimg.r10s.jp/share/image_up/165726/LARGE/068464704fa3e83f8f2c1f82715a783f40323133.47.9.26.3.jpg?fit=inside|1200:800","a-mn-0":"https://trvimg.r10s.jp/share/image_up/165726/LARGE/e36c318b186b9424e1dc73eb3d8fd91f663bf726.47.9.26.3.jpg?fit=inside|1200:800","a-mn-3":"https://trvimg.r10s.jp/share/image_up/165726/LARGE/ee11d2ffa0bd0f2445f355085402857bd4fd3dea.47.9.26.3.jpg?fit=inside|1200:800","a-nt-9":"https://trvimg.r10s.jp/share/image_up/888/LARGE/61bf0b93165237f645fa6c9cf418b594b4b71996.47.9.26.3.jpg?fit=inside|1200:800","a-nt-13":"https://trvimg.r10s.jp/share/image_up/888/LARGE/f5744546100cf4b53b11aa31e1b00d5095de2e25.47.9.26.3.jpg?fit=inside|1200:800","a-nt-2":"https://trvimg.r10s.jp/share/image_up/888/LARGE/caf791fc7fa9d5cfd928b2001b29030ca729698e.47.9.26.3.jpg?fit=inside|1200:800","a-nt-1":"https://trvimg.r10s.jp/share/image_up/888/LARGE/b4a555f607ac6097a34d32f7a17460c439b94236.47.9.26.3.jpg?fit=inside|1200:800","a-nt-16":"https://trvimg.r10s.jp/share/image_up/888/LARGE/e221685541e5931bf8785341b3b59c7b0c99d631.47.9.26.3.jpg?fit=inside|1200:800","a-tg-17":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQyNDMwNDEyMTc3MDk3ODU1Nw==/original/767b30b8-0d5d-49d2-8e33-0267faade04c.jpeg?im_w=1200","a-tg-1":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/f4915f47-5f6b-472e-8ad4-d9f6069f95be.jpeg?im_w=1200","a-tg-3":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/db95d246-32c7-473a-ad8e-ff34f83ec4a0.jpeg?im_w=1200","a-tg-0":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/663774af-19d8-421e-9316-f4256c745da5.jpeg?im_w=1200","a-tg-5":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/75c59bc4-b7a7-4b66-91d3-ebe87aa9d8d6.jpeg?im_w=1200","a-tg-6":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/fa1f137d-11b3-4ecd-85af-64c08446804a.jpeg?im_w=1200","a-tg-7":"https://a0.muscache.com/im/pictures/miso/Hosting-1424304121770978557/original/f834d6af-db5d-4320-822e-6e76942ac23f.jpeg?im_w=1200","a-tg-21":"https://a0.muscache.com/im/pictures/hosting/Hosting-1424304121770978557/original/9970db8c-3b6e-4a74-bd24-bd08e21d39bb.png?im_w=1200","a-ts-0":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ4MzkwMDIyMzU2MzYxMDk0MQ==/original/5bc3fe41-089e-457f-9fbe-88754c1c6049.jpeg?im_w=1200","a-ts-1":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ4MzkwMDIyMzU2MzYxMDk0MQ==/original/5b4d5eaf-e62c-41f2-a2c2-dd6e74a59e72.jpeg?im_w=1200","a-ts-2":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ4MzkwMDIyMzU2MzYxMDk0MQ==/original/5fd82fdf-f6ae-411e-92f6-23c5bb2ec46f.jpeg?im_w=1200","a-ts-3":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ4MzkwMDIyMzU2MzYxMDk0MQ==/original/90ca7e6e-4287-4403-bee1-aec8b4440b1d.jpeg?im_w=1200","a-ts-4":"https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ4MzkwMDIyMzU2MzYxMDk0MQ==/original/43aff5ce-863d-4cdf-8046-7ec45267223c.jpeg?im_w=1200","a-ry-11":"https://a0.muscache.com/im/pictures/6e1f5714-8b0e-451a-956d-2052b1be7577.jpg?im_w=1200","a-ry-10":"https://a0.muscache.com/im/pictures/8479b734-c4ac-4571-997f-5e4a0e7add2a.jpg?im_w=1200","a-ry-1":"https://a0.muscache.com/im/pictures/24519e6e-63ce-49e7-b6a6-66a41f65f2dc.jpg?im_w=1200","a-ry-4":"https://a0.muscache.com/im/pictures/6925bea3-e021-4f85-810e-2198af4b44b4.jpg?im_w=1200","a-ry-28":"https://a0.muscache.com/im/pictures/9250ef00-da34-4a8d-ac9b-3773f7634911.jpg?im_w=1200","a-ry-29":"https://a0.muscache.com/im/pictures/b55be8e1-38cf-46c8-a43e-a94ba0eec6d9.jpg?im_w=1200","a-ry-0":"https://a0.muscache.com/im/pictures/hosting/Hosting-27211161/original/9bd5403b-5ca8-4105-a428-d4190b50bfc1.png?im_w=1200"};
const PAGES = {
  "/": ["도쿄 선발대 숙소 투표", "13일에 묵을 숙소를 골라 주세요. 선발대 일정도 볼 수 있습니다."],
  "/admin": ["선발대 투표 결과", "관리자 화면입니다."]
};

function json(data, status) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

async function photo(url, env, ctx) {
  const id = url.pathname.slice(5);
  if (!Object.prototype.hasOwnProperty.call(PHOTOS, id)) return new Response("not found", { status: 404 });
  const cache = caches.default;
  const key = new Request(url.origin + "/img/" + id);
  const hit = await cache.match(key);
  if (hit) return hit;
  const db = env.DB;
  await db.prepare("CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, type TEXT, data BLOB)").run();
  const row = await db.prepare("SELECT type, data FROM photos WHERE id = ?").bind(id).first();
  let body, type;
  if (row && row.data) {
    body = new Uint8Array(row.data); type = row.type || "image/jpeg";
  } else {
    const r = await fetch(PHOTOS[id], { headers: { "Accept": "image/jpeg,image/*" } });
    if (!r.ok) return new Response("photo unavailable", { status: 502, headers: { "cache-control": "no-store" } });
    type = r.headers.get("content-type") || "image/jpeg";
    body = new Uint8Array(await r.arrayBuffer());
    if (body.byteLength < 1900000) await db.prepare("INSERT OR REPLACE INTO photos (id, type, data) VALUES (?, ?, ?)").bind(id, type, body).run();
  }
  const res = new Response(body, { headers: { "content-type": type, "cache-control": "public, max-age=2592000, immutable" } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

function sameCode(a, b) {
  if (typeof a !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function api(request, env, url) {
  const db = env.DB, path = url.pathname;
  if (path === "/api/vote" && request.method === "GET") {
    const n = url.searchParams.get("name") || "";
    if (NAMES.indexOf(n) < 0) return json({ error: "이름을 먼저 눌러 주세요" }, 400);
    const row = await db.prepare("SELECT 1 AS x FROM fvotes WHERE name = ?").bind(n).first();
    return json({ voted: !!row });
  }
  let b = {};
  if (request.method === "POST") { try { b = await request.json(); } catch (e) { return json({ error: "잘못된 요청입니다" }, 400); } }
  if (!b || typeof b !== "object") return json({ error: "잘못된 요청입니다" }, 400);
  if (path === "/api/vote" && request.method === "POST") {
    if (NAMES.indexOf(b.name) < 0) return json({ error: "이름을 먼저 눌러 주세요" }, 400);
    if (b.depart !== "yes" && b.depart !== "no") return json({ error: "출발일을 골라 주세요" }, 400);
    if (IDS.indexOf(b.first) < 0) return json({ error: "1순위 숙소를 골라 주세요" }, 400);
    const second = IDS.indexOf(b.second) >= 0 && b.second !== b.first ? b.second : "";
    const memo = typeof b.memo === "string" ? b.memo.slice(0, 300) : "";
    const put = await db.prepare("INSERT INTO fvotes (name, depart, first, second, memo, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(name) DO NOTHING").bind(b.name, b.depart, b.first, second, memo, new Date().toISOString()).run();
    if (!put.meta || !put.meta.changes) return json({ error: "이미 제출하였습니다. 바꾸려면 관리자에게 말씀해 주세요." }, 409);
    return json({ ok: true });
  }
  if (path === "/api/admin" && request.method === "POST") {
    const since = new Date(Date.now() - 600000).toISOString();
    const fails = await db.prepare("SELECT COUNT(*) AS n FROM fails WHERE at > ?").bind(since).first();
    if (fails.n >= 10) return json({ error: "코드를 여러 번 틀렸습니다. 10분 뒤에 다시 해 주세요" }, 429);
    if (!sameCode(b.code, ADMIN_CODE)) {
      await db.prepare("INSERT INTO fails (at) VALUES (?)").bind(new Date().toISOString()).run();
      return json({ error: "관리자 코드가 맞지 않습니다" }, 403);
    }
    if (b.action === "clear") await db.prepare("DELETE FROM fvotes WHERE name = ?").bind(String(b.name || "")).run();
    const r = await db.prepare("SELECT name, depart, first, second, memo, updated_at FROM fvotes ORDER BY updated_at").all();
    return json({ names: NAMES, votes: r.results || [] });
  }
  return json({ error: "없는 주소입니다" }, 404);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.indexOf("/img/") === 0) {
      try { return await photo(url, env, ctx); } catch (e) { return new Response("photo error", { status: 502 }); }
    }
    if (url.pathname.indexOf("/api/") === 0) {
      try { return await api(request, env, url); } catch (e) { return json({ error: "서버 오류가 났습니다. 잠시 뒤 다시 시도해 주세요" }, 500); }
    }
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    if (path === "/plan") return Response.redirect(url.origin + "/#plan", 302);
    const p = PAGES[path];
    if (!p) return Response.redirect(url.origin + "/", 302);
    const og = "https://kumgu-tokyo.pages.dev/img/s1";
    const page = HTML.split("__TITLE__").join(p[0]).split("__DESC__").join(p[1]).split("__OG__").join(og);
    return new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-robots-tag": "noindex" } });
  }
};
