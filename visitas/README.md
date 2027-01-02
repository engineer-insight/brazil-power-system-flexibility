# Visitas ao jogo

O contador desta versão de trabalho só entra no ar quando o jogo com o endereço confirmado do AWS Amplify for publicado em `gh-pages`. O código mantém a mesma contagem no português e no inglês.

## Como ler os números

- **Visitas** soma as primeiras aberturas e os retornos depois de pelo menos 30 minutos sem abrir o jogo. Quem abre o jogo e sai sem iniciar uma partida também conta.
- **Novos navegadores** soma as primeiras visitas registradas em cada perfil de navegador. Uma pessoa em dois dispositivos pode contar duas vezes. Duas pessoas que usam o mesmo perfil podem contar uma vez.
- **Visitas hoje** e **Novos hoje** usam o horário de Brasília.

O contador salva no navegador apenas o horário da última abertura. A solicitação contém um único valor lógico que indica a primeira visita ou o retorno. A tabela privada contém data e dois totais. A infraestrutura pode processar metadados técnicos de rede. Bloqueios de armazenamento, sinais de privacidade, indisponibilidade do serviço e falhas de rede podem reduzir os números. Limpar dados ou gerar tráfego artificial pode aumentá-los. O resultado é uma estimativa. O navegador não precisa entrar em uma conta e só pode pedir um incremento por chamada. O nome e a pontuação do ranking ficam fora da contagem.

[Entrar sem somar uma visita](https://engineer-insight.github.io/brazil-power-system-flexibility/?contar=0) · [Open without counting](https://engineer-insight.github.io/brazil-power-system-flexibility/en/?contar=0)

## Consulta privada

Após a ativação, a consulta em [totais.sql](totais.sql) mostra as quatro medidas. Na raiz do repositório, com uma sessão AWS autorizada e a CLI v2 com suporte a amplifygen3, execute o comando a seguir. A consulta requer Docker ou psql 16 ou posterior.

```sh
aws amplifygen3 db query --app pato-visitas-figueiro --env production --region us-east-1 --file visitas/totais.sql
```

No plano Basic, a AWS pausa o banco após sete dias sem uso ou quando o limite de processamento é atingido. A pausa interrompe a contagem e o jogo continua disponível. Para reativar depois da inatividade ou da renovação da franquia, use `aws amplifygen3 backend resume --app pato-visitas-figueiro --region us-east-1`. Acessos durante a pausa ficam fora dos totais.

## Configuração do contador

A pasta [amplify](amplify) contém a configuração do aplicativo, uma página de acesso ao jogo e a migração SQL versionada. Ela é independente da Axionn. O jogo continua no GitHub Pages. A tabela fica em um esquema privado. Somente a função de incremento é exposta ao papel anônimo.

1. Confirme o plano Basic na conta AWS destinada ao jogo e a região Virgínia do Norte. O script não contrata recursos adicionais nem altera o plano. Ele cria o aplicativo e os papéis padrão do Amplify.
2. Na raiz desta versão de trabalho, execute o primeiro comando abaixo. O script cria o ambiente de teste e valida a origem, o acesso ao banco e o incremento antes de criar o ambiente de produção. Em produção usa um valor nulo para testar sem somar uma visita. O segundo comando permite repetir a verificação da produção sem uma nova implantação.
3. O arquivo de configuração contém apenas os dois campos públicos BackendUrl e PublishableKey. Não inclua credenciais da conta. Gere o jogo com o terceiro comando e rode os testes antes de publicar apenas o conteúdo de build-visitas.

```sh
python3 visitas/ativar.py criar > /tmp/pato-publico.json
python3 visitas/ativar.py verificar > /tmp/pato-publico.json
python3 visitas/gerar.py --aws < /tmp/pato-publico.json
node --test build-visitas/verify.cjs
```

## Teste local

Em uma cópia de desenvolvimento, rode os comandos abaixo. O modo de teste usa um endereço inválido e requisições simuladas. Nunca publique a saída de teste. O teste do banco usa o PostgreSQL embarcado do PGlite e não acessa a AWS.

```sh
python3 visitas/gerar.py --test
npm install --no-save --ignore-scripts --no-audit --no-fund @electric-sql/pglite@0.3.15
node --test build-visitas/verify.cjs visitas/test-db.mjs
```

[Plano e franquias](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) · [Pausas e reativação](https://docs.aws.amazon.com/amplify/latest/userguide/backend-capacity.html) · [Permissões](https://docs.aws.amazon.com/amplify/latest/userguide/backend-rls.html)
