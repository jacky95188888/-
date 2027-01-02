/* Tianheng fictional reading guide. Independent state; never invokes formal renderer or changes input. */
(function(root){'use strict';
const FIXTURE=Object.freeze({year:1970,month:7,day:15,hour:12,minute:0,sex:'男',ziSchool:'late'});
const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥';
function example(chart,engine){const r=chart.analyze({...FIXTURE});const advanced=engine.safeAnalyze(r.pillars);return{r,advanced:advanced.ok?advanced.data:null}}
function annual(r,year){const y=r.dayun.list.find(v=>year>=v.startYear&&year<v.startYear+10);return {before:G[(year-5)%10]+Z[(year-5)%12],after:G[(year-4)%10]+Z[(year-4)%12],yun:y?y.gan+y.zhi+'大運':'未涵蓋',range:y?y.startYear+'–'+(y.startYear+9):'不套用其他大運'}}
root.TianhengBaziGuideV1={FIXTURE,example,annual};
if(typeof module!=='undefined'&&module.exports)module.exports=root.TianhengBaziGuideV1;
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),panel=$('guide-panel'),opener=$('guide-open');if(!panel||!opener)return;
let model=null,step=0,selected=2,year=2027;
function text(id,value){$(id).textContent=value}
function node(tag,value,cls){const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=value;return e}
function renderPillars(){const box=$('guide-pillars');box.replaceChildren();model.r.details.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.dataset.pillar=String(i);b.dataset.day=String(i===2);b.setAttribute('aria-pressed',String(i===selected));b.setAttribute('aria-label','查看'+p.label+' '+p.gan+p.zhi);b.append(node('small',p.label),node('strong',p.gan,'guide-gan'),node('strong',p.zhi,'guide-zhi'),node('span',p.ganElement+'／'+p.zhiElement));b.addEventListener('click',()=>{selected=i;readPillar()});box.append(b)});readPillar()}
function readPillar(){const p=model.r.details[selected],box=$('guide-pillar-reading');box.replaceChildren(node('b',p.label+' · '+p.gan+p.zhi+(selected===2?'（日主所在）':'')),node('p','天干 '+p.gan+'：'+p.tenGod+' ｜ 地支 '+p.zhi+' ｜ 藏干：'+p.hidden.map(x=>x.gan+' '+x.tenGod).join('、')));document.querySelectorAll('[data-pillar]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pillar===selected)))}
function renderYear(){const a=annual(model.r,year);text('guide-base-layer',model.r.pillars.map(p=>p.gan+p.zhi).join(' · '));text('guide-yun-layer',a.yun);text('guide-yun-range',a.range);text('guide-year-layer','立春前 '+a.before+' → 立春後 '+a.after);document.querySelectorAll('[data-guide-year]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.guideYear===year)))}
function showStep(i){step=i;const r=model.r,p=r.details[2],month=r.details[1],adv=model.advanced;const lessons=[
 ['第一章 · 讀原盤','先找日主，再看其他柱','此示例日柱是 '+p.gan+p.zhi+'，上格天干 '+p.gan+' 是日主（'+p.ganElement+'）。年、月、時三柱也各有天干與地支。','點按年、月、日、時任一柱，看十神與藏干；日主是傳統判讀的參照點，不代表人格分類。'],
 ['第二章 · 看依據','月份與藏干怎麼讀','月柱 '+month.gan+month.zhi+'，月支 '+month.zhi+' 是本排盤的月令。地支 '+month.zhi+' 藏干：'+month.hidden.map(x=>x.gan+' '+x.tenGod+' '+x.weight).join('、')+'。'+(adv?'進階格局依據列出月令 '+adv.geJu.yueLingDiZhi+'、格局 '+adv.geJu.geJu+'。':'進階格局本次待核。'),'五行扶助比例 '+(r.strength.ratio*100).toFixed(1)+'% 是現有模型的結構判讀，藏干權重是本站約定，不等於物理量，也不是命好壞或能力分數。格局、通根、調候可能有不同證據，應分層核對。'],
 ['第三章 · 讀時序','同一原局，年度會變','原局不隨查詢年份改變；十年大運是較長時段，流年是特定年度的干支。','切換 2026、2027、2028 觀察：原局不變，年度對應大運依起運年份切換；流年於立春分界，不是國曆元旦。']
 ];const l=lessons[step];text('guide-lesson-label',l[0]);text('guide-lesson-title',l[1]);$('guide-lesson-body').replaceChildren(node('p',l[2]),node('p',l[3],'guide-proof'));document.querySelectorAll('[data-guide-step]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.guideStep===step)));$('guide-years').classList.toggle('hidden',step!==2);$('guide-prev').disabled=step===0;$('guide-next').disabled=step===2;if(step===1){selected=1;readPillar()}if(step===2)renderYear()}
function focusSection(target){target.focus({preventScroll:true});target.scrollIntoView({behavior:root.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
opener.addEventListener('click',()=>{try{model=example(root.TianhengBaziChartV1,root.TianhengBaziEngine);step=0;selected=2;year=2027;renderPillars();showStep(0);document.body.classList.add('guide-mode');panel.classList.remove('hidden');opener.setAttribute('aria-expanded','true');focusSection(panel)}catch(e){opener.textContent='示例暫不可用，仍可正式排盤'}});opener.setAttribute('aria-expanded','false');
$('guide-exit').addEventListener('click',()=>{document.body.classList.remove('guide-mode');panel.classList.add('hidden');opener.setAttribute('aria-expanded','false');focusSection($('input-panel'))});
document.querySelectorAll('[data-guide-step]').forEach(b=>b.addEventListener('click',()=>showStep(+b.dataset.guideStep)));
document.querySelectorAll('[data-guide-year]').forEach(b=>b.addEventListener('click',()=>{year=+b.dataset.guideYear;renderYear()}));
$('guide-prev').addEventListener('click',()=>{if(step>0){showStep(step-1);document.querySelector('[data-guide-step="'+step+'"]').focus()}});$('guide-next').addEventListener('click',()=>{if(step<2){showStep(step+1);document.querySelector('[data-guide-step="'+step+'"]').focus()}});
})(typeof window!=='undefined'?window:globalThis);