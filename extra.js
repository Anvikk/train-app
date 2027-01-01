// Calendar month review (History) and Food tab
SEC.food='food';
const calHist=vHist;vHist=function(a){const cal=V.hm==='c';if(cal)V.hm='d';calHist(a);if(cal)V.hm='c';const c=a.querySelector('.chips');if(!c||V.only)return;const b=c.querySelector('button').cloneNode(true);b.textContent='Calendar';b.className=cal?'on':'';b.removeAttribute('aria-pressed');b.setAttribute('onclick',"V.hm='c';R()");c.appendChild(b);if(cal){c.querySelectorAll('button').forEach(o=>{if(o!==b)o.classList.remove('on','active')});while(c.nextSibling&&!c.nextSibling.matches?.('nav'))c.nextSibling.remove();c.insertAdjacentHTML('afterend',calCard())}};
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
// exercise history: A to Z with body part and equipment filters
const exHist=vHist;vHist=function(a){exHist(a);if(V.hm!=='e'||V.only)return;const box=a.querySelector('#historyEntries');if(!box)return;const c={};Object.keys(L).forEach(k=>Object.entries(L[k].e||{}).forEach(([id,x])=>{if(ar(x).some(isd))c[id]=(c[id]||0)+1}));
const info=id=>ST.ex[id]||libObj(id)||{name:id},bp=V.fm||'All',eq=V.fq||'All';
const sel=(key,cur,label,opts)=>'<label class=xf>'+label+'<select onchange="V.'+key+'=this.value;R()">'+opts.map(o=>'<option value="'+o+'"'+(o===cur?' selected':'')+'>'+(o==='Pulley'?'Cable':o)+'</option>').join('')+'</select></label>';
const rows=Object.keys(c).filter(id=>(bp==='All'||(info(id).muscle||'Other')===bp)&&(eq==='All'||(info(id).eq||'Other')===eq)).sort((x,y)=>String(info(x).name).localeCompare(String(info(y).name))).map(id=>'<div class="row c" onclick="go(\'eh\',{hid:\''+id+'\',from:\'hi\'})"><b>'+esc(info(id).name)+'</b><span class=pill>'+c[id]+' sessions</span></div>').join('');
box.innerHTML='<div class=xfs>'+sel('fm',bp,'Body part',['All','Legs','Chest','Back','Shoulders','Arms','Core','Other'])+sel('fq',eq,'Type',['All','Barbell','Dumbbell','Machine','Plate loaded','Pulley','Other'])+'</div>'+(rows||'<div class="card mu">No exercises match.</div>')};
// Body: history first, charts below
const topBody=vBody;vBody=function(a){topBody(a);const g=a.querySelector('.metric-grid');if(g){const n=a.querySelector('.tabbar');a.insertBefore(g,n)}};
document.head.insertAdjacentHTML('beforeend','<style>.tabbar button{min-width:0!important;flex:1}body:has(#tm) .tabbar{display:none!important}.widget-editing .ck-actions{display:none!important}.xfs{display:flex;gap:8px;margin-bottom:10px}.xf{flex:1;font-size:12px;color:var(--mu)}.xf select{width:100%}.cal-head{display:flex;justify-content:space-between;align-items:center}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:10px 0;justify-items:center}.cal-grid>*{width:36px;height:36px;padding:0!important;margin:0;display:grid;place-items:center;border-radius:50%;font-style:normal}.cal-grid em{color:var(--mu);font-size:12px}.cal-grid .w{border:2px solid var(--am)!important;font-weight:800}.cal-grid .r{color:var(--mu);background:var(--ln)}.cal-grid .t{text-decoration:underline}</style>');
// Home widget settings: every widget collapses to its name
const wHome=vHome;vHome=function(a){wHome(a);const N={recovery:'Daily check-in',food:'Nutrition',liquid:'Daily intake',summary:'Recent trends',insights:'Progress',recent:'Recent workouts',notes:'Notes',plans:'Plans'};a.querySelectorAll('.widget-editing').forEach(w=>{const id=w.dataset.widgetId,h=w.querySelector('h1,h2,h3,b');w.insertAdjacentHTML('afterbegin','<b class=wname>'+esc(N[id]||(h&&h.textContent)||id)+'</b>')})};
document.head.insertAdjacentHTML('beforeend','<style>.widget-editing{height:62px!important;min-height:0!important;overflow:hidden;margin-bottom:8px!important;border:1px solid var(--ln);border-radius:16px;background:var(--sf)}.widget-editing>:not(.wname):not(.widget-drag-handle):not(.widget-close){display:none!important}.wname{display:block;padding:12px 16px;white-space:nowrap}</style>');
if(typeof U!=='undefined'&&U)R();
// sync message: starts at the top, can be dragged, remembers its place
(()=>{const KEY='cm_chip';let drag=null;
const clamp=(v,max)=>Math.max(6,Math.min(v,max));
function place(c,x,y){const set=(k,v)=>c.style.setProperty(k,v,'important');set('left',clamp(x,innerWidth-c.offsetWidth-6)+'px');set('top',clamp(y,innerHeight-c.offsetHeight-6)+'px');set('bottom','auto');set('transform','none')}
new MutationObserver(()=>{const c=document.getElementById('syncChip');if(!c||c.dataset.placed)return;c.dataset.placed=1;try{const p=JSON.parse(localStorage.getItem(KEY));if(p)place(c,p[0],p[1])}catch(e){}}).observe(document.body,{childList:true});
addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#syncChip');if(!c)return;const r=c.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top};c.setPointerCapture(e.pointerId);e.preventDefault()});
addEventListener('pointermove',e=>{const c=document.getElementById('syncChip');if(drag&&c)place(c,e.clientX-drag.dx,e.clientY-drag.dy)});
const end=()=>{const c=document.getElementById('syncChip');if(drag&&c){const r=c.getBoundingClientRect();try{localStorage.setItem(KEY,JSON.stringify([r.left,r.top]))}catch(e){}}drag=null};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
document.head.insertAdjacentHTML('beforeend','<style>#syncChip{top:calc(8px + env(safe-area-inset-top));bottom:auto!important;pointer-events:auto!important;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;max-width:calc(100vw - 12px);width:max-content;padding:10px 16px!important}</style>')})();
// connection test that says which step fails
connTest=async function(){const out=document.getElementById('connOut');if(!out)return;const lines=[],show=t=>{const o=document.getElementById('connOut');if(o)o.innerHTML=lines.concat(t||[]).join('<br>')};
const T=p=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('no answer in 10 s')),10000))]);
const run=async(n,f)=>{show(n+': testing…');try{await T(Promise.resolve().then(f));lines.push(n+': OK')}catch(e){lines.push(n+': FAILED ('+esc(e.code||e.message||'error')+')')}show()};
await run('Website',()=>fetch('sw.js?t='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status)}));
await run('Database server',()=>fetch(FB.databaseURL+'/.json?shallow=true',{mode:'no-cors',cache:'no-store'}));
await run('Sign-in code loaded',()=>{if(!window.firebase||!au||!db)throw new Error('not started')});
const live=!!(U&&typeof U.getIdToken==='function');
await run('Signed in',()=>{if(!live)throw new Error('sign-in has not finished, you see the saved copy');return U.getIdToken(true)});
if(live&&db)await run('Saving to database',()=>db.ref('users/'+U.uid+'/connTest').set(Date.now()));
lines.push('Changes waiting to save: '+Object.keys(OB).length);show()};
