window.Ads=(()=>{
let show,init;
const on=()=>typeof ONCLICKA_SPOT!=='undefined'&&!!ONCLICKA_SPOT;
function load(){
  if(!init)init=new Promise((ok,fail)=>{
    const s=document.createElement('script');
    s.src='https://js.onclckvd.com/in-stream-ad-admanager/tma.js';
    s.onload=()=>window.initCdTma?window.initCdTma({id:ONCLICKA_SPOT}).then(f=>{show=f;ok()},fail):fail();
    s.onerror=fail;
    document.head.appendChild(s);
  }).catch(e=>{init=null;throw e});
  return init;
}
if(on())load().catch(()=>{});
return {get on(){return on()},busy:false,
  async watch(){
    if(this.busy)return false;
    this.busy=true;
    try{await load();await show();return true}
    catch(e){return false}
    finally{this.busy=false}
  }};
})();
