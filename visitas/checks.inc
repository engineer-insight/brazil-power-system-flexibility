assert.deepEqual(requests.map(x=>JSON.parse(x.opts.body)),[{primeiro:true},{primeiro:false}]);
    assert.equal(requests[0].url,requests[1].url);
    assert.equal(requests[0].opts.method,'POST');
