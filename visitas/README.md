# Contagem de visitas

Versão de trabalho para o jogo em português e inglês. O código deste diretório não ativa a coleta no GitHub Pages.

Uma visita começa na primeira abertura visível ou após 30 minutos sem abrir a página. O navegador guarda apenas o horário local da última abertura para o contador. O jogo envia um único valor lógico indicando se é o primeiro acesso registrado naquele navegador. A tabela soma visitas e novos navegadores por dia no horário de Brasília. Os totais ficam disponíveis para consulta administrativa em totais.sql.

O total de novos navegadores é uma aproximação. Trocar de aparelho ou apagar dados pode aumentar o valor. Bloqueios de armazenamento, falhas de rede e preferências de privacidade podem reduzi-lo. A API aceita incrementos públicos e os totais podem ser afetados por tráfego automatizado. A contagem não indica quantas pessoas iniciaram partidas.

## Teste local

Na raiz da cópia do jogo, execute `python3 visitas/gerar.py --test` e depois `node --test build-visitas/verify.cjs`. A configuração de teste não envia dados a um serviço real. O gerador prepara os arquivos separadamente e não publica o resultado.

## Integração

Após aplicar contador.sql na migração do banco escolhido, configure PATO_URL com a origem HTTPS do projeto Supabase e PATO_PUBLIC_KEY com a chave publicável sb_publishable_. Execute o gerador sem --test. Use somente chave publicável. Valide a gravação e a consulta administrativa antes de publicar.
