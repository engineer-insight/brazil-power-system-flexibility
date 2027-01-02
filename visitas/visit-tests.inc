  // Run the exact embedded code with simulated storage, time and network.
  function visitHarness(){
    const store=new Map(), requests=[], env={time:1800000000000, ok:true};
    const storage={
      getItem:k=>store.get(k)??null,
      setItem:(k,v)=>store.set(k,v)
    };
    let queue=Promise.resolve();
    const locks={request:(k,fn)=>{const done=queue.then(fn);queue=done.catch(()=>{});return done}};
    function open(en=false,options={}){
      const html=checked(en?'en/index.html':'index.html');
      const start=html.indexOf('(function countDuckVisits()');
      assert.ok(start>0);
      const src=html.slice(start,html.indexOf('</script>',start));
      const d={visibilityState:'visible',addEventListener:(k,v)=>d[k]=v,removeEventListener:k=>delete d[k]};
      const location={origin:'https://engineer-insight.github.io',pathname:'/brazil-power-system-flexibility/'+(en?'en/':''),search:''};
      const navigator={locks};
      Object.assign(d,options.document);Object.assign(location,options.location);Object.assign(navigator,options.navigator);
      const simulate=async(url,opts)=>{
        requests.push({url,opts});
        if(env.offline)throw Error('offline');
        return {ok:env.ok,status:env.ok?200:503,json:async()=>env.body??(opts.method==='POST'?true:{value:requests.length})};
      };
      vm.runInNewContext(src,{navigator,document:d,location,localStorage:options.storage||storage,
        Date:{now:()=>env.time},fetch:simulate,URLSearchParams,AbortController,setTimeout,clearTimeout},{timeout:1500});
      return d;
    }
    return {open,env,requests,store,flush:()=>new Promise(resolve=>setImmediate(resolve))};
  }
  test('PT + EN • shared visits, reloads, concurrent tabs and returns',async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    open();open(true);await flush();
    assert.equal(requests.length,1);
    assert.deepEqual([...store.keys()],['pato.visit.v1']);
    env.time+=29*60000;
    open(true);await flush();
    assert.equal(requests.length,1);
    env.time+=29*60000;
    open();await flush();
    assert.equal(requests.length,1);
    env.time+=30*60000;
    open(true);await flush();
    assert.equal(requests.length,2);
    for(const {opts} of requests){
      assert.equal(opts.credentials,'omit');
      assert.equal(opts.referrerPolicy,'no-referrer');
      assert.equal(opts.cache,'no-store');
    }
    /* CHECK_BACKEND */
  });
  test('PT + EN • offline, blocked storage, server error and recovery',async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    open(true,{storage:{getItem(){throw Error('blocked')}}});
    open(false,{storage:{getItem(){return null},setItem(){throw Error('quota')}}});
    await flush();assert.equal(requests.length,0);
    env.offline=true;open(true);await flush();
    env.offline=false;env.ok=false;open();await flush();
    assert.equal(requests.length,2);assert.equal(store.get('pato.visit.v1'),'0');
    env.ok=true;open(true,{navigator:{locks:null}});await flush();
    assert.equal(requests.length,3);assert.equal(store.get('pato.visit.v1'),String(env.time));
    open();await flush();assert.equal(requests.length,3);
  });
  test('PT + EN • visible production pages only, privacy signals and exclusions',async()=>{
    const {open,requests,flush}=visitHarness();
    for(const en of [false,true]){
      for(const location of [{search:'?contar=0'},{origin:'http://localhost:4173'},{origin:'null'},{pathname:'/other/'}])open(en,{location});
      for(const navigator of [{doNotTrack:'1'},{globalPrivacyControl:true},{webdriver:true}])open(en,{navigator});
    }
    const page=open(true,{document:{visibilityState:'hidden'}});
    await flush();assert.equal(requests.length,0);
    page.visibilityState='visible';page.visibilitychange();await flush();
    assert.equal(requests.length,1);assert.equal(page.visibilitychange,undefined);
  });
  test('AWS • a false response never marks a first visit as recorded', async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    env.body=false;
    open();await flush();
    assert.equal(store.get('pato.visit.v1'),'0');
    assert.equal(requests.length,1);
    env.body=true;
    open(true);await flush();
    assert.deepEqual(requests.map(r=>JSON.parse(r.opts.body)),[{primeiro:true},{primeiro:true}]);
    assert.equal(store.get('pato.visit.v1'),String(env.time));
  });
