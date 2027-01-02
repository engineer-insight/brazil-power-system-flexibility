async function increment(first,signal){
    const r=await fetch('ENDPOINT',{
      method:'POST',headers:{'Content-Type':'application/json',apikey:'PUBLISHABLE_KEY'},
      body:JSON.stringify({primeiro:first}),credentials:'omit',referrerPolicy:'no-referrer',
      cache:'no-store',redirect:'error',signal
    });
    if(!r.ok || await r.json()!==true)throw Error('visit unavailable');
  }
