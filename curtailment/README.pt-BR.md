# A queda dos cortes no país justifica rever a projeção de uma carteira solar?

**Felipe Figueiró** · Curtailment no Brasil · Setembro de 2026  
[Boletim original · PDF, 4 páginas](./2026-09_Curtailment_Felipe_Figueiro.pdf) · [English](./README.md) · [Operação e flexibilidade do SIN](../README.pt-BR.md)

Em setembro, os cortes de geração eólica e solar somaram **5,11 TWh**, queda de **9,0%** frente a agosto. A eólica respondeu por todo o recuo. Na solar, o volume de cortes aumentou mesmo com um dia a menos no mês.

Um gestor que aplicasse a queda nacional à sua carteira solar poderia superestimar a energia disponível para entrega. Antes de mudar a projeção, é preciso verificar o que aconteceu nas usinas que compõem a carteira.

**Método de cálculo.** Agreguei os registros de restrição do ONS por fonte e por mês. Para medir a intensidade dos cortes, relacionei a energia restringida à geração de referência. Para mostrar a variação dentro de cada mês, calculei os percentis 10 e 90 das taxas diárias. Depois, comparei os volumes da eólica e da solar separadamente.

| Pág. 1 · Taxa de restrição | Pág. 3 · Volume por fonte |
| :---: | :---: |
| [![Cortes de 5,11 TWh em setembro e série da taxa mensal de restrição com faixa P10 a P90](./figures/curtailment-2026-09-p1.png)](./figures/curtailment-2026-09-p1.png) | [![Em setembro os cortes eólicos caíram para 3,46 TWh e os solares subiram para 1,65 TWh](./figures/curtailment-2026-09-p3.png)](./figures/curtailment-2026-09-p3.png) |

*Setembro de 2026, pp. 1 e 3. Dados do ONS para eólica e solar, sem micro e minigeração distribuída.* [Abrir o PDF original](./2026-09_Curtailment_Felipe_Figueiro.pdf).

## O efeito de um dia a menos

| Fonte | Agosto · 31 dias | Setembro · 30 dias | Média diária em agosto | Média diária em setembro |
| :--- | ---: | ---: | ---: | ---: |
| Eólica | 4,02 TWh | 3,46 TWh | 129,7 GWh | 115,3 GWh |
| Solar | 1,60 TWh | 1,65 TWh | 51,6 GWh | 55,0 GWh |

Na solar, o volume médio diário de cortes subiu cerca de **6,6%**. A comparação ajusta a duração dos meses. Para saber se a **taxa** de restrição solar também subiu, falta comparar esses volumes com a geração de referência da própria fonte em cada mês.

<details>
<summary>Como calcular e interpretar os indicadores</summary>

A página 3 do boletim traz os volumes mensais por fonte. Calculei as médias diárias dividindo os valores em GWh pelos dias de cada mês. Para a solar, a variação é (1.650 / 30) ÷ (1.600 / 31) − 1. O resultado é aproximado porque os volumes publicados estão arredondados. A queda de 9,0% no conjunto das duas fontes é a informada na página 1.

A taxa de **26,85%** em setembro relaciona a energia restringida à geração de referência do conjunto eólico e solar observado. O gráfico da página 1 mostra a taxa mensal e a faixa entre os percentis 10 e 90 das taxas diárias de cada mês.

De janeiro a setembro de 2026, o volume chegou a **29,22 TWh**, alta de **16,3%** sobre o mesmo período de 2025 (p. 2). Como a composição das usinas observadas varia, essa comparação, isoladamente, não permite atribuir a alta a uma piora operacional.

</details>

## A queda nacional também ocorreu na região da usina?

Para quem opera poucas usinas, importa saber se os cortes se repetem nos locais e horários de maior produção. O boletim de setembro compara volumes por fonte. Para avaliar um ponto de conexão específico, é preciso examinar as séries da usina e o contexto da rede nos mesmos horários.

**Indicadores do Curtailment Index.** Os registros de 30 minutos permitem comparar a frequência, a duração e os motivos dos cortes entre regiões. Nos estudos por carteira, a recorrência das restrições nas horas de maior produção orienta a revisão das premissas de entrega.

## Da pesquisa à decisão por usina

Minha pesquisa sobre cortes de geração fundamenta o [diagnóstico de exposição de receita e alternativas de mitigação](https://axionnenergia.com/modelos/curtailment). Para rever uma premissa de entrega, começo comparando as mesmas usinas nos horários das restrições. Uma indisponibilidade de equipamento e uma restrição do sistema podem produzir quedas semelhantes de geração, mas pedem respostas diferentes.

O efeito na receita depende do horário, do submercado e do contrato. Para avaliar um investimento local, comparo o custo da intervenção com a receita que ela poderia preservar.

[Como funciona o diagnóstico por ativo e carteira](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.pt-BR.md) · [Exemplo com dados de julho de 2026 no AXIONN Lab](https://axionnenergia.com/lab)

## Fontes e cobertura

- Felipe Figueiró. [*Cortes recuam 9,0% em setembro, para 5,11 TWh*](./2026-09_Curtailment_Felipe_Figueiro.pdf). Boletim de setembro de 2026. Os resultados mensais são os da publicação original. As médias diárias foram calculadas para esta página.
- ONS · [Restrições de usinas eólicas](https://dados.ons.org.br/dataset/restricao_coff_eolica_usi) e [fotovoltaicas](https://dados.ons.org.br/dataset/restricao_coff_fotovoltaica). Catálogo consultado em 15/12/2026. Os registros abrangem as modalidades Tipo I, II-B e II-C e podem passar por revisões. O recorte exclui micro e minigeração distribuída (MMGD). As usinas Tipo III são objeto de [outro estudo](../README.pt-BR.md#curtailment-usinas-tipo-iii-e-coordenação-da-distribuição).

[Como citar](../CITATION.md) · [Direitos autorais](../COPYRIGHT.md)
