const {chromium}=require('playwright');const fs=require('fs');const U=process.argv[2]||'http://localhost:8803',LIVE=!U.includes('localhost');const K=fs.readFileSync('.key','utf8').trim();
const ok=(n,c,x)=>console.log(c?'PASS':'FAIL',n,c?'':(x||''));
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost'}});const errs=[];
async function open(who,when,path='/',w=390,geo){const c=await b.newContext({ignoreHTTPSErrors:true,viewport:{width:w,height:844},locale:'ko-KR',geolocation:geo,permissions:geo?['geolocation']:[],});const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));if(when)await p.clock.install({time:new Date(when)});await p.goto(U+path+(path.includes('?')?'':'?k='+K),{waitUntil:'domcontentloaded'});if(who){await p.click(`#names [data-v="${who}"]`)}await p.waitForTimeout(1200);return p}
const T=(p,s)=>p.innerText(s);const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await Promise.all([(async()=>{ // 출발 전
 const p=await open('일룡이');ok('D-day',/출발까지 \d+일/.test(await T(p,'#today')),await T(p,'#today'));ok('현재 폭',await wide(p)<=0);ok('할 일 3개',/다음에 할 일/.test(await T(p,'#today'))&&(await p.locator('#today .res > li').count())===3);await p.screenshot({path:'v0.png',fullPage:true});
 ok('가계부 탭 없음',!(await p.isVisible('#tabMoney')));for(const n of['food','prep','plan']){await p.click(`.tabs a[href="#${n}"]`);await p.waitForTimeout(250);ok('출발 전 '+n+' 탭',(await T(p,'#'+n)).length>150)}await p.click('.tabs a[href="#today"]');await p.waitForTimeout(250);
 await p.click('[data-a=view][data-v="15"]');ok('연습',/연습 화면/.test(await T(p,'#today'))&&/쓰키지 장외시장까지 갑니다/.test(await T(p,'#today')));await p.click('.go[data-a=done]');ok('연습 다음',/쓰키지 장외시장/.test(await T(p,'.now h1')));
 for(const t of['food','plan','prep']){await p.click(`.tabs a[href="#${t}"]`);await p.waitForTimeout(250);ok(t+' 폭',await wide(p)<=0);await p.screenshot({path:`v-${t}.png`,fullPage:true})}
 await p.click('.tabs a[href="#plan"]');await p.waitForTimeout(300);ok('일정 교통',/9.7km · 35분쯤 · 두 대 약 9,600엔/.test(await T(p,'#plan')),(await T(p,'#plan')).slice(0,300));})(),
(async()=>{const p=await open(null,null,'/prep?x=1');ok('준비는 키 없이',await p.isVisible('#prep')&&/패스를 안 사는 이유/.test(await T(p,'#prep')));await p.click('.tabs a[href="#food"]');await p.waitForTimeout(300);ok('키 없으면 막힘',await p.isVisible('#gate')&&!(await p.isVisible('#food')))})(),
(async()=>{const p=await open('사룡이','2027-01-14T02:55:00Z','/',360);ok('후발대 14일',/청주공항 출발/.test(await T(p,'#today'))&&!/메이지/.test(await T(p,'#today')));ok('360폭',await wide(p)<=0);const q=await open('오룡이','2027-01-13T04:00:00Z');ok('선발대 13일',/수요일/.test(await T(q,'#today')));const r=await open('일룡이','2027-01-13T04:00:00Z');ok('후발대 13일 대기',/선발대가 떠나는 날/.test(await T(r,'#today')))})()]);
if(!LIVE){const a=await open('일룡이','2027-01-15T00:20:00Z'),c=await open('육룡이','2027-01-15T00:20:00Z','/',390,{latitude:35.6650,longitude:139.7700});
 ok('15일 자동',/15일 금요일/.test(await T(a,'#today'))&&/이동 중/.test(await T(a,'.now')));await a.waitForTimeout(6000);await a.screenshot({path:'v-move.png',fullPage:true});
 await a.click('[data-a=driver]');ok('기사님',/築地場外市場/.test(await T(a,'#dlg')));await a.screenshot({path:'v-driver.png'});await a.click('[data-a=close]');
 await a.click('.go[data-a=done]');await a.waitForTimeout(600);await a.click('.go[data-a=done]');await a.waitForTimeout(600);ok('식사 화면',/점심은 스시/.test(await T(a,'.now h1')));
 await c.clock.runFor(16000);await c.waitForTimeout(800);ok('다른 폰 동기화',/점심은 스시/.test(await T(c,'.now h1')),await T(c,'.now h1'));
 await c.click('.near [data-a=loc]');await c.waitForTimeout(1000);ok('내 위치 정렬',/내 위치에서/.test(await T(c,'.foods')));
 await c.click('.foods li:first-child [data-a=pick]');await c.waitForTimeout(500);await a.clock.runFor(16000);await a.waitForTimeout(800);ok('투표 공유',/1명이 골랐습니다: 육룡이/.test(await T(a,'.foods')));
 await a.click('[data-a=fix][data-v="l15:sushisei"]');await a.waitForTimeout(500);ok('정하기',/정한 곳: 스시세이 본점/.test(await T(a,'.now')));await a.screenshot({path:'v-meal.png'});
 await a.click('[data-a=say][data-v="l15:sushisei"]');ok('예약 문장',/1月15日\(金\) 12時に、大人6名/.test(await T(a,'#dlg')),await T(a,'#dlg'));await a.screenshot({path:'v-say.png'});await a.click('[data-a=close]');
 await a.click('[data-a=undo]');await a.waitForTimeout(600);ok('되돌리기',/쓰키지 장외시장/.test(await T(a,'.now h1')));
 const ad=await open(null,null,'/admin?z=1');await ad.fill('#adc','000000');await ad.click('#adg');await ad.waitForTimeout(400);ok('관리자 오류',/맞지 않습니다/.test(await T(ad,'#adm')));await ad.fill('#adc',fs.readFileSync('../tokyo-pick/.admincode','utf8').trim());await ad.click('#adg');await ad.waitForTimeout(500);await ad.fill('#s_h14','東京都新宿区');await ad.fill('#s_notice','8시에 1층에서 만나요');await ad.click('#ads');await ad.waitForTimeout(500);ok('관리자 저장',/저장했습니다/.test(await T(ad,'#adm')));await ad.click('#adr');await ad.click('#adr');await ad.waitForTimeout(500);
 await a.clock.runFor(16000);await a.waitForTimeout(800);ok('공지와 초기화',/8시에 1층/.test(await T(a,'#today'))&&/쓰키지 장외시장까지/.test(await T(a,'.now h1')));
 const r=await a.evaluate(async()=>(await fetch('/api/state',{method:'POST',body:'{"k":"nope"}'})).status);ok('틀린 키 401',r===401)}
ok('스크립트 오류 없음',!errs.length,errs.join('|'));await b.close()})().catch(e=>{console.log('FAIL 중단',e.stack.slice(0,900));process.exit(1)})
