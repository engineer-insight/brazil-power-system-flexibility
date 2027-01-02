// One local timestamp per browser, shared by both languages, with no player ID.
(function countDuckVisits(){
  'use strict';
  const base='/brazil-power-system-flexibility/';
  if(location.origin!=='https://engineer-insight.github.io' ||
    !['','index.html','en/','en/index.html'].some(page=>location.pathname===base+page) ||
    navigator.globalPrivacyControl===true || navigator.doNotTrack==='1' || navigator.webdriver ||
    new URLSearchParams(location.search).get('contar')==='0') return;
  const key='pato.visit.v1', windowMs=30*60*1000;
  async function record(){
    if(document.visibilityState!=='visible')return;
    const now=Date.now(), last=Number(localStorage.getItem(key));
    const known=Number.isFinite(last)&&last>0;
    if(known&&now>=last&&now-last<windowMs){
      localStorage.setItem(key,String(now));
      return;
    }
    // Skip read-only storage. A failed submission must not mark a first visit as counted.
    localStorage.setItem(key,known?String(last):'0');
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try{
      await increment(!known,controller.signal);
      localStorage.setItem(key,String(now));
    }finally{clearTimeout(timeout)}
  }
  async function start(){
    if(document.visibilityState!=='visible')return;
    document.removeEventListener('visibilitychange',start);
    try{
      if(navigator.locks)await navigator.locks.request(key,record);
      else await record();
    }catch{} // Offline, storage blocked or service unavailable. Gameplay continues.
  }
  /* SERVICE */
  document.addEventListener('visibilitychange',start);
  start();
})();
