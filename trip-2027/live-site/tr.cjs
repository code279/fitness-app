const {chromium}=require('playwright');const fs=require('fs');const U='http://localhost:8803',K=fs.readFileSync('.key','utf8').trim(),C=fs.readFileSync('../tokyo-pick/.admincode','utf8').trim();const ok=(n,c,x)=>console.log(c?'PASS':'FAIL',n,c?'':String(x||'').slice(0,500));
(async()=>{const b=await chromium.launch();const errs=[];const T=(p,s)=>p.innerText(s);const post=(p,u,d)=>p.evaluate(async([u,d])=>(await fetch(u,{method:'POST',body:JSON.stringify(d)})).json(),[u,d]);
const open=async(who,w)=>{const p=await (await b.newContext({viewport:{width:w,height:844}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));await p.goto(U+'/?k='+K);await p.click(`[data-a=name][data-v="${who}"]`);await p.waitForTimeout(400);return p};
const fsV=JSON.parse(fs.readFileSync('vals.json','utf8'));const {execFileSync}=require('child_process');execFileSync('python3',['-c',`
import sqlite3,glob,json
V=json.load(open('vals.json'))
for f in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True):
    c=sqlite3.connect(f)
    try:
        c.execute("delete from go_pick where meal='todo'"); c.execute("delete from go_done where id like 'r%'")
        for k in V: c.execute('insert or replace into go_set values (?,?)',(k,V[k]))
        c.commit()
    except Exception as e: pass
`]);
const p=await open('오룡이',390),q=await open('이룡이',360),z=await open('육룡이',390);
ok('담당 첫 화면',/후발대 항공권 3명/.test(await T(p,'#today')));ok('팀원 첫 화면',/내 항공권 확인하기/.test(await T(q,'#today'))&&!/시부야 스카이 표/.test(await T(q,'#today')),await T(q,'#today'));
for(const x of[p,q,z]){await x.click('.tabs a[href="#prep"]');await x.waitForTimeout(300)}
ok('담당 목록은 오룡이만',/준비 담당이 할 일/.test(await T(p,'#res'))&&!(await T(q,'#res')).trim()&&!(await T(z,'#res')).trim());ok('팀원 할 일 9개',(await q.locator('#todo > ol > li').count())===9);ok('선발대는 항공권 대신 교통카드',(await z.locator('#todo > ol > li').count())===9&&/교통카드/.test(await T(z,'#todo')));
await q.click('#todo details[data-t=t8] summary');ok('비짓재팬웹 단계',/1\. 계정 만들기[\s\S]*5\. QR 저장/.test(await T(q,'#todo')));ok('후발대 값',/322/.test(await T(q,'.vals'))&&/WAKIAIAI/.test(await T(q,'.vals')));await z.click('#todo details[data-t=t8] summary');ok('선발대 값',/324/.test(await T(z,'.vals'))&&/COCOCHI/.test(await T(z,'.vals')));
ok('360 폭',await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0);
await q.click('[data-a=todo][data-v=t8]');await q.waitForTimeout(600);ok('끝냄, 설명은 열린 채',await q.isVisible('#todo details[data-t=t8] ol >> nth=0')&&/8개 남았습니다/.test(await T(q,'#todo')),(await T(q,'#todo')).slice(0,200));
await p.reload();await p.waitForTimeout(900);ok('담당이 현황을 봄',/비짓재팬웹\(Visit Japan Web\) 등록하기\s*1명 끝냄, 남은 사람: 일룡이, 삼룡이, 사룡이, 오룡이, 육룡이/.test(await T(p,'#res')),await T(p,'#res'));
await q.addStyleTag({content:'.tabs,header{position:static!important}'});await (await q.$('#todo')).screenshot({path:'r-todo.png'});await (await p.$('#res')).screenshot({path:'r-org.png'});
await p.click('[data-a=done][data-v=r2]');await p.waitForTimeout(500);ok('담당 표시',/남은 일은 10개/.test(await T(p,'#res')));const j=await post(p,'/api/admin',{code:C,action:'reset'});ok('초기화해도 유지',!!j.done.r2&&j.picks.some(x=>x.meal==='todo'));
const n=await (await b.newContext()).newPage();await n.goto(U+'/prep');await n.waitForTimeout(400);ok('링크 없으면 할 일 숨김',!/항공권 여섯/.test(await T(n,'#prep'))&&/비짓재팬웹\(Visit Japan Web\) 등록하기/.test(await T(n,'#prep'))&&!/OYADO|WAKIAIAI/.test(await n.content())&&/패스를 안 사는 이유/.test(await T(n,'#prep')));ok('오류 없음',!errs.length,errs.join());await b.close()})().catch(e=>{console.log('FAIL',e.stack.slice(0,700));process.exit(1)})
