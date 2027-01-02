assert.deepEqual(requests.map(x=>JSON.parse(x.opts.body)),[{primeiro:true},{primeiro:false}]);
    assert.equal(requests[0].url,requests[1].url);
    for(const {url,opts} of requests){
      assert.match(url,/^https:\/\/[a-z0-9.-]+\/rest\/rpc\/pato_visita$/);
      assert.equal(opts.method,'POST');
      assert.deepEqual(Object.keys(opts.headers).sort(),['Content-Type','apikey']);
      assert.ok(opts.headers.apikey);
      assert.equal(opts.redirect,'error');
      for(const page of ['index.html','en/index.html']){
        const csp=checked(page).match(/connect-src ([^;]+)/)[1];
        assert.deepEqual(csp.split(' '),['https://api.github.com/repos/engineer-insight/brazil-power-system-flexibility/issues/5/comments',url]);
      }
    }
