'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),h=require('./tianheng-habitat-v1.js');
const step=(s,a,v)=>h.stateFor(s,a,v);
let s=h.initial();assert.equal(s.orientation,'unknown');assert.equal(h.intersectsStudioDoor(s),true);assert.match(h.observations(s).title,/重疊/);
const oldObjects=h.layoutObjects(s);s=step(s,'layer','culture');assert.deepEqual(h.orientationLabels(s),[]);assert.match(h.svgFor(s),/未設定方向/);assert.equal(h.intersectsStudioDoor(s),true);
for(const d of ['north','east','south','west']){s=step(s,'orientation',d);assert.equal(h.orientationLabels(s).length,8);assert.deepEqual(h.layoutObjects(s),oldObjects);assert.equal(h.intersectsStudioDoor(s),true)}
s=step(s,'layout','alternate');assert.equal(h.intersectsStudioDoor(s),false);assert.match(h.observations(s).title,/移出/);s=step(s,'layer','modern');assert.equal(s.layout,'alternate');assert.deepEqual(h.orientationLabels(s),[]);
s=step(s,'reset');assert.equal(s.room,'studio');assert.equal(s.layout,'original');assert.equal(h.intersectsStudioDoor(s),true);
s=step(s,'room','living');assert.deepEqual(s,h.initial('living'));const livingObjects=h.layoutObjects(s);
for(const v of ['none','one','both']){s=step(s,'window',v);assert.deepEqual(h.layoutObjects(s),livingObjects);assert.match(h.observations(s).observe,/開窗|開口/)}
assert.match(h.svgFor(s),/可能交換路徑/);s=step(s,'layout','alternate');assert.notDeepEqual(h.layoutObjects(s),livingObjects);assert.match(h.observations(s).title,/窗前空間/);
s=step(s,'noMove',true);assert.match(h.observations(s).action,/不必搬動/);s=step(s,'room','study');assert.deepEqual(s,h.initial('study'));const studyObjects=h.layoutObjects(s);
for(const v of ['morning','afternoon','night']){s=step(s,'period',v);assert.deepEqual(h.layoutObjects(s),studyObjects)}
assert.match(h.observations(s).observe,/夜間/);s=step(s,'layout','alternate');assert.match(h.observations(s).title,/側向/);assert.notDeepEqual(h.layoutObjects(s),studyObjects);
for(const k of Object.keys(h.cases)){for(const l of ['original','alternate']){let a={...h.initial(k),layout:l};assert.match(h.svgFor(a),/planSvgTitle/);assert.match(h.svgFor(a),/planSvgDesc/);assert.ok(h.observations(a).limit.length>12);assert.doesNotMatch(h.svgFor(a),/NaN|undefined/)}} 
const home=fs.readFileSync('index.html','utf8'),page=fs.readFileSync('tianheng-habitat-v1.html','utf8'),script=fs.readFileSync('tianheng-habitat-v1.js','utf8');
assert.match(home,/class="gateway-item habitat-entry"/);assert.match(home,/tianheng-bazi-chart-v1.html/);assert.match(page,/href="\.\/"/);assert.match(page,/tianheng-bazi-chart-v1.html/);assert.match(page,/方向未設定/);assert.match(page,/未量測實際採光、氣流/);assert.match(page,/abri.gov.tw/);assert.doesNotMatch(script,/fetch\(|localStorage|sessionStorage|XMLHttpRequest/);
console.log('PASS 3 demo rooms, 6 layouts, 4 orientation mappings, door overlap, window/period, reset/room isolation, no-move, source links and no network/storage');
