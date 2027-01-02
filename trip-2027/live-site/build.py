import json,hashlib
food=json.dumps(json.load(open('food.json')),ensure_ascii=False,separators=(',',':'))
import re
P=re.sub(r'^export ','',open('/home/user/fitness-app/trip-2027/budget-app/web/parse.js',encoding='utf-8').read(),flags=re.M)
P=P[:P.index('// ── 카드 내역 여러 건')]
P='(function () {\n'+'\n'.join(l for l in P.split('\n') if not l.strip().startswith('//'))+'\nreturn { parseReceipt: parseReceipt };\n})()'
app=open('app.js',encoding='utf-8').read().replace('__MONEY__',open('money.js',encoding='utf-8').read().replace('__PARSE__',P).rstrip()).replace('__FOOD__',food).replace('__NEAR__',open('near.json',encoding='utf-8').read()).rstrip()
assert '</script' not in app
html=open('page.html',encoding='utf-8').read().replace('__APP__',app)
body=open('body.src.js',encoding='utf-8').read().replace('__ADMIN_CODE__',open('../tokyo-pick/.admincode').read().strip()).replace('__TRIP_KEY__',open('.key').read().strip())
open('index.html','w',encoding='utf-8').write(html);open('body.js','w',encoding='utf-8').write(body)
open('worker.js','w',encoding='utf-8').write('const HTML = '+json.dumps(html,ensure_ascii=False)+';\n'+body)
print(len(html),hashlib.sha256(html.encode()).hexdigest(),hashlib.sha256(body.encode()).hexdigest())
