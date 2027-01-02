const assert=require('node:assert/strict'),fs=require('node:fs');
const page=fs.readFileSync('index.html','utf8');
const nav=page.match(/<nav class="home-gateway intent-map"[\s\S]*?<\/nav>/)[0];
const expected=['#form','compat.html','./tianheng-wenshi-qa-v1.html?v=20260901-narrative1','./tianheng-meihua-qa-v1.html?v=20260901-narrative1','./tianheng-name-v1.html?v=20260902-name1','./tianheng-rename-v1.html?v=20260902-name1','./tianheng-bazi-chart-v1.html?v=20260910-chart2','./tianheng-bazi-chart-v1.html?focus=annual&amp;v=20260910-chart2','./tianheng-habitat-v1.html?v=20270101','./tianheng-life-story-v1.html?v=20260911-life3'];
for(const href of expected){assert.equal(nav.split('href="'+href+'"').length-1,1,href);if(!href.startsWith('#')) assert.ok(fs.existsSync(href.split('?')[0]),href)}
assert.equal((nav.match(/id="dailyEntry"/g)||[]).length,1);
assert.ok(page.includes("document.getElementById('dailyEntry').addEventListener('click'"));
for(const id of ['intent-self','intent-question','intent-relations','intent-space']){assert.ok(nav.includes('href="#'+id+'"'));assert.ok(nav.includes('id="'+id+'"'))}
assert.equal((nav.match(/class="gateway-item/g)||[]).length,10);
assert.ok(nav.includes('非真實前世判定'));
assert.ok(nav.includes('六次三枚銅錢')&&nav.includes('提問時間或兩數'));
assert.ok(fs.existsSync('tianheng-home-intents-v1.css'));
console.log('Tianheng home routes, chapter index, and method labels PASS');
