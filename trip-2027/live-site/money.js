  /* 가계부: 사진, 말, 숫자판, 메모가 모두 같은 입력칸을 채우고, 사람이 보고 저장합니다 */
  var READ = __PARSE__;
  var WAL = { krw: ["한국 돈", "원"], card: ["엔화 카드", "엔"], cash: ["엔화 현금", "엔"] }, WK = ["krw", "card", "cash"];
  var CAT = ["식사", "교통", "간식", "쇼핑", "입장료", "숙소", "기타"];
  var mon = null, form = null, wait = [], note = "", noteGood = false, rec = null, ocr = null, killId = "";
  try { wait = JSON.parse(store("tl.q") || "[]") || []; } catch (e) { wait = []; }
  function num(n) { return Math.round(n).toLocaleString("ko-KR"); }
  function rate() { return (+(mon && mon.rate) || 849.44) / 100; }
  function toWon(w, n) { return w === "krw" ? n : n * rate(); }
  function nowT() { var t = tokyo(), z = function (n) { return (n < 10 ? "0" : "") + n; }; return t.year + "-" + z(t.month) + "-" + z(t.day) + "T" + z(t.hour % 24) + ":" + z(t.minute); }
  function rows() { var m = {}; ((mon && mon.items) || []).concat(wait.filter(function (w) { return w.op === "save" && w.item.name === me; }).map(function (w) { return Object.assign({ wait: 1 }, w.item); })).forEach(function (x) { m[x.id] = x; }); wait.forEach(function (w) { if (w.op === "del") delete m[w.item.id]; }); return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : (a.id < b.id ? 1 : -1); }); }
  function tally(L) { var o = {}; WK.forEach(function (w) { o[w] = { i: 0, o: 0, m: 0 }; }); L.forEach(function (x) { if (!o[x.wallet]) return; if (x.kind === "in") o[x.wallet].i += x.amount; else if (x.kind === "out") o[x.wallet].o += x.amount; else { o[x.wallet].m -= x.amount; if (o[x.wallet2]) o[x.wallet2].m += x.amount2; } }); return o; }
  function left(t, w) { return t[w].i + t[w].m - t[w].o; }
  function moneyApi(op, item) { return api("/api/money", { k: key, name: me, token: token, op: op, item: item }); }
  function loadMoney() {
    if (!key || !keeper(me) || !token || busy) return; var who = me;
    var step = function () { var w = wait.filter(function (x) { return x.item.name === who; })[0]; if (who !== me || !w) return moneyApi("list"); var off = function () { wait = wait.filter(function (x) { return x !== w; }); }; return moneyApi(w.op, w.item).then(function () { off(); keep(); return step(); }, function (e) { if (e.code === 400) { off(); keep(); return step(); } throw e; }); };
    step().then(function (j) { if (who !== me) return; var a = JSON.stringify(mon); mon = j; if (a !== JSON.stringify(j) && tab === "money" && !form) drawMoney(); }, function (e) { if (who !== me) return; if (e.code === 403) { lock(e.message); return; } if (!mon) { mon = { items: [], mate: null, rate: 849.44 }; if (tab === "money" && !form) drawMoney(); } });
  }
  function keep() { store("tl.q", wait.length ? JSON.stringify(wait) : null); }
  function push(op, item) { wait = wait.filter(function (w) { return w.item.id !== item.id; }); wait.push({ op: op, item: item }); keep(); loadMoney(); }
  function newId() { var s = "m" + Date.now().toString(36); while (s.length < 12) s += "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]; return s; }
  function ro(w) { return WAL[w][0] + (w === "card" ? "로" : "으로"); }
  function startForm(kind, x) {
    var w = store("tl.w"); killId = ""; note = ""; ocr = null;
    form = x ? { id: x.id, kind: x.kind, wallet: x.wallet, wallet2: x.wallet2 || "card", cur: x.wallet === "krw" && x.yen ? "엔" : WAL[x.wallet][1], n: String(x.wallet === "krw" && x.yen ? x.yen : x.amount), n2: String(x.amount2 || ""), cat: x.cat || "식사", memo: x.memo || "", at: x.at, how: x.how || "num", say: "", f: 1, old: 1 }
      : { id: newId(), kind: kind, wallet: kind === "out" ? (WAL[w] ? w : "card") : "krw", wallet2: "card", cur: "", n: "", n2: "", cat: "식사", memo: "", at: nowT(), how: "num", say: "", f: 1 };
    if (!form.cur) form.cur = kind === "out" ? "엔" : WAL[form.wallet][1];
    drawMoney(); window.scrollTo(0, 0);
  }
  function setWallet(w) { form.wallet = w; if (WAL[w][1] === "엔") form.cur = "엔"; else if (form.kind !== "out") form.cur = "원"; if (form.kind === "move" && form.wallet2 === w) form.wallet2 = w === "card" ? "cash" : "card"; }
  function amounts() {
    var n = +form.n || 0, yen = 0, a = n; if (form.wallet === "krw" && form.cur === "엔") { yen = n; a = Math.round(n * rate()); }
    return { amount: a, yen: yen };
  }
  function drawForm() {
    var F = form, a = amounts(), title = { out: "쓴 돈", "in": "받은 돈", move: "충전하거나 환전한 돈" }[F.kind] + (F.old ? " 고치기" : " 적기");
    var seg = function (act, cur, list) { return '<div class="acts three">' + list.map(function (w) { return btn("b" + (cur === w ? " on" : ""), act, w, w === "krw" && F.kind === "out" ? "한국 카드" : WAL[w][0], ' aria-pressed="' + (cur === w) + '"'); }).join("") + "</div>"; };
    var o = '<section class="form"><h2>' + title + "</h2>";
    if (F.kind === "out") o += '<div class="acts"><label class="b file">영수증 찍기<input type="file" accept="image/*" capture="environment" data-m="photo"></label><label class="b file">사진에서 고르기<input type="file" accept="image/*" data-m="photo"></label></div>';
    if (ocr) o += '<p class="hint" role="status">' + esc(ocr.t) + '</p><div class="bar"><i style="width:' + Math.round(ocr.p * 100) + '%"></i></div>';
    if (F.kind !== "move") o += '<label class="lab" for="mSay">말하거나 적기</label><div class="say2"><input type="text" id="mSay" data-m="say" value="' + esc(F.say) + '" placeholder="' + (F.kind === "out" ? "저녁 꼬치 만이천 엔 현금" : "회비 삼십만 원 받음") + '" autocomplete="off" enterkeyhint="done">' + btn("b" + (rec ? " on" : ""), "mic", "", rec ? "듣는 중" : "말하기") + "</div>";
    o += '<p class="hint' + (noteGood ? " got" : "") + '" id="mNote" role="status"' + (note ? "" : " hidden") + ">" + esc(note) + "</p>";
    o += '<p class="lab">' + (F.kind === "move" ? "나간 지갑" : F.kind === "in" ? "어디로 받았나요" : "무엇으로 냈나요") + "</p>" + seg("mw", F.wallet, WK);
    if (F.kind === "move") o += '<p class="lab">들어온 지갑</p>' + seg("mw2", F.wallet2, WK.filter(function (w) { return w !== F.wallet; }));
    if (F.kind === "out" && F.wallet === "krw") o += '<div class="acts">' + btn("b" + (F.cur === "엔" ? " on" : ""), "mcur", "엔", "엔으로 적기") + btn("b" + (F.cur === "원" ? " on" : ""), "mcur", "원", "원으로 적기") + "</div>";
    var line = function (f, v, u, l) { return (l ? '<p class="lab">' + l + "</p>" : "") + '<div class="amt' + (F.f === f ? " cur" : "") + '"' + (F.kind === "move" ? ' data-a="mf" data-v="' + f + '"' : "") + ' aria-live="polite">' + num(+v || 0) + "<span>" + u + "</span></div>"; };
    o += line(1, F.n, F.kind === "out" || F.wallet === "krw" ? F.cur : "엔", F.kind === "move" ? "나간 금액" + (F.f === 1 ? " (입력 중)" : " (누르면 입력)") : "");
    if (F.kind === "move") o += line(2, F.n2, WAL[F.wallet2][1], "들어온 금액" + (F.f === 2 ? " (입력 중)" : " (누르면 입력)"));
    if (a.yen) o += '<p class="hint">약 ' + num(a.amount) + "원으로 계산합니다. 실제 카드 청구 금액이 나오면 고칠 수 있습니다.</p>";
    o += '<div class="pad">' + ["7", "8", "9", "지움", "4", "5", "6", "모두", "1", "2", "3", "00", "0", "000"].map(function (k) { return btn("b" + (k === "0" || k === "000" ? " w2" : ""), "pad", k, k === "지움" ? "←" : k === "모두" ? "C" : k, k === "지움" ? ' aria-label="한 자리 지우기"' : k === "모두" ? ' aria-label="모두 지우기"' : ""); }).join("") + "</div>";
    if (F.kind === "out") o += '<p class="lab">어디에 썼나요</p><div class="chips">' + CAT.map(function (c) { return btn("b" + (F.cat === c ? " on" : ""), "mcat", c, c, ' aria-pressed="' + (F.cat === c) + '"'); }).join("") + "</div>";
    o += '<label class="lab" for="mMemo">메모</label><input type="text" id="mMemo" data-m="memo" maxlength="80" value="' + esc(F.memo) + '" placeholder="가게 이름, 누구와" autocomplete="off">';
    o += '<label class="lab" for="mAt">날짜와 시각</label><input type="datetime-local" id="mAt" data-m="at" value="' + esc(F.at) + '">';
    o += btn("go", "msave", "", "저장하기") + '<div class="acts">' + (F.old ? btn("b", "mdel", F.id, killId === F.id ? "정말 지우기" : "지우기") : btn("b", "mmore", "", "저장하고 하나 더")) + btn("b", "mclose", "", "닫기") + "</div></section>";
    return o;
  }
  function lock(t) { token = ""; store("tl.tk", null); if (rec) rec.abort(); rec = null; mon = null; form = null; note = ""; if (tab === "money") { drawMoney(); if (t) $("pinM").textContent = t; } }
  function pinForm(fresh) {
    $("money").innerHTML = '<section class="lead"><h1>' + (fresh ? "새 비밀번호" : "비밀번호") + "</h1><p>" + (fresh ? "숫자 여섯 자리로 정해 주세요." : "숫자 여섯 자리를 넣어 주세요.") + '</p></section><form id="pinF" class="pinf"><label for="pinI" class="sr">비밀번호</label><input id="pinI" type="password" inputmode="numeric" maxlength="6" autocomplete="' + (fresh ? "new-password" : "current-password") + '"><p id="pinM" role="alert"></p><button class="go" type="submit">' + (fresh ? "바꾸기" : "열기") + "</button>" + (fresh ? btn("b", "pinback", "", "그만두기") : "") + "</form>";
    $("pinF").addEventListener("submit", function (e) {
      e.preventDefault(); var v = $("pinI").value.trim(), who = me; if (!/^\d{6}$/.test(v)) { $("pinM").textContent = "숫자 여섯 자리로 넣어 주세요"; return; }
      $("pinM").textContent = "확인하는 중입니다";
      api(fresh ? "/api/pin" : "/api/login", { k: key, name: who, token: token, pin: v }).then(function (j) { if (who !== me) return; token = j.token; store("tl.tk", token); pinOn = false; if (fresh) note = "비밀번호를 바꿨습니다."; drawMoney(); window.scrollTo(0, 0); }, function (x) { if ($("pinM")) { $("pinM").textContent = x.message; $("pinI").value = ""; } });
    });
  }
  var pinOn = false;
  function drawMoney() {
    if (!keeper(me)) { $("money").innerHTML = ""; return; }
    if (!token) { if (!$("pinF") || pinOn) { pinOn = false; pinForm(0); } return; }
    if (pinOn) { if (!$("pinF")) pinForm(1); return; }
    if (!mon) { $("money").innerHTML = '<section class="lead"><h1>가계부</h1><p>불러오는 중입니다.</p></section>'; loadMoney(); return; }
    if (form) { $("money").innerHTML = drawForm(); return; }
    var L = rows(), t = tally(L), all = 0, got = 0, spent = 0; WK.forEach(function (w) { all += toWon(w, left(t, w)); got += toWon(w, t[w].i); spent += toWon(w, t[w].o); });
    var o = '<section class="lead"><h1>' + esc(me) + " 가계부</h1><p>오룡이와 육룡이만 볼 수 있습니다.</p></section>" + (note ? '<p class="notice">' + esc(note) + "</p>" : "");
    if (/KAKAOTALK/i.test(navigator.userAgent)) o += '<p class="notice">카카오톡 안에서는 카메라와 음성이 막힐 수 있습니다. <a href="kakaotalk://web/openExternal?url=' + encodeURIComponent(location.origin + "/?k=" + key + "#money") + '">사파리나 크롬으로 열기</a></p>';
    o += '<div class="bal"><p>남은 돈 (원으로 어림)</p><p class="sum' + (all < 0 ? " minus" : "") + '">' + num(all) + "원</p><p class=\"hint\">받은 돈 " + num(got) + "원, 쓴 돈 " + num(spent) + "원</p>" + (got ? "" : '<p class="hint got">받은 돈을 먼저 적어 주세요. 그래야 남은 돈이 맞습니다.</p>') +
      '<ul class="wl">' + WK.map(function (w) { var v = left(t, w), u = WAL[w][1], d = [t[w].i ? "받음 " + num(t[w].i) : "", t[w].m ? (t[w].m < 0 ? "환전으로 나감 " : "환전으로 들어옴 ") + num(Math.abs(t[w].m)) : "", t[w].o ? "씀 " + num(t[w].o) : ""].filter(Boolean).join(", "); return "<li><b>" + WAL[w][0] + '</b><b class="n' + (v < 0 ? " minus" : "") + '">' + num(v) + u + "</b><small>" + (d || "아직 없음") + "</small></li>"; }).join("") + "</ul>" + WK.map(function (w) { var p = L.filter(function (x) { return x.kind === "out" && x.wallet === w && x.at > nowT(); }).reduce(function (s, x) { return s + x.amount; }, 0); return p ? '<p class="hint got">' + WAL[w][0] + "에서 아직 안 빠져나간 " + num(p) + WAL[w][1] + "을 미리 뺐습니다. 지금 실제 잔액은 " + num(left(t, w) + p) + WAL[w][1] + "이어야 맞습니다.</p>" : ""; }).join("") + "</div>";
    o += btn("go", "mnew", "out", "쓴 돈 적기") + '<div class="acts">' + btn("b", "mnew", "in", "받은 돈 적기") + btn("b", "mnew", "move", "충전·환전 적기") + "</div>";
    if (wait.length) o += '<p class="hint got">인터넷이 끊겨 ' + wait.length + "건이 이 휴대폰에만 있습니다. 연결되면 자동으로 보냅니다.</p>";
    var d = ""; o += '<h2 class="sec">내역</h2>' + (L.length ? '<ul class="led">' + L.map(function (x) {
      var k = x.at.slice(0, 10), h = ""; if (k !== d) { d = k; var ds = L.filter(function (y) { return y.at.slice(0, 10) === k && y.kind === "out"; }).reduce(function (s, y) { return s + toWon(y.wallet, y.amount); }, 0); h = '<li class="day2"><span>' + (+k.slice(5, 7)) + "월 " + (+k.slice(8)) + "일</span><span>" + (ds ? "쓴 돈 약 " + num(ds) + "원" : "") + "</span></li>"; }
      var main = x.kind === "move" ? WAL[x.wallet][0] + "에서 " + ro(x.wallet2) : x.kind === "in" ? (x.memo || "받은 돈") : (x.memo || x.cat);
      var amt = x.kind === "in" ? "+" + num(x.amount) + WAL[x.wallet][1] : x.kind === "move" ? num(x.amount2) + WAL[x.wallet2][1] : x.yen ? num(x.yen) + "엔" : num(x.amount) + WAL[x.wallet][1];
      return h + '<li><button type="button" data-a="medit" data-v="' + x.id + '"><span><b>' + esc(main) + "</b><small>" + x.at.slice(11) + " " + (x.kind === "out" ? esc(x.cat) + ", " + (x.wallet === "krw" ? "한국 카드" : WAL[x.wallet][0]) + (x.at > nowT() ? ", 결제 예정" : "") : x.kind === "in" ? ro(x.wallet) + " 받음" : num(x.amount) + WAL[x.wallet][1] + " 나감") + (x.wait ? ", 보내는 중" : "") + '</small></span><b class="n">' + amt + (x.yen ? "<small>약 " + num(x.amount) + "원</small>" : "") + "</b></button></li>";
    }).join("") + "</ul>" : '<p class="hint">아직 적은 내역이 없습니다.</p>');
    if (mon.mate) {
      var S = { i: 0, o: 0 }, other = KEEP.filter(function (n) { return n !== me; })[0], MT = mon.mate.filter(function (x) { return x.name === other; });
      o += '<h2 class="sec">두 사람 합계</h2><table class="tb"><thead><tr><th scope="col">원으로 어림</th><th scope="col">받음</th><th scope="col">씀</th><th scope="col">남음</th></tr></thead><tbody>' + [[me, L], [other, MT]].map(function (p) { var q = tally(p[1]), a = 0, b = 0; WK.forEach(function (w) { a += toWon(w, q[w].i); b += toWon(w, q[w].o); }); S.i += a; S.o += b; return sumRow(p[0], a, b); }).join("") + sumRow("합계", S.i, S.o) + "</tbody></table>";
      o += '<details class="mate"><summary>' + other + "가 적은 내역 " + MT.length + "건</summary>" + (MT.length ? '<ul class="opt">' + MT.map(entry).join("") + "</ul>" : '<p class="hint">아직 적은 내역이 없습니다.</p>') + "</details>";
    }
    o += '<p class="fine">엔은 100엔에 ' + (Math.round(rate() * 10000) / 100) + "원으로 계산한 어림값입니다. 영수증 사진은 저장하지 않습니다.</p>" + '<div class="acts">' + btn("b", "newpin", "", "비밀번호 바꾸기") + btn("b", "lock", "", "잠그기") + "</div>"; $("money").innerHTML = o;
  }
  function sumRow(n, a, b) { return '<tr><th scope="row">' + n + "</th><td>" + num(a) + "</td><td>" + num(b) + '</td><td class="' + (a - b < 0 ? "minus" : "") + '">' + num(a - b) + "</td></tr>"; }
  function entry(x) { return "<li><b>" + (x.kind === "in" ? "받음 " : x.kind === "move" ? "충전·환전 " : "씀 ") + (x.yen ? num(x.yen) + "엔" : num(x.amount) + WAL[x.wallet][1]) + "</b><span>" + esc(x.at.replace("T", " ")) + ", " + WAL[x.wallet][0] + (x.cat ? ", " + esc(x.cat) : "") + (x.memo ? ", " + esc(x.memo) : "") + "</span></li>"; }
  function save(more) {
    if (form.kind === "move" ? !(+form.n && +form.n2) : !+form.n) { tell(form.kind === "move" ? "나간 금액과 들어온 금액을 모두 넣어 주세요" : "금액을 넣어 주세요"); return; }
    var a = amounts(), F = form, it = { id: F.id, name: me, kind: F.kind, wallet: F.wallet, amount: a.amount, yen: a.yen, wallet2: F.kind === "move" ? F.wallet2 : "", amount2: F.kind === "move" ? +F.n2 : 0, cat: F.kind === "out" ? F.cat : "", memo: F.memo.trim(), at: F.at || nowT(), how: F.how };
    if (F.kind === "out") store("tl.w", F.wallet); form = null; note = ""; push("save", it); if (more) { startForm(F.kind); tell("저장했습니다. 다음 것을 적어 주세요", 1); } else { drawMoney(); window.scrollTo(0, 0); }
  }
  function tell(t, good) { note = t; noteGood = !!good; var n = $("mNote"); if (n) { n.hidden = !t; n.textContent = t; n.className = "hint" + (good ? " got" : ""); if (!good) n.scrollIntoView({ block: "center" }); } }

  /* "만이천 엔", "1만 2천엔", "12,000엔"을 숫자로 */
  function koNum(s) {
    s = s.replace(/[\s,]/g, ""); if (/^\d+$/.test(s)) return +s;
    var D = { "영": 0, "일": 1, "이": 2, "삼": 3, "사": 4, "오": 5, "육": 6, "칠": 7, "팔": 8, "구": 9 }, U = { "십": 10, "백": 100, "천": 1000 }, tot = 0, sec = 0, n = null, m, re = /\d+(?:\.\d+)?|[영일이삼사오육칠팔구]|[십백천]|만/g;
    while ((m = re.exec(s))) { var c = m[0]; if (c === "만") { tot += (sec + (n === null ? 0 : n) || 1) * 10000; sec = 0; n = null; } else if (U[c]) { sec += (n === null ? 1 : n) * U[c]; n = null; } else n = c in D ? D[c] : +c; }
    return Math.round(tot + sec + (n || 0));
  }
  var KO = [["교통", /택시|전철|지하철|버스|기차|열차|스카이라이너|교통|스이카|주차/], ["입장료", /입장|전망대|티켓|시부야 ?스카이|스카이트리|온천|공원|교엔/], ["쇼핑", /돈키|쇼핑|선물|약국|기념품|옷|면세|드럭/], ["간식", /편의점|커피|카페|간식|음료|아이스크림|\s물\s|생수|빵/], ["숙소", /숙소|호텔|에어비앤비/], ["식사", /아침|점심|저녁|밥|라멘|스시|초밥|고기|야키니쿠|꼬치|술|맥주|오뎅|소바|우동|장어|돈카츠|이자카야|식당|회식/]];
  function hear(t) {
    var s = " " + t.replace(/\s+/g, " ").trim() + " ", o = { memo: "" }, N = "[\\d,.]+|[영일이삼사오육칠팔구십백천만]", m = s.match(new RegExp("((?:\\d|\\s[일이삼사오육칠팔구십백천만])(?:(?:" + N + ")|\\s(?=" + N + "|엔|원))*)(엔|원|円|¥)")) || s.match(/(\d[\d,]*(?:\s?[십백천만](?:\s?[\d일이삼사오육칠팔구십백천만,])*)?|\s[일이삼사오육칠팔구십]*[백천만][일이삼사오육칠팔구십백천만]*)(?=\s)/);
    if (m) { var n = koNum(m[1]); if (n > 0) { o.n = n; o.cur = m[2] ? (m[2] === "원" ? "원" : "엔") : ""; s = s.replace(m[0], " "); } }
    if (/현금/.test(s)) o.w = "cash"; else if (/트래블|엔화 ?카드|외화 ?카드|충전 ?카드|엔 ?카드/.test(s)) o.w = "card"; else if (/(한국|신용|원화|국내|체크|우리나라)( ?돈)? ?카드/.test(s)) o.w = "krw"; else if (/카드/.test(s)) o.w = o.cur === "원" ? "krw" : "card"; else if (o.cur === "원") o.w = "krw";
    if (/받았|받은|받음|입금|회비/.test(s)) o.k = "in";
    for (var i = 0; i < KO.length; i++) if (KO[i][1].test(s)) { o.c = KO[i][0]; break; }
    o.memo = s.replace(/(트래블(월렛|로그|카드)?|(엔화|외화|충전|한국 ?돈|한국|신용|원화|국내|체크|엔) ?카드|현금|카드)(으로|로)?/g, " ").replace(/\s(을|를|으로|로|에|에서|하고|해서|썼어요?|썼습니다|냈어요?|냈습니다|결제|결제했어요?|샀어요?|먹었어요?|받았어요?|받음|했어요?|이요|요|어치)(?=\s)/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
    return o;
  }
  function applyHear(t, how) {
    var h = hear(t), F = form; F.say = t; F.how = how; if (h.k && h.k !== F.kind && !F.old) F.kind = h.k;
    if (h.w) setWallet(h.w); if (h.cur && F.wallet === "krw") F.cur = h.cur; if (F.wallet === "krw" && F.kind === "in") F.cur = "원"; if (h.n) F.n = String(h.n); if (h.c) F.cat = h.c; if (h.memo) F.memo = h.memo;
    note = h.n ? num(h.n) + (F.wallet === "krw" ? F.cur : "엔") + "으로 알아들었습니다. 맞으면 저장하기를 눌러 주세요" : "금액을 알아듣지 못했습니다. 숫자판으로 넣어 주세요"; noteGood = !!h.n; drawMoney();
  }
  function listen() {
    if (rec) { rec.stop(); return; }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { tell("이 앱에서는 말하기 버튼을 쓸 수 없습니다. 글칸을 누르고 자판의 마이크로 말해 주세요"); $("mSay").focus(); return; }
    rec = new R(); rec.lang = "ko-KR"; rec.interimResults = false; rec.maxAlternatives = 1; var got = "";
    rec.onresult = function (e) { got = e.results[0][0].transcript; }; rec.onerror = function (e) { rec = null; note = e.error === "not-allowed" || e.error === "service-not-allowed" ? "마이크를 허용해 주세요. 안 되면 글칸을 누르고 자판의 마이크로 말해 주세요" : "잘 못 들었습니다. 다시 눌러 말해 주세요"; noteGood = false; if (form) drawMoney(); };
    rec.onend = function () { rec = null; if (!form) return; if (got) applyHear(got, "voice"); else drawMoney(); };
    note = "예: 택시 삼천이백 엔 현금"; noteGood = true; try { rec.start(); } catch (e) { rec = null; } drawMoney();
  }

  var TJS = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js", eng = null;
  function engine() {
    if (eng) return eng;
    eng = new Promise(function (ok, no) { if (window.Tesseract) return ok(); var s = document.createElement("script"); s.src = TJS; s.onload = ok; s.onerror = function () { no(new Error("글자 인식 프로그램을 받지 못했습니다. 인터넷을 확인하고 다시 해 주세요")); }; document.head.appendChild(s); })
      .then(function () { return window.Tesseract.createWorker(["jpn", "eng"], 1, { logger: function (m) { if (!ocr) return; ocr.t = m.status === "recognizing text" ? "글자를 읽는 중입니다" : "처음이라 준비 중입니다. 30초쯤 걸립니다"; if (typeof m.progress === "number") ocr.p = m.progress; var b = document.querySelector("#money .bar i"), h = document.querySelector("#money .bar"); if (b) { b.style.width = Math.round(ocr.p * 100) + "%"; h.previousElementSibling.textContent = ocr.t; } } }); });
    eng.catch(function () { eng = null; }); return eng;
  }
  function shrink(file) {
    return createImageBitmap(file).then(function (b) {
      var k = Math.min(1, 2000 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
      var g = c.getContext("2d"); g.drawImage(b, 0, 0, c.width, c.height); var d = g.getImageData(0, 0, c.width, c.height), p = d.data;
      for (var i = 0; i < p.length; i += 4) { var y = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]; p[i] = p[i + 1] = p[i + 2] = Math.max(0, Math.min(255, (y - 128) * 1.25 + 128)); }
      g.putImageData(d, 0, 0); return c;
    });
  }
  var MAP = { "숙소": "숙소", "간식·편의점": "간식", "쇼핑": "쇼핑", "식사": "식사", "관광": "입장료", "교통": "교통" };
  function photo(file) {
    var id = form.id; ocr = { t: "사진을 준비하는 중입니다", p: 0 }; note = ""; drawMoney();
    Promise.all([shrink(file), engine()]).then(function (a) { return a[1].recognize(a[0]); }).then(function (r) {
      ocr = null; if (!form || form.id !== id) return; var x = READ.parseReceipt(r.data.text || "", new Date()), F = form; F.how = "photo";
      if (WAL[F.wallet][1] === "엔" || F.kind === "out") F.cur = "엔"; if (x.amount) F.n = String(x.amount); if (x.merchant) F.memo = x.merchant; if (MAP[x.category]) F.cat = MAP[x.category]; if (x.spentAt && Math.abs(new Date(x.spentAt) - Date.now()) < 864e5 * 40) F.at = x.spentAt;
      note = x.amount ? "합계 " + num(x.amount) + "엔으로 읽었습니다. 영수증과 맞는지 꼭 확인하고 저장해 주세요" : "합계를 찾지 못했습니다. 영수증을 펴서 다시 찍거나 숫자판으로 넣어 주세요"; noteGood = !!x.amount; drawMoney();
    }).catch(function (e) { ocr = null; note = e && e.message ? e.message : "사진을 읽지 못했습니다"; noteGood = false; if (form) drawMoney(); });
  }

  function moneyClick(a, v) {
    if (a === "lock") { lock(); window.scrollTo(0, 0); } else if (a === "newpin") { pinOn = true; pinForm(1); window.scrollTo(0, 0); } else if (a === "pinback") { pinOn = false; drawMoney(); }
    else if (a === "mnew") startForm(v); else if (a === "medit") { var x = rows().filter(function (y) { return y.id === v; })[0]; if (x) startForm(x.kind, x); }
    else if (!/^(mw|mw2|mcur|mcat|mf|pad|mic|msave|mmore|mclose|mdel)$/.test(a)) return false;
    else if (!form) return true;
    else if (a === "mclose") { if (rec) rec.abort(); rec = null; form = null; note = ""; ocr = null; drawMoney(); loadMoney(); }
    else if (a === "msave") save(); else if (a === "mmore") save(1); else if (a === "mic") listen();
    else if (a === "mdel") { if (killId !== v) { killId = v; drawMoney(); return true; } killId = ""; var it = { id: v, name: me }; form = null; push("del", it); drawMoney(); window.scrollTo(0, 0); }
    else {
      var y = window.scrollY;
      if (a === "mw") setWallet(v); if (a === "mw2") form.wallet2 = v; if (a === "mcur") form.cur = v; if (a === "mcat") form.cat = v; if (a === "mf") form.f = +v;
      if (a === "pad") { var f = form.f === 2 ? "n2" : "n", c = form[f]; c = v === "지움" ? c.slice(0, -1) : v === "모두" ? "" : (c + v).replace(/^0+/, ""); if (c.length <= 9) form[f] = c; }
      drawMoney(); window.scrollTo(0, y);
    }
    return true;
  }
  function moneyInit() {
    $("money").addEventListener("input", function (e) { var m = e.target.getAttribute("data-m"); if (!form || !m) return; if (m === "memo") form.memo = e.target.value; if (m === "at") form.at = e.target.value; if (m === "say") form.say = e.target.value; });
    $("money").addEventListener("change", function (e) { var m = e.target.getAttribute("data-m"); if (!form) return; if (m === "photo" && e.target.files[0]) photo(e.target.files[0]); if (m === "say" && e.target.value.trim()) applyHear(e.target.value, "text"); });
    $("money").addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.getAttribute("data-m") === "say") { e.preventDefault(); e.target.blur(); } });
    window.addEventListener("online", loadMoney);
  }
  function adminMoney(L) {
    mon = mon || {}; mon.rate = live.set && live.set.rate; var A = 0, B = 0;
    var body = NAMES.filter(function (n) { return keeper(n) || L.some(function (x) { return x.name === n; }); }).map(function (n) { var mine = L.filter(function (x) { return x.name === n; }), t = tally(mine), i = 0, o = 0; WK.forEach(function (w) { i += toWon(w, t[w].i); o += toWon(w, t[w].o); }); A += i; B += o; return '<tr><th scope="row">' + n + "</th><td>" + num(i) + "</td><td>" + num(o) + '</td><td class="' + (i - o < 0 ? "minus" : "") + '">' + num(i - o) + "</td></tr>"; }).join("");
    $("adMoney").innerHTML = '<table class="tb"><thead><tr><th scope="col">원으로 어림</th><th scope="col">받음</th><th scope="col">씀</th><th scope="col">남음</th></tr></thead><tbody>' + body + '<tr><th scope="row">합계</th><td>' + num(A) + "</td><td>" + num(B) + "</td><td>" + num(A - B) + '</td></tr></tbody></table><button type="button" class="b" id="csv">엑셀로 볼 파일 받기</button><h2 class="sec">모든 내역</h2><ul class="opt">' + L.map(function (x) { return "<li><b>" + esc(x.name) + ", " + (x.kind === "in" ? "받음 " : x.kind === "move" ? "충전·환전 " : "씀 ") + (x.yen ? num(x.yen) + "엔" : num(x.amount) + WAL[x.wallet][1]) + "</b><span>" + esc(x.at.replace("T", " ")) + ", " + WAL[x.wallet][0] + (x.cat ? ", " + esc(x.cat) : "") + (x.memo ? ", " + esc(x.memo) : "") + "</span></li>"; }).join("") + "</ul>";
    $("csv").addEventListener("click", function () { var q = function (s) { s = String(s == null ? "" : s); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }, K = { "in": "받음", out: "씀", move: "충전·환전" }, c = "\ufeff이름,날짜,구분,지갑,금액,단위,엔 금액,들어온 지갑,들어온 금액,분류,메모\n" + L.map(function (x) { return [x.name, x.at.replace("T", " "), K[x.kind], WAL[x.wallet][0], x.amount, WAL[x.wallet][1], x.yen || "", x.wallet2 ? WAL[x.wallet2][0] : "", x.amount2 || "", x.cat, x.memo].map(q).join(","); }).join("\n"), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([c], { type: "text/csv" })); a.download = "도쿄여행_가계부.csv"; a.click(); });
  }
