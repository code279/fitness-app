import HTML from "./index.html";

const ADMIN_CODE = "__ADMIN_CODE__";
const NAMES = ["일룡이", "이룡이", "삼룡이", "사룡이", "오룡이", "육룡이"];
const IDS = ["hs", "ph", "az", "tb", "rg", "rp", "ov"];
const PHOTOS = {"hs1": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/7f4c8086-220b-4010-ad95-469a9be4e158.jpeg?im_w=720", "hs2": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/d27a1a0a-3823-4fd2-96c1-46f293f7a2be.jpeg?im_w=720", "hs3": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/076aac73-3fb0-4ac7-95ef-1712176716e1.jpeg?im_w=720", "hs4": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/e84a97ab-93fb-4f09-99e4-d00cc8f1a699.png?im_w=720", "hs5": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/85c2c959-0205-4d78-9a35-db65fd3a618e.jpeg?im_w=720", "hs6": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/b5bbdba2-7163-4b6b-804c-58aabaa8f641.jpeg?im_w=720", "ph1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/69ca0980-9adc-4179-87e4-c83c461b0a81.jpeg?im_w=720", "ph2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/7d9c1ac6-e0d6-468a-b086-1e36e25ffb0a.jpeg?im_w=720", "ph3": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/c1136668-7334-4bd5-a9fd-dc84ff1e8d24.jpeg?im_w=720", "ph4": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/1813201f-d4b8-4591-be26-132865ac6f51.jpeg?im_w=720", "ph5": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/fa09ccad-3592-4041-8e4a-01338ad9a5cd.png?im_w=720", "ph6": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/cfb69b66-e467-46ad-80f7-c3964b92f678.jpeg?im_w=720", "ph7": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/826d9c6b-cd49-42a2-ab7f-e7f5fab1c42f.png?im_w=720", "az1": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/27973a14-25cc-4341-88d8-21954fc6a356.jpeg?im_w=720", "az2": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/891b7ad5-4267-4ec0-a5c1-f47df608efdb.jpeg?im_w=720", "az3": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/6360e412-6857-48a7-8659-f058264aab26.jpeg?im_w=720", "az4": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/7e6ba89b-8fc6-44f2-9864-e2abb6ed8a06.jpeg?im_w=720", "az5": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/db2e932e-55c3-472b-be35-56be05dfe760.jpeg?im_w=720", "az6": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/e92fdace-9fb5-4f48-9a07-9f026a9b3eb6.jpeg?im_w=720", "tb1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/748e42bf-ea34-4bf3-9365-a36079e57077.jpeg?im_w=720", "tb2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/8bbfa20d-6bd9-4ebd-ba7f-dbb0248631e1.jpeg?im_w=720", "tb3": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/130a1b2c-aab5-4ab5-9dee-71ade1607a08.jpeg?im_w=720", "tb4": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/1e5f1f45-5ccf-47ae-af4f-c1b5437db772.jpeg?im_w=720", "tb5": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/8f065d96-266e-4a6c-89e1-ce35fd9dcb46.jpeg?im_w=720", "tb6": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/67e7328b-f533-43f6-965c-2507587579ed.jpeg?im_w=720", "tb7": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/ac7558d9-42fb-43ef-a0db-2b1f4474dcc5.jpeg?im_w=720", "rg1": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/65c38dc1-3df4-4b3b-aa49-8b3064eb0265.jpeg?im_w=720", "rg2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1308371456569978280/original/aa63f034-54a2-4c9f-ad5d-6ac6db0555f1.jpeg?im_w=720", "rg3": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/b7717dab-1460-4e35-af12-53417839281a.jpeg?im_w=720", "rg4": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/01db9f13-0faa-4a19-a500-765257e37e1c.jpeg?im_w=720", "rg5": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/7a963762-4aac-4402-a0f7-7d4fbf54ba70.jpeg?im_w=720", "rg6": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/417fb4c6-4659-418b-9a6d-c905ffa6aa18.jpeg?im_w=720", "rg7": "https://a0.muscache.com/im/pictures/hosting/Hosting-1308371456569978280/original/28b7afa5-96b1-412e-b6f4-4a9b5f870617.jpeg?im_w=720", "rp1": "https://a0.muscache.com/im/pictures/f90b81ec-4755-4d3e-8f9f-188d969f183d.jpg?im_w=720", "rp2": "https://a0.muscache.com/im/pictures/2bea2313-1e80-424a-af6a-aa4ed4fd0727.jpg?im_w=720", "rp3": "https://a0.muscache.com/im/pictures/b0a6cf39-c2bd-4833-9516-badb567c2f0d.jpg?im_w=720", "rp4": "https://a0.muscache.com/im/pictures/28302062-7ab0-4a9a-8c5e-df1534ca1438.jpg?im_w=720", "rp5": "https://a0.muscache.com/im/pictures/e4c3db9c-1935-4d23-bd06-fc7b096cc194.jpg?im_w=720", "rp6": "https://a0.muscache.com/im/pictures/012ce869-792a-4b9f-9bf3-da7a98b94692.jpg?im_w=720", "ov1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/b4f326bf-9cb7-4048-bff1-6a20e991621d.jpeg?im_w=720", "ov2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/6175819e-7ddb-4ade-8b49-225bd950526b.jpeg?im_w=720", "ov3": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/2349db64-a1d3-4119-be7f-4a7e971effa5.jpeg?im_w=720", "ov4": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/423ae11b-b4d4-4528-ad3e-9ecbc01d18f3.jpeg?im_w=720", "ov5": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/b6c3ae82-ee4f-499d-a128-648a6ac5cba2.jpeg?im_w=720"};
const PAGES = {
  "/": ["도쿄 여행 투표와 일정", "출발일과 숙소를 골라 주세요. 날짜별 일정도 볼 수 있습니다."],
  "/admin": ["투표 결과", "관리자 화면입니다."]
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
    const row = await db.prepare("SELECT 1 AS x FROM votes WHERE name = ?").bind(n).first();
    return json({ voted: !!row });
  }
  let b = {};
  if (request.method === "POST") { try { b = await request.json(); } catch (e) { return json({ error: "잘못된 요청입니다" }, 400); } }
  if (!b || typeof b !== "object") return json({ error: "잘못된 요청입니다" }, 400);
  if (path === "/api/vote" && request.method === "POST") {
    if (NAMES.indexOf(b.name) < 0) return json({ error: "이름을 먼저 눌러 주세요" }, 400);
    if (b.depart !== "yes" && b.depart !== "no") return json({ error: "13일 출발이 되는지 골라 주세요" }, 400);
    if (IDS.indexOf(b.first) < 0) return json({ error: "1순위 숙소를 골라 주세요" }, 400);
    const second = IDS.indexOf(b.second) >= 0 && b.second !== b.first ? b.second : "";
    const memo = typeof b.memo === "string" ? b.memo.slice(0, 300) : "";
    await db.prepare("INSERT INTO votes (name, depart, first, second, memo, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(name) DO UPDATE SET depart = excluded.depart, first = excluded.first, second = excluded.second, memo = excluded.memo, updated_at = excluded.updated_at").bind(b.name, b.depart, b.first, second, memo, new Date().toISOString()).run();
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
    if (b.action === "clear") await db.prepare("DELETE FROM votes WHERE name = ?").bind(String(b.name || "")).run();
    const r = await db.prepare("SELECT name, depart, first, second, memo, updated_at FROM votes ORDER BY updated_at").all();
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
