window.Ads=(()=>{
const on=()=>typeof MONETAG_ZONE!=='undefined'&&!!MONETAG_ZONE;
let ready;
function load(){
  if(!ready)ready=new Promise((ok,fail)=>{
    const name='show_'+MONETAG_ZONE;
    const s=document.createElement('script');
    s.src='https://libtl.com/sdk.js';
    s.dataset.zone=MONETAG_ZONE;
    s.dataset.sdk=name;
    s.onload=()=>window[name]?ok(window[name]):fail();
    s.onerror=fail;
    document.head.appendChild(s);
  }).catch(e=>{ready=null;throw e});
  return ready;
}
if(on())load().catch(()=>{});
return {get on(){return on()},busy:false,
  async watch(){
    if(this.busy)return false;
    this.busy=true;
    try{const show=await load();await show();return true}
    catch(e){return false}
    finally{this.busy=false}
  }};
})();
