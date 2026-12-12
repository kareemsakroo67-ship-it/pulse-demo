/* PULSE demo: customers, deals, tasks and reports over one set of records. Sample data.
   Bilingual: Arabic (default, RTL) and English. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('pulse.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('pulse.'+k,JSON.stringify(v))}catch(e){}}};

let L=S.get('lang','ar'); if(L!=='ar'&&L!=='en')L='ar';

const T={
 en:{
  foot:'Demo · sample company, sample records. Data stays in this browser.',
  navDash:'Dashboard',navCust:'Customers',navDeals:'Pipeline',navTasks:'Tasks',navReports:'Reports',
  bar:'Working demo · sample company and sample records. Nothing here is real customer data.',
  hi:'Good morning, Kareem',dashSub:'What needs attention today, then the numbers behind it.',openPipeline:'Open pipeline',
  kOpen:'Open pipeline',kOpenSub:'open deals',kWon:'Won',kWonSub:'deals closed',kDue:'Due today',kOverdue:'overdue',
  kCust:'Customers',kActive:'active',attention:'Needs attention today',nothingOverdue:'Nothing overdue.',
  activity:'Recent activity',
  custTitle:'Customers',custSub:'One record per company. Deals, tasks and activity hang off it.',
  newCust:'New customer',searchCust:'Search customers',shown:'shown',
  thCompany:'Company',thContact:'Contact',thOwner:'Owner',thStatus:'Status',thDeals:'Open deals',thValue:'Value',
  since:'since',due:'due',internal:'internal',
  dealsTitle:'Pipeline',dealsSub:'Every deal is a record with a stage, an owner and a value. Moving it logs the change.',
  newDeal:'New deal',emptyCol:'empty',
  tasksTitle:'Tasks',tasksSub:'Follow-ups with an owner and a due date. Ticking one writes to the activity log.',
  newTask:'New task',
  repTitle:'Reports',repSub:'Queries over the same records the pipeline writes to, so a report cannot drift from the data.',
  wonByMonth:'Won by month',pipelineByStage:'Pipeline by stage',winRate:'Win rate',
  acrossDeals:'closed deals',topCust:'Top customers by won value',
  stNew:'New',stQualified:'Qualified',stProposal:'Proposal',stWon:'Won',stLost:'Lost',
  sActive:'active',sProspect:'prospect',
  close:'Close',deals:'Deals',noDeals:'No deals.',tasks:'Tasks',noTasks:'No tasks.',
  justNow:'just now',movedTo:'Moved to',askTask:'Task',askDeal:'Deal name',askValue:'Value in EGP',askCust:'Company name',
  logTask:t=>`created task "${t}"`,logDeal:t=>`created deal "${t}"`,logCust:t=>`created customer ${t}`,
  logDone:t=>`completed "${t}"`,logMove:(t,s)=>`moved ${t} to ${s}`,langBtn:'العربية'
 },
 ar:{
  foot:'تجريبي · شركة وبيانات نموذجية. البيانات بتفضل على المتصفح ده.',
  navDash:'النظرة العامة',navCust:'العملاء',navDeals:'خط البيع',navTasks:'المهام',navReports:'التقارير',
  bar:'تجربة شغالة · شركة وبيانات نموذجية. مفيش بيانات عملاء حقيقية هنا.',
  hi:'صباح الخير يا كريم',dashSub:'إيه اللي محتاج انتباه النهارده، وبعده الأرقام اللي وراه.',openPipeline:'افتح خط البيع',
  kOpen:'قيمة خط البيع',kOpenSub:'صفقة مفتوحة',kWon:'المكسب',kWonSub:'صفقة مقفولة',kDue:'مستحق النهارده',kOverdue:'متأخر',
  kCust:'العملاء',kActive:'نشط',attention:'محتاج انتباه النهارده',nothingOverdue:'مفيش حاجة متأخرة.',
  activity:'آخر النشاط',
  custTitle:'العملاء',custSub:'سجل واحد لكل شركة. الصفقات والمهام والنشاط كله متعلق بيه.',
  newCust:'عميل جديد',searchCust:'ابحث في العملاء',shown:'ظاهر',
  thCompany:'الشركة',thContact:'جهة الاتصال',thOwner:'المسؤول',thStatus:'الحالة',thDeals:'صفقات مفتوحة',thValue:'القيمة',
  since:'من',due:'مستحق',internal:'داخلي',
  dealsTitle:'خط البيع',dealsSub:'كل صفقة سجل ليها مرحلة ومسؤول وقيمة. تحريكها بيتسجل في النشاط.',
  newDeal:'صفقة جديدة',emptyCol:'فاضي',
  tasksTitle:'المهام',tasksSub:'متابعات ليها مسؤول وتاريخ استحقاق. ما تعلّم على واحدة بيتكتب في سجل النشاط.',
  newTask:'مهمة جديدة',
  repTitle:'التقارير',repSub:'استعلامات على نفس السجلات اللي خط البيع بيكتب فيها، فالتقرير ما يختلفش عن البيانات.',
  wonByMonth:'المكسب شهرياً',pipelineByStage:'خط البيع حسب المرحلة',winRate:'نسبة الفوز',
  acrossDeals:'صفقة مقفولة',topCust:'أكبر العملاء بقيمة المكسب',
  stNew:'جديدة',stQualified:'مؤهّلة',stProposal:'عرض سعر',stWon:'مكسب',stLost:'خسارة',
  sActive:'نشط',sProspect:'محتمل',
  close:'إغلاق',deals:'الصفقات',noDeals:'مفيش صفقات.',tasks:'المهام',noTasks:'مفيش مهام.',
  justNow:'دلوقتي',movedTo:'اتنقلت لـ',askTask:'المهمة',askDeal:'اسم الصفقة',askValue:'القيمة بالجنيه',askCust:'اسم الشركة',
  logTask:t=>`أنشأ مهمة "${t}"`,logDeal:t=>`أنشأ صفقة "${t}"`,logCust:t=>`أنشأ عميل ${t}`,
  logDone:t=>`خلّص "${t}"`,logMove:(t,s)=>`نقل ${t} لمرحلة ${s}`,langBtn:'English'
 }
};
function t(k,a,b){let v=T[L][k];if(v===undefined)v=T.en[k];if(typeof v==='function')return v(a,b);return v}
function loc(){return L==='ar'?'ar-EG':'en-US'}
function num(n){return Number(n).toLocaleString(loc())}
function f(o,k){return (L==='ar'&&o[k+'Ar'])?o[k+'Ar']:o[k]}
function money(n){return num(n)+' '+(L==='ar'?'ج.م':'EGP')}
function kk(n){ if(L==='ar'){ if(n>=1e6)return num((n/1e6).toFixed(1))+' مليون'; if(n>=1000)return num(Math.round(n/1000))+' ألف'; return num(n);} return n>=1000000?(n/1000000).toFixed(1)+'M':n>=1000?Math.round(n/1000)+'k':n}
function setLang(l){L=l;S.set('lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}

function db(){let d=S.get('db',null);if(!d||!d.customers||!d.customers.length||d.customers[0].nameAr===undefined){d=JSON.parse(JSON.stringify(SEED));S.set('db',d)}return d}
function save(d){S.set('db',d)}
function cust(id){return db().customers.find(c=>c.id===id)}
function dateFrom(days){const d=new Date();d.setDate(d.getDate()+days);return d}
function fmtDate(days){return dateFrom(days).toLocaleDateString(loc(),{day:'numeric',month:'short'})}
function fmtISO(s){const d=new Date(s+'T00:00:00');return isNaN(d)?s:d.toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'})}
function log(what){const d=db();d.activity.unshift({who:'Kareem',whoAr:'كريم',what:what,whatAr:what,when:'just now',whenAr:t('justNow')});d.activity=d.activity.slice(0,40);save(d)}
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),1700)}

const STAGES=[['new','stNew'],['qualified','stQualified'],['proposal','stProposal'],['won','stWon'],['lost','stLost']];
const stageName=s=>t((STAGES.find(x=>x[0]===s)||['',''])[1]||'stNew');

function nav(active){
  const items=[['dashboard',t('navDash'),'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
               ['customers',t('navCust'),'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.8'],
               ['deals',t('navDeals'),'M3 5h18M3 12h12M3 19h7'],
               ['tasks',t('navTasks'),'M4 6l2 2 3-3M4 13l2 2 3-3M13 7h7M13 14h7M13 20h7'],
               ['reports',t('navReports'),'M4 20V10M10 20V4M16 20v-7M22 20H2']];
  return `<aside class="side">
    <div class="logo"><svg viewBox="0 0 64 64"><path d="M8 46h8V30H8zM24 46h8V14h-8zM40 46h8V24h-8z" fill="#14B8A6"/><path d="M6 52h52" stroke="#fff" stroke-width="4"/></svg>PULSE</div>
    ${items.map(([id,l,d])=>`<a href="#/${id}" class="${active===id?'on':''}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>${l}</a>`).join('')}
    <div class="side__sp"></div>
    <div class="side__foot">${t('foot')}</div>
  </aside>`;
}
function openDeals(){return db().deals.filter(d=>d.stage!=='won'&&d.stage!=='lost')}
function wonValue(){return db().deals.filter(d=>d.stage==='won').reduce((a,d)=>a+d.value,0)}
function dueTasks(){return db().tasks.filter(x=>!x.done&&x.dueIn<=0)}

function dashboard(){
  const d=db();
  const pipeline=openDeals().reduce((a,x)=>a+x.value,0);
  const overdue=d.tasks.filter(x=>!x.done&&x.dueIn<0).length;
  const stalled=d.deals.filter(x=>(x.stage==='new'||x.stage==='qualified'||x.stage==='proposal')&&x.daysAgo>=7);
  const attention=[
    ...d.tasks.filter(x=>!x.done&&x.dueIn<=0).map(x=>({k:x.dueIn<0?'red':'amber',t:f(x,'title'),s:`${f(x,'owner')} · ${t('due')} ${fmtDate(x.dueIn)}`})),
    ...stalled.map(x=>({k:'blue',t:(L==='ar'?'مفيش حركة على ':'No movement on ')+f(x,'title'),s:`${cust(x.customerId)?f(cust(x.customerId),'name'):'—'} · ${num(x.daysAgo)} ${L==='ar'?'يوم':'days'}`}))
  ].slice(0,7);
  return `${nav('dashboard')}<main class="main">
    <div class="head"><div><h1>${t('hi')}</h1><p>${t('dashSub')}</p></div>
      <a class="btn btn--primary" href="#/deals">${t('openPipeline')}</a></div>
    <div class="kpis">
      <div class="kpi"><span>${t('kOpen')}</span><b>${money(pipeline)}</b><small>${num(openDeals().length)} ${t('kOpenSub')}</small></div>
      <div class="kpi"><span>${t('kWon')}</span><b>${money(wonValue())}</b><small>${num(d.deals.filter(x=>x.stage==='won').length)} ${t('kWonSub')}</small></div>
      <div class="kpi"><span>${t('kDue')}</span><b>${num(dueTasks().length)}</b><small>${num(overdue)} ${t('kOverdue')}</small></div>
      <div class="kpi"><span>${t('kCust')}</span><b>${num(d.customers.length)}</b><small>${num(d.customers.filter(c=>c.status==='active').length)} ${t('kActive')}</small></div>
    </div>
    <div class="grid2">
      <div class="card"><h3>${t('attention')}</h3>
        ${attention.length?attention.map(a=>`<div class="att"><span class="dot dot--${a.k}"></span><div><b>${a.t}</b><span>${a.s}</span></div></div>`).join(''):`<p class="muted">${t('nothingOverdue')}</p>`}
      </div>
      <div class="card"><h3>${t('activity')}</h3>
        ${d.activity.slice(0,6).map(a=>`<div class="feed"><b>${f(a,'who')}</b> ${f(a,'what')} <span style="opacity:.75">· ${f(a,'when')}</span></div>`).join('')}
      </div>
    </div>
  </main>`;
}
let q='';
function customers(){
  const d=db();
  const rows=d.customers.filter(c=>!q||(c.name+' '+c.contact+' '+c.owner+' '+(c.nameAr||'')+' '+(c.contactAr||'')).toLowerCase().includes(q.toLowerCase()));
  return `${nav('customers')}<main class="main">
    <div class="head"><div><h1>${t('custTitle')}</h1><p>${t('custSub')}</p></div>
      <button class="btn btn--primary" id="newCust">${t('newCust')}</button></div>
    <div class="toolbar"><label class="search"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" placeholder="${t('searchCust')}" value="${q}"></label>
      <span class="pill pill--active">${num(rows.length)} ${t('shown')}</span></div>
    <div class="card" style="padding:6px 8px 8px;overflow-x:auto"><table>
      <thead><tr><th>${t('thCompany')}</th><th>${t('thContact')}</th><th>${t('thOwner')}</th><th>${t('thStatus')}</th><th>${t('thDeals')}</th><th>${t('thValue')}</th></tr></thead>
      <tbody>${rows.map(c=>{
        const ds=d.deals.filter(x=>x.customerId===c.id&&x.stage!=='lost');
        const v=ds.filter(x=>x.stage!=='won').reduce((a,x)=>a+x.value,0);
        return `<tr data-cust="${c.id}" style="cursor:pointer">
          <td><b style="color:var(--ink)">${f(c,'name')}</b><div style="font-size:11.5px;color:var(--muted)">${t('since')} ${fmtISO(c.since)}</div></td>
          <td>${f(c,'contact')}<div style="font-size:11.5px;color:var(--muted)">${c.email}</div></td>
          <td>${f(c,'owner')}</td><td><span class="pill pill--${c.status}">${c.status==='active'?t('sActive'):t('sProspect')}</span></td>
          <td class="mono">${num(ds.length)}</td><td class="mono">${money(v)}</td></tr>`}).join('')}</tbody></table></div>
    <div class="drawer" id="drawer"></div>
  </main>`;
}
function deals(){
  const d=db();
  return `${nav('deals')}<main class="main">
    <div class="head"><div><h1>${t('dealsTitle')}</h1><p>${t('dealsSub')}</p></div>
      <button class="btn btn--primary" id="newDeal">${t('newDeal')}</button></div>
    <div class="kanban">${STAGES.map(([st])=>{
      const list=d.deals.filter(x=>x.stage===st);
      const sum=list.reduce((a,x)=>a+x.value,0);
      return `<div class="kcol"><h4><span>${stageName(st)}</span><span>${kk(sum)}</span></h4>
        ${list.map(x=>`<div class="deal"><b>${f(x,'title')}</b><div class="who">${cust(x.customerId)?f(cust(x.customerId),'name'):'—'} · ${f(x,'owner')}</div>
          <div class="amt">${money(x.value)}</div>
          <div class="acts">${STAGES.map(([s2])=>s2===st?'':`<button class="mini" data-move="${x.id}|${s2}">${stageName(s2)}</button>`).join('')}</div></div>`).join('')||`<div style="font-size:11.5px;color:#9CA3AF">${t('emptyCol')}</div>`}
      </div>`}).join('')}</div>
  </main>`;
}
function tasks(){
  const d=db();
  const sorted=[...d.tasks].sort((a,b)=>(a.done-b.done)||(a.dueIn-b.dueIn));
  return `${nav('tasks')}<main class="main">
    <div class="head"><div><h1>${t('tasksTitle')}</h1><p>${t('tasksSub')}</p></div>
      <button class="btn btn--primary" id="newTask">${t('newTask')}</button></div>
    <div class="card">${sorted.map(x=>`<div class="task ${x.done?'done':''}">
      <input type="checkbox" data-task="${x.id}" ${x.done?'checked':''}>
      <div style="flex:1"><b>${f(x,'title')}</b>
        <div class="meta">${f(x,'owner')} · ${x.customerId&&cust(x.customerId)?f(cust(x.customerId),'name'):t('internal')} · <span class="${!x.done&&x.dueIn<0?'overdue':''}">${t('due')} ${fmtDate(x.dueIn)}</span></div></div>
    </div>`).join('')}</div>
  </main>`;
}
function reports(){
  const d=db();
  const max=Math.max(...d.won.map(w=>w.v));
  const byStage=STAGES.map(([s])=>({l:stageName(s),v:d.deals.filter(x=>x.stage===s).reduce((a,x)=>a+x.value,0)}));
  const totalWon=d.deals.filter(x=>x.stage==='won').length, totalLost=d.deals.filter(x=>x.stage==='lost').length;
  const rate=Math.round(100*totalWon/Math.max(1,totalWon+totalLost));
  const top=[...d.customers].map(c=>({c,v:d.deals.filter(x=>x.customerId===c.id&&x.stage==='won').reduce((a,x)=>a+x.value,0)})).sort((a,b)=>b.v-a.v).slice(0,5);
  return `${nav('reports')}<main class="main">
    <div class="head"><div><h1>${t('repTitle')}</h1><p>${t('repSub')}</p></div></div>
    <div class="grid2">
      <div class="card"><h3>${t('wonByMonth')}</h3>
        <div class="bars">${d.won.map(w=>`<div class="bar"><span>${kk(w.v)}</span><i style="height:${Math.max(6,Math.round(w.v/max*120))}px"></i><span>${f(w,'m')}</span></div>`).join('')}</div></div>
      <div class="card"><h3>${t('pipelineByStage')}</h3>
        ${byStage.map(s=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line)"><span>${s.l}</span><b style="color:var(--ink)">${money(s.v)}</b></div>`).join('')}
        <div style="margin-top:12px;font-size:12.5px;color:var(--muted)">${t('winRate')} <b style="color:var(--ink)">${num(rate)}%</b> ${L==='ar'?'على':'across'} ${num(totalWon+totalLost)} ${t('acrossDeals')}</div></div>
    </div>
    <div class="card" style="margin-top:14px"><h3>${t('topCust')}</h3>
      ${top.map(x=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line)"><span>${f(x.c,'name')}</span><b style="color:var(--ink)">${money(x.v)}</b></div>`).join('')}</div>
  </main>`;
}

let drawerCust=null;
function render(){
  const h=(location.hash||'#/dashboard').replace('#/','');
  let html='';
  if(h==='customers')html=customers();
  else if(h==='deals')html=deals();
  else if(h==='tasks')html=tasks();
  else if(h==='reports')html=reports();
  else html=dashboard();
  $('#app').innerHTML=`<div class="demo"><b>PULSE</b> · ${t('bar')} <button class="lang" id="langBtn">${t('langBtn')}</button></div>${html}<div class="toast" id="toast"></div>`;

  {const _b=document.querySelector('.demo');if(_b)document.documentElement.style.setProperty('--demoh',_b.offsetHeight+'px');}
  if($('#langBtn'))$('#langBtn').onclick=()=>setLang(L==='ar'?'en':'ar');
  if($('#q'))$('#q').oninput=e=>{q=e.target.value;render();$('#q')&&$('#q').focus()};
  $$('[data-cust]').forEach(r=>r.onclick=()=>{drawerCust=r.dataset.cust;paintDrawer()});
  $$('[data-move]').forEach(b=>b.onclick=()=>{
    const [id,st]=b.dataset.move.split('|');const d=db();const x=d.deals.find(y=>y.id===id);
    x.stage=st;x.daysAgo=0;save(d);log(t('logMove',f(x,'title'),stageName(st)));toast(t('movedTo')+' '+stageName(st));render()});
  $$('[data-task]').forEach(c=>c.onchange=()=>{
    const d=db();const x=d.tasks.find(y=>y.id===c.dataset.task);x.done=c.checked;save(d);
    if(x.done)log(t('logDone',f(x,'title')));render()});
  if($('#newTask'))$('#newTask').onclick=()=>{
    const d=db();const title=prompt(t('askTask'));if(!title)return;
    d.tasks.unshift({id:'t'+Date.now(),title:title,titleAr:title,dueIn:1,owner:'Kareem',ownerAr:'كريم',done:false,customerId:null});save(d);log(t('logTask',title));render()};
  if($('#newDeal'))$('#newDeal').onclick=()=>{
    const d=db();const title=prompt(t('askDeal'));if(!title)return;
    const val=parseInt(prompt(t('askValue'),'50000')||'0',10);
    d.deals.unshift({id:'d'+Date.now(),customerId:'c1',title:title,titleAr:title,value:val||0,stage:'new',owner:'Kareem',ownerAr:'كريم',daysAgo:0,closeIn:30});
    save(d);log(t('logDeal',title));render()};
  if($('#newCust'))$('#newCust').onclick=()=>{
    const d=db();const name=prompt(t('askCust'));if(!name)return;
    d.customers.unshift({id:'c'+Date.now(),name:name,nameAr:name,contact:'—',contactAr:'—',email:'—',phone:'—',owner:'Kareem',ownerAr:'كريم',status:'prospect',since:new Date().toISOString().slice(0,10)});
    save(d);log(t('logCust',name));render()};
}
function paintDrawer(){
  const el=$('#drawer');if(!el)return;
  const c=cust(drawerCust);if(!c)return;
  const d=db();
  const ds=d.deals.filter(x=>x.customerId===c.id);
  const ts=d.tasks.filter(x=>x.customerId===c.id);
  el.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:start;gap:10px">
      <div><h2 style="font-size:19px">${f(c,'name')}</h2><p style="color:var(--muted);font-size:12.5px">${f(c,'contact')} · ${f(c,'owner')}</p></div>
      <button class="btn btn--ghost btn--sm" onclick="document.getElementById('drawer').classList.remove('show')">${t('close')}</button></div>
    <div style="margin:14px 0;font-size:12.5px;color:var(--muted)">${c.email}<br>${c.phone}</div>
    <h3 style="font-size:13px;margin-bottom:8px">${t('deals')}</h3>
    ${ds.length?ds.map(x=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line);font-size:12.5px"><span>${f(x,'title')}</span><span><span class="pill pill--${x.stage}">${stageName(x.stage)}</span> <b style="color:var(--ink)">${money(x.value)}</b></span></div>`).join(''):`<p style="font-size:12.5px;color:var(--muted)">${t('noDeals')}</p>`}
    <h3 style="font-size:13px;margin:16px 0 8px">${t('tasks')}</h3>
    ${ts.length?ts.map(x=>`<div style="font-size:12.5px;padding:6px 0;border-bottom:1px solid var(--line)">${f(x,'title')} · <span style="color:var(--muted)">${t('due')} ${fmtDate(x.dueIn)}</span></div>`).join(''):`<p style="font-size:12.5px;color:var(--muted)">${t('noTasks')}</p>`}`;
  el.classList.add('show');
}
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
window.addEventListener('hashchange',render);
render();
