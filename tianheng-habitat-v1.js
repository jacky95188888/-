/* Tianheng Habitat demo data and UI. No real-address, storage or network inputs. */
(function(root){'use strict';
const cases={
 studio:{index:'01',title:'小坪數套房',subject:'只移動示意衣櫃，門窗和床桌保持原位。',originalLabel:'櫃體靠入口',alternateLabel:'櫃體移至右牆',door:{x:270,y:235,r:50,side:'bottom-right'},windows:[{side:'top',a:62,b:132}],fixed:[{type:'bed',x:62,y:92,w:69,h:108,label:'床'},{type:'desk',x:148,y:56,w:65,h:29,label:'書桌'},{type:'chair',x:168,y:90,w:25,h:19,label:'椅'}],
 move:{type:'cabinet',label:'衣櫃',original:{x:231,y:184,w:35,h:43},alternate:{x:238,y:80,w:29,h:65}},
 original:{title:'示意家具與開門範圍重疊',text:'示意櫃體與入口門開啟範圍重疊，請留意平常開門或通過時是否受阻。',observe:'留意門片是否會碰到物品，以及通過時是否需要踩跨或繞過家具。',action:'先在原配置觀察；若家具可安全挪動，可比較示範的替代位置。'},
 alternate:{title:'圖中櫃體已移出開門區',text:'圖中櫃體已移出門的開啟區；實際家具尺寸及門片仍需現場確認。',observe:'圖上開門範圍不再與此櫃體相交，請現場檢查門片及通過空間。',action:'不拆牆、不移動固定設備；可先比較位置或記錄問題，必要時向管理者與專業人士討論。'},
 limit:'本圖不是建築尺寸或消防避難圖，不能判定實際通路寬度、無障礙或逃生合規。'},
 living:{index:'02',title:'家人共用客廳',subject:'只移動高櫃；可選開窗概念狀態觀察相對位置。',originalLabel:'高櫃靠右窗',alternateLabel:'高櫃靠上牆',door:{x:60,y:40,r:45,side:'top-left'},windows:[{side:'left',a:101,b:158},{side:'right',a:101,b:158}],fixed:[{type:'sofa',x:61,y:176,w:98,h:42,label:'沙發'},{type:'table',x:132,y:121,w:58,h:34,label:'矮桌'},{type:'chair',x:201,y:181,w:38,h:34,label:'座椅'}],
 move:{type:'cabinet',label:'高櫃',original:{x:231,y:94,w:34,h:66},alternate:{x:180,y:48,w:70,h:24}},
 original:{title:'右窗附近有大型家具',text:'右窗附近有大型家具，先確認窗戶是否能安全操作。',observe:'平常需要挪開家具才能開窗嗎？窗外條件適合時，再留意開口附近的感受。',action:'先確認窗戶能否安全操作；不必為完成示範而開窗，也不要變動消防門或煙控設備。'},
 alternate:{title:'示例窗前空間較清楚',text:'示例讓窗前空間較清楚；實際氣流仍受室外風、鄰棟和開口影響。',observe:'比較窗戶前方是否較好操作。即使兩側開口，仍不保證形成穿越整間房的氣流。',action:'只在天候、戶外空氣、治安及防墜安全適合的情況下，觀察原有門窗操作前後的感受。'},
 limit:'圖中開窗狀態不是流體模擬，不能計算風速、風量、室內空氣品質或保證通風。'},
 study:{index:'03',title:'日常閱讀書房',subject:'只調整書桌與椅子示意位置，門窗及書櫃不動。',originalLabel:'書桌面向窗戶',alternateLabel:'書桌側向窗戶',door:{x:60,y:235,r:45,side:'bottom-left'},windows:[{side:'top',a:120,b:211}],fixed:[{type:'cabinet',x:245,y:65,w:20,h:111,label:'書櫃'}],
 move:{type:'desk',label:'書桌',original:{x:126,y:79,w:84,h:31},alternate:{x:156,y:107,w:32,h:79}},
 original:{title:'閱讀方向朝向窗戶',text:'閱讀方向朝向窗戶；觀察自己常用時段的亮度或反光。',observe:'紙面與螢幕是否看得清楚？窗戶方向與閱讀視線相近，實際反光仍取決於現場條件。',action:'用平常讀書或看螢幕的方式，先觀察是否有反射、視線不舒服的情況。'},
 alternate:{title:'書桌改為側向窗戶',text:'書桌改為側向窗戶後，視線方向改變；請觀察閱讀與螢幕是否更方便。',observe:'相對方向不同，可能有不同的反光情況，但不代表一定更亮、更舒適。',action:'若可安全調整，試著比較原位置與替代位置；也可先調整既有窗簾、照明或螢幕方向。'},
 limit:'不提供照度、日照角度、學業成果或健康改善預測；實際光線受日期、天候、方向、遮擋和人工光影響。'}
};
const directions={north:0,east:2,south:4,west:6},compass=['北','東北','東','東南','南','西南','西','西北'];
const initial=(room='studio')=>({room,layer:'modern',orientation:'unknown',layout:'original',window:'none',period:'morning',noMove:false});
function stateFor(s,action,value){
 if(action==='room'&&cases[value])return s.room===value?s:initial(value);
 if(action==='reset')return {...s,layout:'original',window:'none',period:'morning',noMove:false};
 if(action==='layer'&&['modern','culture'].includes(value))return {...s,layer:value};
 if(action==='orientation'&&(value==='unknown'||Object.prototype.hasOwnProperty.call(directions,value)))return {...s,orientation:value};
 if(action==='layout'&&['original','alternate'].includes(value))return {...s,layout:value};
 if(action==='window'&&['none','one','both'].includes(value))return {...s,window:value};
 if(action==='period'&&['morning','afternoon','night'].includes(value))return {...s,period:value};
 if(action==='noMove')return {...s,noMove:!!value};
 return s;
}
function layoutObjects(s){const c=cases[s.room],items=[...c.fixed,{type:c.move.type,label:c.move.label,...c.move[s.layout]}];if(s.room==='study')items.push(s.layout==='original'?{type:'chair',x:151,y:119,w:33,h:25,label:'椅'}:{type:'chair',x:201,y:129,w:28,h:32,label:'椅'});return items}
function intersectsStudioDoor(s){if(s.room!=='studio')return false;const c=cases.studio,rect=c.move[s.layout],d=c.door;const x=Math.max(rect.x,d.x-d.r),y=Math.max(rect.y,d.y-d.r),right=Math.min(rect.x+rect.w,d.x),bottom=Math.min(rect.y+rect.h,d.y);return x<right&&y<bottom&&(d.x-right)**2+(d.y-bottom)**2<d.r*d.r}
function orientationLabels(s){if(s.layer!=='culture'||s.orientation==='unknown')return [];return compass.map((_,i)=>compass[(directions[s.orientation]+i)%8])}
function observations(s){
 const c=cases[s.room],v=c[s.layout];let kind=s.room==='studio'?(intersectsStudioDoor(s)?'attention':'clear'):s.room==='living'&&s.layout==='original'?'attention':'neutral',observe=v.observe,action=v.action;
 if(s.room==='living')observe+=' '+({none:'目前設定尚未開窗，只顯示固定窗戶位置。',one:'單側開口也可能出現空氣交換；圖面不能判定強度。',both:'示意上有兩處可能交換的開口；虛線不代表氣流實測。'}[s.window]);
 if(s.room==='study')observe+=' '+({morning:'上午：留意平常閱讀時的紙面及螢幕。',afternoon:'下午：留意同一位置的亮度及反射是否有變化。',night:'夜間：留意既有照明和螢幕反射；本圖不模擬日照。'}[s.period]);
 if(s.noMove)action='先保留原有家具，不必搬動、購買或拆改。'+(s.room==='studio'?'記錄門片與物品是否相碰，必要時向管理者或合格專業人士討論。':s.room==='living'?'在原位置觀察門窗是否能安全操作，記下可能的阻礙。':'在原位置使用平常照明與窗簾，觀察紙面和螢幕的反射。');
 return {kind,title:v.title,text:v.text,observe,action,limit:c.limit};
}
const esc=x=>String(x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rounded=(x,y,w,h,fill='#e5d5b8',stroke='#604f3e',r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>';
const txt=(x,y,label,size=10,fill='#392e24',weight=700)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="middle" dominant-baseline="middle">'+esc(label)+'</text>';
function furniture(o,selected,risk){
 const {x,y,w,h,type,label}=o;let line='#705c43',fill=selected?'#ddbe88':'#e7dac4',s='<g class="furniture" data-item="'+esc(label)+'" data-x="'+x+'" data-y="'+y+'">';
 s+=rounded(x,y,w,h,fill,risk?'#a34737':line,3);
 if(type==='bed'){s+=rounded(x+4,y+4,w-8,22,'#f9f1df',line,2)+rounded(x+4,y+29,w-8,h-34,'#c9d5bc',line,2);s+=txt(x+w/2,y+h-17,label);}
 else if(type==='cabinet'){if(w>h){for(let i=1;i<3;i++)s+='<path d="M'+(x+w*i/3)+' '+(y+2)+'V'+(y+h-2)+'" stroke="'+line+'" fill="none"/>';}else{for(let i=1;i<3;i++)s+='<path d="M'+(x+2)+' '+(y+h*i/3)+'H'+(x+w-2)+'" stroke="'+line+'" fill="none"/>';}s+=txt(x+w/2,y+h/2,label,w<25?9:10,'#342719');}
 else if(type==='desk'){s+=rounded(x+4,y+4,w-8,h-8,'#f4e4c5',line,2)+txt(x+w/2,y+h/2,label);}
 else if(type==='sofa'){s+=rounded(x+5,y+12,w-10,h-17,'#c9d5bc',line,4)+rounded(x+3,y+3,w-6,10,'#aebb9f',line,2)+txt(x+w/2,y+h-10,label);}
 else if(type==='chair'){s+=rounded(x+3,y+3,w-6,h-6,'#c9d5bc',line,3)+txt(x+w/2,y+h/2,label,w<30?9:10);}
 else s+=txt(x+w/2,y+h/2,label);
 if(selected)s+='<circle cx="'+(x+w-4)+'" cy="'+(y+4)+'" r="2.9" fill="'+(risk?'#a34737':'#86623c')+'"/>';
 return s+'</g>';
}
function doorShape(d,modern){
 let a,b,c;
 if(d.side==='bottom-right'){a=[d.x-d.r,d.y];b=[d.x,d.y-d.r];c=1}
 else if(d.side==='bottom-left'){a=[d.x+d.r,d.y];b=[d.x,d.y-d.r];c=0}
 else {a=[d.x+d.r,d.y];b=[d.x,d.y+d.r];c=1}
 return '<path d="M'+d.x+' '+d.y+'L'+a.join(' ')+'A'+d.r+' '+d.r+' 0 0 '+c+' '+b.join(' ')+'Z" fill="'+(modern?'#b7d4ce77':'#d9cbb545')+'" stroke="'+(modern?'#337184':'#86623c')+'" stroke-width="1.3" stroke-dasharray="3 3"/><path d="M'+d.x+' '+d.y+'L'+b.join(' ')+'" stroke="#182434" stroke-width="2.2" stroke-linecap="round"/><path d="M'+d.x+' '+d.y+'L'+a.join(' ')+'" stroke="#f7f2e8" stroke-width="4.5"/><circle cx="'+d.x+'" cy="'+d.y+'" r="2.4" fill="#182434"/>';
}
function svgFor(s){
 const c=cases[s.room],modern=s.layer==='modern',overlap=intersectsStudioDoor(s),doorText={ 'bottom-right':'圖下側靠右','bottom-left':'圖下側靠左','top-left':'圖上側靠左' }[c.door.side],windowsText=c.windows.map(w=>({top:'圖上側',left:'圖左側',right:'圖右側'}[w.side])+'窗').join('、'),furnitureText=layoutObjects(s).map(o=>{const mx=o.x+o.w/2,my=o.y+o.h/2;return o.label+'在圖'+(my<105?'上側':my>172?'下側':'中段')+(mx<122?'靠左':mx>199?'靠右':'中央')}).join('、');let out='<title id="planSvgTitle">'+esc(c.title)+'・'+esc(c[s.layout+'Label'])+'</title><desc id="planSvgDesc">'+esc('入口位於'+doorText+'；'+windowsText+'。'+furnitureText+'。'+c[s.layout].text)+' '+esc(s.orientation==='unknown'?'方向未設定。':'圖上方方向由使用者自行設定為'+({north:'北',east:'東',south:'南',west:'西'}[s.orientation])+'。')+' 牆、門、窗與家具僅為虛構平面；未量測。'+'</desc><defs><pattern id="planGrid" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M11 0H0V11" fill="none" stroke="#a89a801c" stroke-width="0.7"/></pattern><marker id="readingArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#306f68"/></marker></defs><rect x="45" y="40" width="230" height="195" rx="2" fill="#fbf5e8" stroke="#182434" stroke-width="3.5"/><rect x="47" y="42" width="226" height="191" fill="url(#planGrid)"/>';
 out+=doorShape(c.door,modern);
 c.windows.forEach((w,i)=>{let x1,x2,y1,y2;if(w.side==='top'){x1=w.a;x2=w.b;y1=y2=40}else if(w.side==='left'){x1=x2=45;y1=w.a;y2=w.b}else{x1=x2=275;y1=w.a;y2=w.b}
 const active=s.room!=='living'||s.window==='both'||(s.window==='one'&&i===0);out+='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#f7f2e8" stroke-width="6"/><path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+(modern&&active?'#337184':'#8e9d99')+'" stroke-width="4" stroke-linecap="round"/>';
 if(w.side==='top')out+=txt((w.a+w.b)/2,32,'窗',10,'#337184');else if(w.side==='left')out+=txt(35,(w.a+w.b)/2,'窗',10,'#337184');else out+=txt(285,(w.a+w.b)/2,'窗',10,'#337184');
 });
 if(modern&&s.room==='studio')out+='<path d="M245 227L212 174L177 160L155 143" fill="none" stroke="#306f68" stroke-width="1.9" stroke-dasharray="4 4"/>'+txt(191,173,'可能通路',9,'#306f68');
 if(modern&&s.room==='living'&&s.window==='both')out+='<path d="M48 129L272 129" fill="none" stroke="#306f68" stroke-width="1.9" stroke-dasharray="4 4"/>'+txt(160,111,'可能交換路徑',9,'#306f68');
 if(modern&&s.room==='living'&&s.window==='one')out+='<path d="M48 129L106 129" fill="none" stroke="#306f68" stroke-width="1.9" stroke-dasharray="4 4"/>';
 layoutObjects(s).forEach(o=>out+=furniture(o,o.label===c.move.label,overlap&&o.label===c.move.label));
 if(modern&&s.room==='study'){const arrow=s.layout==='original'?'M168 154L168 55':'M232 145L135 145';out+='<path d="'+arrow+'" fill="none" stroke="#306f68" stroke-width="1.9" stroke-dasharray="4 3" marker-end="url(#readingArrow)"/>'+txt(s.layout==='original'?194:200,s.layout==='original'?151:97,'閱讀方向',9,'#306f68');}
 if(overlap){out+='<rect x="229" y="182" width="39" height="47" rx="3" fill="none" stroke="#a34737" stroke-width="2.6" stroke-dasharray="4 3"/>'+txt(249,250,'示意相交',10,'#a34737',800);}
 else {out+=txt(c.door.x+(c.door.side==='bottom-right'?-25:24),c.door.side==='top-left'?29:248,'入口',10,'#394b49');}
 if(s.room==='studio'&&overlap)out+=txt(200,248,'入口',10,'#394b49');
 if(!modern){const labels=orientationLabels(s);if(labels.length){const pts=[[160,13],[290,20],[303,137],[292,260],[160,268],[29,260],[16,137],[29,20]];labels.forEach((z,i)=>{out+=txt(pts[i][0],pts[i][1],z,z.length>1?9:11,'#86623c',800)});out+='<path d="M151 21H169" stroke="#86623c" stroke-width="1.3"/>'}
 else out+=txt(160,13,'未設定方向',10,'#86623c',700);}
 return out;
}
const api={cases,initial,stateFor,layoutObjects,intersectsStudioDoor,orientationLabels,observations,svgFor};if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
let state=initial();const $=id=>document.getElementById(id),press=(attr,val)=>document.querySelectorAll('['+attr+']').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(attr)===val)));
function render(){
 const c=cases[state.room],o=observations(state);
 press('data-room',state.room);press('data-layer',state.layer);press('data-layout',state.layout);press('data-window',state.window);press('data-period',state.period);
 $('plan-title').textContent=c.title;$('figureMode').textContent=state.layer==='modern'?'生活觀察圖':'方位文化圖';$('figureIndex').textContent='圖 '+c.index+' / 03';$('plan').innerHTML=svgFor(state);
 $('orientation-panel').hidden=state.layer!=='culture';$('orientation').value=state.orientation;
 $('window-panel').hidden=state.room!=='living'||state.layer!=='modern';$('period-panel').hidden=state.room!=='study'||state.layer!=='modern';
 $('comparePrompt').textContent=c.subject;$('originalLabel').textContent=c.originalLabel;$('alternateLabel').textContent=c.alternateLabel;$('no-move').checked=state.noMove;
 $('layoutStamp').textContent=state.layout==='original'?'原始配置':'示範替代配置';
 $('planQuickStatus').dataset.kind=o.kind;$('planQuickStatus').textContent='圖面：'+o.title;$('statusBox').dataset.kind=o.kind;$('statusKicker').textContent=o.kind==='attention'?'圖面提示 · 值得確認':'圖面狀態 · 非實測';$('statusTitle').textContent=o.title;$('statusText').textContent=o.text;$('observeText').textContent=o.observe;$('actionText').textContent=o.action;$('limitText').textContent=o.limit;
 $('cultureNote').hidden=state.layer!=='culture';$('cultureText').textContent=state.orientation==='unknown'?'方向未設定，圖面仍可進行生活配置比較，不從空間符號推定實際朝向。':'你自行設定圖上方為'+({north:'北',east:'東',south:'南',west:'西'}[state.orientation])+'方；其他七方向依示意方位標出，門窗和家具位置不改變。';
 $('diagramLegend').innerHTML='<span class="legend-item"><i class="legend-mark"></i>牆與門</span><span class="legend-item"><i class="legend-mark open"></i>窗戶</span><span class="legend-item"><i class="legend-mark swing"></i>開門範圍</span>'+ (state.layer==='modern'?'<span class="legend-item"><i class="legend-mark path"></i>動線／可能路徑</span>':'<span class="legend-item"><i class="legend-mark culture"></i>文化方位</span>')+(intersectsStudioDoor(state)?'<span class="legend-item"><i class="legend-mark risk"></i>圖面相交</span>':'');
}
for(const [attr,action] of [['data-room','room'],['data-layer','layer'],['data-layout','layout'],['data-window','window'],['data-period','period']])document.querySelectorAll('['+attr+']').forEach(b=>b.addEventListener('click',()=>{state=stateFor(state,action,b.getAttribute(attr));render()}));
$('orientation').addEventListener('change',e=>{state=stateFor(state,'orientation',e.target.value);render()});$('no-move').addEventListener('change',e=>{state=stateFor(state,'noMove',e.target.checked);render()});
$('reset').addEventListener('click',()=>{state=stateFor(state,'reset');render()});render();
})(typeof window!=='undefined'?window:globalThis);
