import json,hashlib
food=json.dumps(json.load(open('food.json')),ensure_ascii=False,separators=(',',':'))
app=open('app.js',encoding='utf-8').read().replace('__FOOD__',food).rstrip()
assert '</script' not in app
html=open('page.html',encoding='utf-8').read().replace('__APP__',app)
body=open('body.src.js',encoding='utf-8').read().replace('__ADMIN_CODE__',open('../tokyo-pick/.admincode').read().strip()).replace('__TRIP_KEY__',open('.key').read().strip())
open('index.html','w',encoding='utf-8').write(html);open('body.js','w',encoding='utf-8').write(body)
open('worker.js','w',encoding='utf-8').write('const HTML = '+json.dumps(html,ensure_ascii=False)+';\n'+body)
print(len(html),hashlib.sha256(html.encode()).hexdigest(),hashlib.sha256(body.encode()).hexdigest())
