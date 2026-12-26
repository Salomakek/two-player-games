const LB=(()=>{const tg=window.Telegram&&Telegram.WebApp,u=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user;
let uid=u&&u.id;try{if(!uid){uid=localStorage.getItem('uid')||'m'+Math.random().toString(36).slice(2,10);localStorage.setItem('uid',uid)}}catch(e){uid=uid||'guest'}
const name=(u&&u.first_name)||'Mehmon';
function key(p){const t=new Date(Date.now()+5*36e5);if(p==='week')t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);return p+'_'+t.toISOString().slice(0,p==='month'?7:10)}
const load=k=>{try{return JSON.parse(localStorage.getItem('lb_'+k))||{}}catch(e){return{}}},sent={};
function submit(game,id,n,s){for(const p of['day','week','month']){const path=game+'/'+key(p),me=uid+(id?'_2':''),all=load(path),row={n:String(n).slice(0,24),s};
if(!all[me]||s>all[me].s){all[me]=row;try{localStorage.setItem('lb_'+path,JSON.stringify(all))}catch(e){}}
const best=all[me];if(SB_URL&&sent[path+me]!==best.s){sent[path+me]=best.s;fetch(SB_URL+'/rest/v1/rpc/tp_submit',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_game:game,p_period:key(p),p_uid:String(me),p_name:best.n,p_score:best.s})}).then(r=>{if(!r.ok)delete sent[path+me]}).catch(()=>delete sent[path+me])}}}
async function top(game,p){const path=game+'/'+key(p);let all=load(path),online=false;if(SB_URL)try{const r=await fetch(SB_URL+'/rest/v1/tp_scores?game=eq.'+game+'&period=eq.'+key(p)+'&order=score.desc&limit=20',{headers:{apikey:SB_KEY}});if(r.ok){all={};for(const x of await r.json())all[x.uid]={n:x.name,s:x.score};online=true}}catch(e){}
return{online,rows:Object.entries(all).map(([id,v])=>({...v,me:id.startsWith(String(uid))})).sort((a,b)=>b.s-a.s).slice(0,20)}}
return{submit,top,name}})();
