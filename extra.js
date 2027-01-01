// Calendar month review (History) and Food tab
SEC.food='food';
const calHist=vHist;vHist=function(a){calHist(a);if((V.hm||'d')!=='d'||V.only)return;const e=a.querySelector('.chips');if(e)e.insertAdjacentHTML('afterend',calCard())};
function calCard(){const by={};hist().forEach(k=>{const d=String(L[k].date||'').slice(0,10);if(d)by[d]=k});
const today=td(),first=Object.keys(by).sort()[0],[y,m]=(V.cm||today.slice(0,7)).split('-').map(Number),pre=y+'-'+String(m).padStart(2,'0')+'-';
let cells='<span></span>'.repeat((new Date(y,m-1,1).getDay()+6)%7),w=0,r=0;
for(let i=1,n=new Date(y,m,0).getDate();i<=n;i++){const d=pre+String(i).padStart(2,'0'),k=by[d];let c='';
if(k){c='w';w++}else if(first&&d>first&&d<today){c='r';r++}
if(d===today)c+=' t';
cells+=k?'<button class="'+c+'" onclick="go(\'hd\',{k:\''+k+'\'})">'+i+'</button>':'<span class="'+c+'">'+i+'</span>'}
return '<div class="card cal"><div class=cal-head><button onclick="calMove(-1)" aria-label="Previous month">‹</button><b>'+new Date(y,m-1,1).toLocaleDateString('en',{month:'long',year:'numeric'})+'</b><button onclick="calMove(1)" aria-label="Next month">›</button></div><div class=cal-grid>'+['M','T','W','T','F','S','S'].map(x=>'<em>'+x+'</em>').join('')+cells+'</div><div class="sm mu">'+w+' workout days · '+r+' rest days</div></div>'}
function calMove(s){const [y,m]=(V.cm||td().slice(0,7)).split('-').map(Number),d=new Date(y,m-1+s,1);V.cm=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');R()}
const calNav=navUI;navUI=function(){const t=document.createElement('div');t.innerHTML=calNav();const h=t.querySelector('button');if(h){const b=h.cloneNode(true);b.className=V.sec==='food'?'active':'';b.setAttribute('aria-label','Food');if(V.sec==='food')b.setAttribute('aria-current','page');b.removeAttribute('aria-current');b.setAttribute('onclick',"tab('food')");b.innerHTML='<span class=nav-icon><svg viewBox="0 0 24 24"><path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 11h3"/></svg></span>Food';h.after(b)}return t.innerHTML};
const tabFood=vFood;vFood=function(a){tabFood(a);if(V.sec==='food')a.querySelector('.back')?.remove()};
function foodWidget(){return '<div class=card onclick="tab(\'food\')" style="cursor:pointer"><b>Food today ›</b><div style="margin-top:10px">'+fRing()+'</div></div>'}
// exercise history: A to Z with body part and equipment filters
const exHist=vHist;vHist=function(a){exHist(a);if(V.hm!=='e'||V.only)return;const box=a.querySelector('#historyEntries');if(!box)return;const c={};Object.keys(L).forEach(k=>Object.entries(L[k].e||{}).forEach(([id,x])=>{if(ar(x).some(isd))c[id]=(c[id]||0)+1}));
const info=id=>ST.ex[id]||libObj(id)||{name:id},bp=V.fm||'All',eq=V.fq||'All';
const sel=(key,cur,label,opts)=>'<label class=xf>'+label+'<select onchange="V.'+key+'=this.value;R()">'+opts.map(o=>'<option value="'+o+'"'+(o===cur?' selected':'')+'>'+(o==='Pulley'?'Cable':o)+'</option>').join('')+'</select></label>';
const rows=Object.keys(c).filter(id=>(bp==='All'||(info(id).muscle||'Other')===bp)&&(eq==='All'||(info(id).eq||'Other')===eq)).sort((x,y)=>String(info(x).name).localeCompare(String(info(y).name))).map(id=>'<div class="row c" onclick="go(\'eh\',{hid:\''+id+'\',from:\'hi\'})"><b>'+esc(info(id).name)+'</b><span class=pill>'+c[id]+' sessions</span></div>').join('');
box.innerHTML='<div class=xfs>'+sel('fm',bp,'Body part',['All','Legs','Chest','Back','Shoulders','Arms','Core','Other'])+sel('fq',eq,'Type',['All','Barbell','Dumbbell','Machine','Plate loaded','Pulley','Other'])+'</div>'+(rows||'<div class="card mu">No exercises match.</div>')};
// Body: history first, charts below
const topBody=vBody;vBody=function(a){topBody(a);const g=a.querySelector('.metric-grid');if(g){const n=a.querySelector('.tabbar');a.insertBefore(g,n)}};
document.head.insertAdjacentHTML('beforeend','<style>.tabbar button{min-width:0!important;flex:1}.fm-snap{display:inline-block!important;width:auto!important;padding:8px 14px!important;font-size:14px!important;margin-bottom:8px}body:has(#tm) .tabbar{display:none!important}.widget-editing .ck-actions{display:none!important}.xfs{display:flex;gap:8px;margin-bottom:10px}.xf{flex:1;font-size:12px;color:var(--mu)}.xf select{width:100%}.cal-head{display:flex;justify-content:space-between;align-items:center}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:10px 0;justify-items:center}.cal-grid>*{width:36px;height:36px;padding:0!important;margin:0;display:grid;place-items:center;border-radius:50%;font-style:normal}.cal-grid em{color:var(--mu);font-size:12px}.cal-grid .w{border:2px solid var(--am)!important;font-weight:800}.cal-grid .r{color:var(--mu);background:var(--ln)}.cal-grid .t{text-decoration:underline}</style>');
if(typeof U!=='undefined'&&U)R();
