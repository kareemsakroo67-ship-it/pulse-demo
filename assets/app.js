/* PULSE demo: customers, deals, tasks and reports over one set of records. Sample data. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('pulse.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('pulse.'+k,JSON.stringify(v))}catch(e){}}};

function db(){let d=S.get('db',null);if(!d){d=JSON.parse(JSON.stringify(SEED));S.set('db',d)}return d}
function save(d){S.set('db',d)}
function money(n){return Number(n).toLocaleString('en-US')+' EGP'}
function k(n){return n>=1000000?(n/1000000).toFixed(1)+'M':n>=1000?Math.round(n/1000)+'k':n}
function cust(id){return db().customers.find(c=>c.id===id)}
function dateFrom(days){const d=new Date();d.setDate(d.getDate()+days);return d}
function fmtDate(days){return dateFrom(days).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})}
function log(what){const d=db();d.activity.unshift({who:'Kareem',what:what,when:'just now'});d.activity=d.activity.slice(0,40);save(d)}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),1700)}

const STAGES=[['new','New'],['qualified','Qualified'],['proposal','Proposal'],['won','Won'],['lost','Lost']];
const stageName=s=>(STAGES.find(x=>x[0]===s)||['',s])[1];

function nav(active){
  const items=[['dashboard','Dashboard','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
               ['customers','Customers','M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.8'],
               ['deals','Pipeline','M3 5h18M3 12h12M3 19h7'],
               ['tasks','Tasks','M4 6l2 2 3-3M4 13l2 2 3-3M13 7h7M13 14h7M13 20h7'],
               ['reports','Reports','M4 20V10M10 20V4M16 20v-7M22 20H2']];
  return `<aside class="side">
    <div class="logo"><svg viewBox="0 0 64 64"><path d="M8 46h8V30H8zM24 46h8V14h-8zM40 46h8V24h-8z" fill="#14B8A6"/><path d="M6 52h52" stroke="#fff" stroke-width="4"/></svg>PULSE</div>
    ${items.map(([k2,l,d])=>`<a href="#/${k2}" class="${active===k2?'on':''}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>${l}</a>`).join('')}
    <div class="side__sp"></div>
    <div class="side__foot">Demo · sample company, sample records. Data stays in this browser.</div>
  </aside>`;
}
function openDeals(){return db().deals.filter(d=>d.stage!=='won'&&d.stage!=='lost')}
function wonValue(){return db().deals.filter(d=>d.stage==='won').reduce((a,d)=>a+d.value,0)}
function dueTasks(){return db().tasks.filter(t=>!t.done&&t.dueIn<=0)}

function dashboard(){
  const d=db();
  const pipeline=openDeals().reduce((a,x)=>a+x.value,0);
  const overdue=d.tasks.filter(t=>!t.done&&t.dueIn<0).length;
  const stalled=d.deals.filter(x=>(x.stage==='new'||x.stage==='qualified'||x.stage==='proposal')&&x.daysAgo>=7);
  const attention=[
    ...d.tasks.filter(t=>!t.done&&t.dueIn<=0).map(t=>({k:t.dueIn<0?'red':'amber',t:t.title,s:`${t.owner} · due ${fmtDate(t.dueIn)}`})),
    ...stalled.map(x=>({k:'blue',t:`No movement on ${x.title}`,s:`${cust(x.customerId)?cust(x.customerId).name:'—'} · ${x.daysAgo} days`}))
  ].slice(0,7);
  return `${nav('dashboard')}<main class="main">
    <div class="head"><div><h1>Good morning, Kareem</h1><p>What needs attention today, then the numbers behind it.</p></div>
      <a class="btn btn--primary" href="#/deals">Open pipeline</a></div>
    <div class="kpis">
      <div class="kpi"><span>Open pipeline</span><b>${money(pipeline)}</b><small>${openDeals().length} open deals</small></div>
      <div class="kpi"><span>Won</span><b>${money(wonValue())}</b><small>${d.deals.filter(x=>x.stage==='won').length} deals closed</small></div>
      <div class="kpi"><span>Due today</span><b>${dueTasks().length}</b><small>${overdue} overdue</small></div>
      <div class="kpi"><span>Customers</span><b>${d.customers.length}</b><small>${d.customers.filter(c=>c.status==='active').length} active</small></div>
    </div>
    <div class="grid2">
      <div class="card"><h3>Needs attention today</h3>
        ${attention.length?attention.map(a=>`<div class="att"><span class="dot dot--${a.k}"></span><div><b>${a.t}</b><span>${a.s}</span></div></div>`).join(''):'<p class="muted">Nothing overdue.</p>'}
      </div>
      <div class="card"><h3>Recent activity</h3>
        ${d.activity.slice(0,6).map(a=>`<div class="feed"><b>${a.who}</b> ${a.what} <span style="opacity:.75">· ${a.when}</span></div>`).join('')}
      </div>
    </div>
  </main>`;
}
let q='';
function customers(){
  const d=db();
  const rows=d.customers.filter(c=>!q||(c.name+' '+c.contact+' '+c.owner).toLowerCase().includes(q.toLowerCase()));
  return `${nav('customers')}<main class="main">
    <div class="head"><div><h1>Customers</h1><p>One record per company. Deals, tasks and activity hang off it.</p></div>
      <button class="btn btn--primary" id="newCust">New customer</button></div>
    <div class="toolbar"><label class="search"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" placeholder="Search customers" value="${q}"></label>
      <span class="pill pill--active">${rows.length} shown</span></div>
    <div class="card" style="padding:6px 8px 8px;overflow-x:auto"><table>
      <thead><tr><th>Company</th><th>Contact</th><th>Owner</th><th>Status</th><th>Open deals</th><th>Value</th></tr></thead>
      <tbody>${rows.map(c=>{
        const ds=d.deals.filter(x=>x.customerId===c.id&&x.stage!=='lost');
        const v=ds.filter(x=>x.stage!=='won').reduce((a,x)=>a+x.value,0);
        return `<tr data-cust="${c.id}" style="cursor:pointer">
          <td><b style="color:var(--ink)">${c.name}</b><div style="font-size:11.5px;color:var(--muted)">since ${c.since}</div></td>
          <td>${c.contact}<div style="font-size:11.5px;color:var(--muted)">${c.email}</div></td>
          <td>${c.owner}</td><td><span class="pill pill--${c.status}">${c.status}</span></td>
          <td class="mono">${ds.length}</td><td class="mono">${money(v)}</td></tr>`}).join('')}</tbody></table></div>
    <div class="drawer" id="drawer"></div>
  </main>`;
}
function deals(){
  const d=db();
  return `${nav('deals')}<main class="main">
    <div class="head"><div><h1>Pipeline</h1><p>Every deal is a record with a stage, an owner and a value. Moving it logs the change.</p></div>
      <button class="btn btn--primary" id="newDeal">New deal</button></div>
    <div class="kanban">${STAGES.map(([st,label])=>{
      const list=d.deals.filter(x=>x.stage===st);
      const sum=list.reduce((a,x)=>a+x.value,0);
      return `<div class="kcol"><h4><span>${label}</span><span>${k(sum)}</span></h4>
        ${list.map(x=>`<div class="deal"><b>${x.title}</b><div class="who">${cust(x.customerId)?cust(x.customerId).name:'—'} · ${x.owner}</div>
          <div class="amt">${money(x.value)}</div>
          <div class="acts">${STAGES.map(([s2])=>s2===st?'':`<button class="mini" data-move="${x.id}|${s2}">${stageName(s2)}</button>`).join('')}</div></div>`).join('')||'<div style="font-size:11.5px;color:#9CA3AF">empty</div>'}
      </div>`}).join('')}</div>
  </main>`;
}
function tasks(){
  const d=db();
  const sorted=[...d.tasks].sort((a,b)=>(a.done-b.done)||(a.dueIn-b.dueIn));
  return `${nav('tasks')}<main class="main">
    <div class="head"><div><h1>Tasks</h1><p>Follow-ups with an owner and a due date. Ticking one writes to the activity log.</p></div>
      <button class="btn btn--primary" id="newTask">New task</button></div>
    <div class="card">${sorted.map(t=>`<div class="task ${t.done?'done':''}">
      <input type="checkbox" data-task="${t.id}" ${t.done?'checked':''}>
      <div style="flex:1"><b>${t.title}</b>
        <div class="meta">${t.owner} · ${t.customerId&&cust(t.customerId)?cust(t.customerId).name:'internal'} · <span class="${!t.done&&t.dueIn<0?'overdue':''}">due ${fmtDate(t.dueIn)}</span></div></div>
    </div>`).join('')}</div>
  </main>`;
}
function reports(){
  const d=db();
  const max=Math.max(...d.won.map(w=>w.v));
  const byStage=STAGES.map(([s,l])=>({l,v:d.deals.filter(x=>x.stage===s).reduce((a,x)=>a+x.value,0)}));
  const totalWon=d.deals.filter(x=>x.stage==='won').length, totalLost=d.deals.filter(x=>x.stage==='lost').length;
  const rate=Math.round(100*totalWon/Math.max(1,totalWon+totalLost));
  const top=[...d.customers].map(c=>({c,v:d.deals.filter(x=>x.customerId===c.id&&x.stage==='won').reduce((a,x)=>a+x.value,0)})).sort((a,b)=>b.v-a.v).slice(0,5);
  return `${nav('reports')}<main class="main">
    <div class="head"><div><h1>Reports</h1><p>Queries over the same records the pipeline writes to, so a report cannot drift from the data.</p></div></div>
    <div class="grid2">
      <div class="card"><h3>Won by month</h3>
        <div class="bars">${d.won.map(w=>`<div class="bar"><span>${k(w.v)}</span><i style="height:${Math.max(6,Math.round(w.v/max*120))}px"></i><span>${w.m}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Pipeline by stage</h3>
        ${byStage.map(s=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line)"><span>${s.l}</span><b style="color:var(--ink)">${money(s.v)}</b></div>`).join('')}
        <div style="margin-top:12px;font-size:12.5px;color:var(--muted)">Win rate <b style="color:var(--ink)">${rate}%</b> across ${totalWon+totalLost} closed deals</div></div>
    </div>
    <div class="card" style="margin-top:14px"><h3>Top customers by won value</h3>
      ${top.map(t=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line)"><span>${t.c.name}</span><b style="color:var(--ink)">${money(t.v)}</b></div>`).join('')}</div>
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
  $('#app').innerHTML=`<div class="demo"><b>PULSE</b> · Working demo · sample company and sample records. Nothing here is real customer data.</div>${html}<div class="toast" id="toast"></div>`;

  if($('#q'))$('#q').oninput=e=>{q=e.target.value;render();$('#q')&&$('#q').focus()};
  $$('[data-cust]').forEach(r=>r.onclick=()=>{drawerCust=r.dataset.cust;paintDrawer()});
  $$('[data-move]').forEach(b=>b.onclick=()=>{
    const [id,st]=b.dataset.move.split('|');const d=db();const x=d.deals.find(y=>y.id===id);
    x.stage=st;x.daysAgo=0;save(d);log(`moved ${x.title} to ${stageName(st)}`);toast('Moved to '+stageName(st));render()});
  $$('[data-task]').forEach(c=>c.onchange=()=>{
    const d=db();const t=d.tasks.find(x=>x.id===c.dataset.task);t.done=c.checked;save(d);
    if(t.done)log(`completed "${t.title}"`);render()});
  if($('#newTask'))$('#newTask').onclick=()=>{
    const d=db();const title=prompt('Task');if(!title)return;
    d.tasks.unshift({id:'t'+Date.now(),title:title,dueIn:1,owner:'Kareem',done:false,customerId:null});save(d);log(`created task "${title}"`);render()};
  if($('#newDeal'))$('#newDeal').onclick=()=>{
    const d=db();const title=prompt('Deal name');if(!title)return;
    const val=parseInt(prompt('Value in EGP','50000')||'0',10);
    d.deals.unshift({id:'d'+Date.now(),customerId:'c1',title:title,value:val||0,stage:'new',owner:'Kareem',daysAgo:0,closeIn:30});
    save(d);log(`created deal "${title}"`);render()};
  if($('#newCust'))$('#newCust').onclick=()=>{
    const d=db();const name=prompt('Company name');if(!name)return;
    d.customers.unshift({id:'c'+Date.now(),name:name,contact:'—',email:'—',phone:'—',owner:'Kareem',status:'prospect',since:new Date().toISOString().slice(0,10)});
    save(d);log(`created customer ${name}`);render()};
}
function paintDrawer(){
  const el=$('#drawer');if(!el)return;
  const c=cust(drawerCust);if(!c)return;
  const d=db();
  const ds=d.deals.filter(x=>x.customerId===c.id);
  const ts=d.tasks.filter(x=>x.customerId===c.id);
  el.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:start;gap:10px">
      <div><h2 style="font-size:19px">${c.name}</h2><p style="color:var(--muted);font-size:12.5px">${c.contact} · ${c.owner}</p></div>
      <button class="btn btn--ghost btn--sm" onclick="document.getElementById('drawer').classList.remove('show')">Close</button></div>
    <div style="margin:14px 0;font-size:12.5px;color:var(--muted)">${c.email}<br>${c.phone}</div>
    <h3 style="font-size:13px;margin-bottom:8px">Deals</h3>
    ${ds.length?ds.map(x=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line);font-size:12.5px"><span>${x.title}</span><span><span class="pill pill--${x.stage}">${stageName(x.stage)}</span> <b style="color:var(--ink)">${money(x.value)}</b></span></div>`).join(''):'<p style="font-size:12.5px;color:var(--muted)">No deals.</p>'}
    <h3 style="font-size:13px;margin:16px 0 8px">Tasks</h3>
    ${ts.length?ts.map(t=>`<div style="font-size:12.5px;padding:6px 0;border-bottom:1px solid var(--line)">${t.title} · <span style="color:var(--muted)">due ${fmtDate(t.dueIn)}</span></div>`).join(''):'<p style="font-size:12.5px;color:var(--muted)">No tasks.</p>'}`;
  el.classList.add('show');
}
window.addEventListener('hashchange',render);
render();
