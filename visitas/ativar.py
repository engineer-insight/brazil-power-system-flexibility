"""Prepare an isolated AWS Amplify Basic deployment. Does not change plans or publish Pages."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path
from urllib import error, request
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
APP = 'pato-visitas-figueiro'
ORIGIN = 'https://engineer-insight.github.io'
REGION = 'us-east-1'


def aws(*args):
    result = subprocess.run(
        ['aws', 'amplifygen3', *args, '--region', REGION, '--no-cli-pager', '--output', 'json'],
        cwd=HERE / 'amplify', check=True, env=dict(os.environ, CI='true'),
        stdout=subprocess.PIPE, text=True)
    return json.loads(result.stdout)


def config(env):
    data = aws('backend', 'info', '--app', APP, '--env', env, '--query',
               '{BackendUrl:BackendUrl,PublishableKey:PublishableKey}')
    host = data.get('BackendUrl', '').rstrip('/')
    parts = urlsplit(host)
    if parts.scheme != 'https' or parts.netloc != parts.hostname or parts.query or parts.fragment or parts.path:
        raise ValueError('URL do Amplify inválida')
    key = data.get('PublishableKey')
    if not isinstance(key, str) or len(key) < 16 or not re.fullmatch('[!-~]+', key):
        raise ValueError('Chave publicável indisponível')
    return {'BackendUrl': host, 'PublishableKey': key}


def verify(env):
    data = config(env)
    api = data['BackendUrl'] + '/rest'
    url = api + '/rpc/pato_visita'
    preflight = request.Request(url, method='OPTIONS', headers={
        'Origin':ORIGIN, 'Access-Control-Request-Method':'POST',
        'Access-Control-Request-Headers':'apikey,content-type'})
    with request.urlopen(preflight, timeout=25) as r:
        if r.headers.get('Access-Control-Allow-Origin') not in (ORIGIN, '*'):
            raise ValueError('A origem do GitHub Pages foi recusada')
        headers = r.headers.get('Access-Control-Allow-Headers','').lower()
        if headers != '*' and not ('apikey' in headers and 'content-type' in headers):
            raise ValueError('Cabeçalhos do navegador não autorizados')
    defaults = {'Origin':ORIGIN, 'apikey':data['PublishableKey']}
    # A null input checks the production function without creating a visit.
    values = [True, False, None] if env == 'preview' else [None]
    for first in values:
        req = request.Request(url, method='POST', headers={**defaults, 'Content-Type':'application/json'},
                              data=json.dumps({'primeiro':first}).encode())
        with request.urlopen(req, timeout=25) as r:
            if r.headers.get('Access-Control-Allow-Origin') not in (ORIGIN, '*'):
                raise ValueError('O navegador não poderá ler a confirmação')
            if json.load(r) is not (first is not None):
                raise ValueError('Falha de validação do contador')
    try:
        with request.urlopen(request.Request(api + '/diario?limit=1',headers=defaults),timeout=25):
            raise ValueError('A consulta pública da tabela deveria ser recusada')
    except error.HTTPError as exc:
        if exc.code not in (401,403,404):
            raise
    return data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('acao',choices=['criar','verificar'])
    args = parser.parse_args()
    if args.acao == 'criar':
        if APP in json.dumps(aws('app','list')):
            raise SystemExit('Esse nome de aplicativo já existe. Nenhum recurso foi alterado.')
        for env in ['preview','production']:
            print('Preparando '+env, file=os.sys.stderr, flush=True)
            aws('deploy','--app',APP,'--env',env,'--prebuilt','public')
            data = verify(env)
    else:
        data = verify('production')
    print(json.dumps(data))


if __name__=='__main__':
    main()
