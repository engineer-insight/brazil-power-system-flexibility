from pathlib import Path
from hashlib import sha256
import base64,json,re,sys
import shutil
from datetime import datetime
from zoneinfo import ZoneInfo
from urllib.parse import urlsplit
backend=Path(__file__).resolve().parent
prev=backend.parent
dest=prev/'build-visitas'
testing=sys.argv[1:]==['--test']
if testing:
    url='https://example.invalid'
    public='test-only'
elif sys.argv[1:]==['--aws']:
    # Read only the public fields returned by aws amplifygen3 backend info.
    cfg=json.load(sys.stdin)
    if set(cfg)!={'BackendUrl','PublishableKey'}:
        sys.exit('Expected BackendUrl and PublishableKey only')
    url=cfg['BackendUrl'].rstrip('/')
    public=cfg['PublishableKey']
    parts=urlsplit(url)
    if parts.scheme!='https' or parts.path or parts.query or parts.fragment or not re.fullmatch(
        r'[a-z0-9][a-z0-9.-]*[.][a-z]{2,}',parts.netloc) or parts.netloc.endswith('.invalid'):
        sys.exit('Invalid Amplify backend URL')
    if not isinstance(public,str) or not re.fullmatch(r'[!-~]{16,4096}',public) or re.search(
        r'[<>&]|^(?:AKIA|ASIA|sb_secret_|aws_secret|github_pat_|ghp_)',public,re.I):
        sys.exit('Expected the published client key')
else:
    sys.exit('Usage: python3 visitas/gerar.py --test | --aws < public-config.json')
endpoint=url+'/rest/rpc/pato_visita'
today=datetime.now(ZoneInfo('America/Sao_Paulo')).date()
info=json.loads((prev/'version.json').read_text())
if info['version']!='1.2.2':
    sys.exit('Expected v1.2.2 input')
if dest.exists() and any(item.is_symlink() or (item.is_file() and
        item.relative_to(dest).as_posix() not in {*info['files'],'version.json'}) for item in dest.rglob('*')):
    sys.exit('Unexpected files in build-visitas')
for f in info['files']:
    if not (prev/f).exists() and f.endswith('.jpg') and '--test' in sys.argv:continue
    if sha256((prev/f).read_bytes()).hexdigest()!=info['files'][f]['sha256']:
        sys.exit('Unexpected input '+f)
    (dest/f).parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(prev/f,dest/f)
settings=json.loads((backend/'config.json').read_text())
script=(backend/'count.js').read_text().replace('/* SERVICE */',(backend/'service.js').read_text().strip())
settings['connect']=endpoint
script=script.replace('ENDPOINT',json.dumps(endpoint)).replace('PUBLISHABLE_KEY',json.dumps(public))
code=(prev/'verify.cjs').read_text().replace('1.2.2','1.3.0')
test=(backend/'visit-tests.inc').read_text().replace('/* CHECK_BACKEND */',(backend/'checks.inc').read_text().strip())
key="  test('SIN v1"
assert code.count(key)==1
(dest/'verify.cjs').write_text(code.replace(key,test+'\n'+key))
for lang,prefix in [('pt',''),('en','en/')]:
    pt=lang=='pt'
    html=(prev/prefix/'index.html').read_bytes().decode()
    assert html.count('1.2.2')==4
    html=html.replace('1.2.2','1.3.0')
    assert html.count('</script><!--')==1
    html=html.replace('</script><!--',script+'</script><!--')
    old="issues/5/comments; script-src"
    assert html.count(old)==1
    html=html.replace(old,'issues/5/comments '+settings['connect']+'; script-src')
    href="if(link)link.href='"+('./en/' if pt else '../')+"'+"
    assert html.count(href)==1
    html=html.replace(href,href+"(new URLSearchParams(location.search).get('contar')==='0'?'?contar=0':'')+")
    title='Contagem de visitas' if pt else 'Visit count'
    note=('Para contar visitas, o jogo salva neste navegador o horário da última abertura. As versões em português e inglês compartilham a contagem. ' if pt else 'To count visits, the game saves the last opening time in this browser. Both languages share the same counter. ')+settings[lang]
    note+=(' O jogo não envia seu apelido nem sua pontuação ao contador.' if pt else 'The game never sends your nickname or score to the counter.')
    intro='<details class="reading"><summary>'+title+'</summary><p>'+note+'</p></details>'
    assert "'" not in intro
    anchor="SIL OFL 1.1.</p>'+btn('close'"
    assert html.count(anchor)==1
    html=html.replace(anchor,"SIL OFL 1.1.</p>"+intro+"'+btn('close'")
    m=re.search(r'<script>(.*?)</script>',html,re.S);js=m.group(1).replace('\r\n','\n').replace('\r','\n')
    b64=base64.b64encode(sha256(js.encode()).digest()).decode()
    html=re.sub(r"script-src 'sha256-[^']+'","script-src 'sha256-"+b64+"'",html)
    (dest/prefix/'index.html').write_bytes(html.encode())
    read=(prev/prefix/'README.md').read_text()
    key='## Ranking opcional' if pt else next(s for s in read.splitlines() if s.startswith('## ') and 'leaderboard' in s.lower())
    desc="""A primeira visita registrada em cada perfil do navegador conta como um navegador novo. Abrir o jogo depois de um intervalo de pelo menos 30 minutos desde a última abertura soma uma visita. Atualizações e trocas de idioma dentro desse intervalo ficam na mesma visita. O contador mede aberturas da página, independentemente de o visitante iniciar uma partida.

Os valores são estimativas. Usar outro dispositivo ou apagar os dados do navegador pode aumentar o total. Bloqueios de armazenamento, falhas de rede, Do Not Track e Global Privacy Control podem reduzi-lo. O contador não recupera visitas anteriores à v1.3.0. [Abrir sem contar](https://engineer-insight.github.io/brazil-power-system-flexibility/?contar=0).""" if pt else """The first counted visit in each browser profile counts as a new browser. Opening the game at least 30 minutes after the previous opening starts a new visit. Reloads and language switches within that window share one visit. A page visit counts even if the visitor never starts a game.

These are estimates. Multiple devices and cleared storage can inflate counts. Blocked storage, network issues, Do Not Track and Global Privacy Control can lower them. Earlier visits cannot be reconstructed. [Open without counting](https://engineer-insight.github.io/brazil-power-system-flexibility/en/?contar=0)."""
    assert read.count(key)==1
    (dest/prefix/'README.md').write_text(read.replace(key,'## '+title+'\n\n'+note+'\n\n'+desc+'\n\n'+key))
doc=(prev/'CHANGELOG.md').read_text()
q=chr(96)
doc=doc.replace(f' e {q}game/v1.2.2{q} preservam',f', {q}game/v1.2.2{q} e {q}game/v1.3.0{q} preservam')
doc=doc.replace('| Versão de 29/12/2026 | Mudança |','| Versão | Mudança |')
doc=doc.replace('| [v1.2.2]', '| [v1.3.0](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.3.0) | 02/01/2027 · Visitas e estimativa de novos navegadores. |\n| [v1.2.2]')
doc=doc.replace('## v1.2.2 •','''## v1.3.0 • Contagem de visitas • 02/01/2027

O jogo conta visitas e primeiras aberturas por navegador, com deduplicação entre português e inglês. A contagem começa nesta versão. Interrupções do serviço não impedem a partida. As regras, os dados do SIN, a duração das rodadas e o ranking permanecem iguais. [Método e limitações](./README.md#contagem-de-visitas).

## v1.2.2 •''')
doc=doc.replace('## English\n','''## English

Version 1.3.0 counts visits and first visits per browser across both languages. Earlier visits are unavailable. The game keeps working if the counter is offline. [Method and limitations](./en/README.md#visit-count).
''')
(dest/'CHANGELOG.md').write_text(doc.replace('02/01/2027',today.strftime('%d/%m/%Y')))
manifest=json.loads((prev/'version.json').read_text())
manifest.update(version='1.3.0',date=today.isoformat(),branch='game/v1.3.0',previous=dict(version='1.2.2',branch='game/v1.2.2',commit='264526a2b530583ed8edf59e0f8953ed5b450ab9'))
for f in manifest['files']:
    if f.endswith('.jpg'):continue
    data=(dest/f).read_bytes()
    manifest['files'][f]={'bytes':len(data),'sha256':sha256(data).hexdigest()}
(dest/'version.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n')
