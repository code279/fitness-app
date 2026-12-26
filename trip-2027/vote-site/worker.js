import HTML from "./index.html";

const ADMIN_CODE = "__ADMIN_CODE__";
const NAMES = ["일룡이", "이룡이", "삼룡이", "사룡이", "오룡이", "육룡이"];
const IDS = ["hs", "ph", "az", "tb", "rg", "rp", "ov"];
const PHOTOS = {"hs-1-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/7f4c8086-220b-4010-ad95-469a9be4e158.jpeg?im_w=1200", "hs-1-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/a4e68f79-da77-44eb-926c-8c3d9b2e10ee.jpeg?im_w=1200", "hs-3-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/d27a1a0a-3823-4fd2-96c1-46f293f7a2be.jpeg?im_w=1200", "hs-3-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/6ead497b-3f76-41d6-a271-a5766dd1c5e6.jpeg?im_w=1200", "hs-4-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/076aac73-3fb0-4ac7-95ef-1712176716e1.jpeg?im_w=1200", "hs-4-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/6aa59010-eddf-4468-b63e-bc8397a5a718.jpeg?im_w=1200", "hs-5-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/85c2c959-0205-4d78-9a35-db65fd3a618e.jpeg?im_w=1200", "hs-6-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/b5bbdba2-7163-4b6b-804c-58aabaa8f641.jpeg?im_w=1200", "hs-2-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/55283394-cab5-40d8-95d9-a6a18ff22314.jpeg?im_w=1200", "hs-0-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-41013962/original/e84a97ab-93fb-4f09-99e4-d00cc8f1a699.png?im_w=1200", "ph-1-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/69ca0980-9adc-4179-87e4-c83c461b0a81.jpeg?im_w=1200", "ph-1-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/7d9c1ac6-e0d6-468a-b086-1e36e25ffb0a.jpeg?im_w=1200", "ph-2-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/5a1ff4c4-d5b2-4c87-9b8b-b502296af531.png?im_w=1200", "ph-3-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/c1136668-7334-4bd5-a9fd-dc84ff1e8d24.jpeg?im_w=1200", "ph-5-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/3a400fb4-a533-4c7b-8686-9dc4874813ac.jpeg?im_w=1200", "ph-6-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/1813201f-d4b8-4591-be26-132865ac6f51.jpeg?im_w=1200", "ph-7-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/fa09ccad-3592-4041-8e4a-01338ad9a5cd.png?im_w=1200", "ph-4-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/4424cd4c-08b9-4a00-950e-4c65c1bda3ca.jpeg?im_w=1200", "ph-8-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/cfb69b66-e467-46ad-80f7-c3964b92f678.jpeg?im_w=1200", "ph-8-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDQ2ODg4NzYwODcwMDY3Nw==/original/b3aeace8-afbe-4252-ade7-d458577fe5fb.jpeg?im_w=1200", "ph-9-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/315a2bb0-1141-436f-bf81-f5ecafed45fd.jpeg?im_w=1200", "ph-10-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/bc9aaa4e-0541-4522-bf61-6619dbabae5d.jpeg?im_w=1200", "ph-15-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/0ed0a28b-232e-4fb4-8e7b-d92425ded5e0.jpeg?im_w=1200", "ph-0-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1464468887608700677/original/826d9c6b-cd49-42a2-ab7f-e7f5fab1c42f.png?im_w=1200", "az-2-1": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/27973a14-25cc-4341-88d8-21954fc6a356.jpeg?im_w=1200", "az-2-2": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/12eed8b1-ae5c-41ec-a3a3-8ba3fcf81166.jpeg?im_w=1200", "az-1-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/6616f0a7-9baf-4630-a2f1-a6ec9991f822.jpeg?im_w=1200", "az-3-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/891b7ad5-4267-4ec0-a5c1-f47df608efdb.jpeg?im_w=1200", "az-5-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/6360e412-6857-48a7-8659-f058264aab26.jpeg?im_w=1200", "az-4-1": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/7e6ba89b-8fc6-44f2-9864-e2abb6ed8a06.jpeg?im_w=1200", "az-4-2": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/d8d91423-25d4-4fef-a497-7fbe0f3d0866.jpeg?im_w=1200", "az-8-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/db2e932e-55c3-472b-be35-56be05dfe760.jpeg?im_w=1200", "az-x8": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/816ddfa6-d5e1-4e50-b2b5-5e9c52d0bb93.jpeg?im_w=1200", "az-7-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/3d561ef2-e6bc-4cae-be16-fc948a389e04.jpeg?im_w=1200", "az-x10": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/0fdaa31c-9046-48e1-b642-1b5b9f9d5a27.jpeg?im_w=1200", "az-0-0": "https://a0.muscache.com/im/pictures/miso/Hosting-938950531523459938/original/e92fdace-9fb5-4f48-9a07-9f026a9b3eb6.jpeg?im_w=1200", "tb-0-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/748e42bf-ea34-4bf3-9365-a36079e57077.jpeg?im_w=1200", "tb-0-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/8bbfa20d-6bd9-4ebd-ba7f-dbb0248631e1.jpeg?im_w=1200", "tb-1-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/cd51e618-4614-4f10-aee3-0e598e31e344.jpeg?im_w=1200", "tb-2-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/9690fa7d-4740-41f6-ac56-c124d136efac.jpeg?im_w=1200", "tb-3-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/130a1b2c-aab5-4ab5-9dee-71ade1607a08.jpeg?im_w=1200", "tb-4-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/94534b83-02b9-4bda-a3bd-e6ff1e9d4ac5.jpeg?im_w=1200", "tb-5-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/1e5f1f45-5ccf-47ae-af4f-c1b5437db772.jpeg?im_w=1200", "tb-6-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/8f065d96-266e-4a6c-89e1-ce35fd9dcb46.jpeg?im_w=1200", "tb-8-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/67e7328b-f533-43f6-965c-2507587579ed.jpeg?im_w=1200", "tb-7-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/ac7558d9-42fb-43ef-a0db-2b1f4474dcc5.jpeg?im_w=1200", "tb-8-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/b1a13e21-50be-4043-b9fb-d6af24f353e2.jpeg?im_w=1200", "tb-7-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/38c826a3-3048-4acb-b791-c47128a56c86.jpeg?im_w=1200", "tb-9-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1608762715053075072/original/edb1547a-f989-4e7c-8f03-5eee8e369f15.png?im_w=1200", "rg-6-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/65c38dc1-3df4-4b3b-aa49-8b3064eb0265.jpeg?im_w=1200", "rg-3-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1308371456569978280/original/aa63f034-54a2-4c9f-ad5d-6ac6db0555f1.jpeg?im_w=1200", "rg-2-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/a2343769-ee36-4e2f-b126-f2623ef98cff.jpeg?im_w=1200", "rg-1-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/32d0bee4-e864-4c7c-baaa-1ee44eda49b1.jpeg?im_w=1200", "rg-7-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/2bb1c1ea-67f9-4452-a520-1fd8de6047a3.jpeg?im_w=1200", "rg-8-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/b7717dab-1460-4e35-af12-53417839281a.jpeg?im_w=1200", "rg-9-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/01db9f13-0faa-4a19-a500-765257e37e1c.jpeg?im_w=1200", "rg-10-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/3c8fc21a-c088-459e-86e8-bab53d7ef33d.jpeg?im_w=1200", "rg-11-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/7a963762-4aac-4402-a0f7-7d4fbf54ba70.jpeg?im_w=1200", "rg-13-1": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/417fb4c6-4659-418b-9a6d-c905ffa6aa18.jpeg?im_w=1200", "rg-14-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/d57bb276-3955-40b2-acab-a3d319b16a93.jpeg?im_w=1200", "rg-16-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1308371456569978280/original/28b7afa5-96b1-412e-b6f4-4a9b5f870617.jpeg?im_w=1200", "rg-0-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTMwODM3MTQ1NjU2OTk3ODI4MA%3D%3D/original/ac6e930c-31fc-4f21-b048-c408bd903a83.jpeg?im_w=1200", "rp-1-1": "https://a0.muscache.com/im/pictures/f90b81ec-4755-4d3e-8f9f-188d969f183d.jpg?im_w=1200", "rp-1-3": "https://a0.muscache.com/im/pictures/265f74ad-54d1-4443-9158-322e0fb8597b.jpg?im_w=1200", "rp-1-4": "https://a0.muscache.com/im/pictures/2bea2313-1e80-424a-af6a-aa4ed4fd0727.jpg?im_w=1200", "rp-1-5": "https://a0.muscache.com/im/pictures/b0a6cf39-c2bd-4833-9516-badb567c2f0d.jpg?im_w=1200", "rp-1-6": "https://a0.muscache.com/im/pictures/0f593b82-2a70-4a8a-a17e-8a3466d45d1d.jpg?im_w=1200", "rp-1-8": "https://a0.muscache.com/im/pictures/5a56fe21-1ffd-450e-88ee-472bd8f19a3e.jpg?im_w=1200", "rp-1-11": "https://a0.muscache.com/im/pictures/28302062-7ab0-4a9a-8c5e-df1534ca1438.jpg?im_w=1200", "rp-1-14": "https://a0.muscache.com/im/pictures/e4c3db9c-1935-4d23-bd06-fc7b096cc194.jpg?im_w=1200", "rp-1-15": "https://a0.muscache.com/im/pictures/4e0d854a-1295-478d-9c71-330f03c80510.jpg?im_w=1200", "rp-1-20": "https://a0.muscache.com/im/pictures/c7ce5a4c-6c77-4727-ab74-2d9fc29e9625.jpg?im_w=1200", "rp-1-21": "https://a0.muscache.com/im/pictures/012ce869-792a-4b9f-9bf3-da7a98b94692.jpg?im_w=1200", "rp-1-13": "https://a0.muscache.com/im/pictures/8d45594e-a877-44d7-bd9a-17ede6c8db24.jpg?im_w=1200", "ov-3-0": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/b4f326bf-9cb7-4048-bff1-6a20e991621d.jpeg?im_w=1200", "ov-3-8": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/27360f60-f804-4eb6-8438-1798cd74e65a.jpeg?im_w=1200", "ov-3-2": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/6175819e-7ddb-4ade-8b49-225bd950526b.jpeg?im_w=1200", "ov-3-4": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/117f7c38-3ab2-4b13-8402-1cad8b8364ca.jpeg?im_w=1200", "ov-3-20": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/2349db64-a1d3-4119-be7f-4a7e971effa5.jpeg?im_w=1200", "ov-3-36": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/339af201-65b6-4091-b99d-2ff8ac2da9df.jpeg?im_w=1200", "ov-3-9": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/423ae11b-b4d4-4528-ad3e-9ecbc01d18f3.jpeg?im_w=1200", "ov-3-33": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/07eebd23-88d0-40dc-84d5-b79d216838e8.jpeg?im_w=1200", "ov-3-42": "https://a0.muscache.com/im/pictures/hosting/Hosting-1735166233728860903/original/b6c3ae82-ee4f-499d-a128-648a6ac5cba2.jpeg?im_w=1200"};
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
