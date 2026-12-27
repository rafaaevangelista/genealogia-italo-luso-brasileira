# Níveis de evidência e organização por ticket

## Princípios

1. **Todo ancestral é um ticket.** Um arquivo JSON por pessoa, numeração Ahnentafel. Esquema em [`gerador/exemplo/tickets/`](../gerador/exemplo/tickets/).
2. **Nível de evidência em toda afirmação.** Frase sem nível é frase não dita.
3. **Pesquisa colateral é permitida e muitas vezes é o único caminho.** Fluxo só-retrógrado é regra ruim aqui.
4. **Hipótese não vira família.** Nunca consolidar os parentes de um candidato antes de o candidato estar confirmado. Pesquisar o alvo, não a parentela do palpite.
5. **Nunca repetir nota não verificada como pano de fundo.** Se uma informação veio de nota de trabalho própria, dizer isso toda vez que ela for usada — inclusive quando já tiver sido repetida várias vezes. É assim que hipótese vira fato por desgaste.
6. **Ausência de registro não é fato sobre a pessoa.** É fato sobre o arquivo.

## A escala

| | |
|---|---|
| **A** | registro primário, imagem lida, campos relevantes legíveis |
| **B** | registro primário conhecido só por índice, transcrição de terceiro ou HTR; imagem não aberta |
| **C** | registro secundário ou tardio; tabela nominal em obra historiográfica |
| **D** | árvore de terceiro ou compilação antiga, com fonte citada |
| **E** | hipótese própria, tradição familiar, árvore sem fonte |

Nada abaixo de B entra na árvore como estabelecido.

A distinção entre A e B parece burocrática e não é. Índice e transcrição de terceiro erram, e a transcrição automática de manuscrito (HTR) erra bastante. Uma ocorrência promissora num índice se dissolve na leitura da imagem com frequência alta — um nome que parecia ser o do seu ancestral vira outra pessoa quando a filiação aparece.

## Regra de desempate

**Vence o registro mais antigo e mais próximo do fato.**

Exemplo real. Um casamento de 1889 declara a noiva "filha de Innocencia da Paixão e de pai incógnito, natural do Rio Grande do Sul". O óbito dela, em 1948, declara "filha legítima de Manoel Tavares e de Inocência Tavares, natural de Alegrete". Cinquenta e nove anos separam os dois documentos. O segundo é mais específico e mais satisfatório, e é por isso que é perigoso: registro tardio **regulariza** o que o anterior deixou em branco. O declarante do óbito costuma ser um parente que repete o que ouviu, às vezes um genro que mal conheceu a sogra.

Na prática: a naturalidade específica e o nome do pai, nesse caso, são nível C. Não entram na árvore como estabelecidos, e não autorizam consolidar a família Tavares de Alegrete.

Quando duas fontes discordam, registrar as duas e marcar como não resolvido. Não escolher a que confirma a hipótese em curso — essa é a tentação mais forte e mais cara da pesquisa genealógica.

## Numeração

Ahnentafel: probando é A-1, pai de *n* é 2*n*, mãe é 2*n*+1.

**Ressalva importante para linhas paulistas coloniais:** o colapso de pedigree faz a mesma pessoa ocupar vários números. Na quinta geração acima já é comum; na décima é a regra. Usar o campo `same_person_as` e nunca criar ticket duplicado — do contrário a contagem de ancestrais infla e dá falsa impressão de amplitude.

Vale lembrar também que o número de ancestrais genealógicos dobra a cada geração, mas o número de blocos de DNA herdados não. Por volta da nona geração a maioria dos seus ancestrais documentados não contribuiu com nenhum segmento detectável no seu genoma. Ver [DNA](dna.md).

## Campos do ticket

`ahnentafel`, `name`, `aka`, `sex`, `birth`/`marriage`/`death` (cada um com `date`, `place`, `evidence`, `source`), `father`, `mother`, `status` (`confirmado` / `em_pesquisa` / `frio`), `evidence`, `sources[]` (com `tier`, `cite`, `url`, `transcript`), **`missing`**, `notes`, `media[]`, `same_person_as[]`, `searches[]`, `living`.

O campo **`missing`** é o que organiza o trabalho: nele vai, em uma frase, o que falta para aquele ticket subir de nível. "Abrir a imagem do assento" é diferente de "localizar o livro de óbitos de 1889-1908", que é diferente de "não há pista alguma". A fila de pesquisa é a lista dos `missing`, ordenada pelo número de ancestrais que cada um destrava.

## Fluxo

1. Montar os tickets com o que já se sabe, cada um com seu nível.
2. Rodar o [gerador](../gerador/README.md) e olhar as cores: C, D e E são a fila.
3. Identificar os bloqueantes — os que travam mais ancestrais acima.
4. Para cada um: localizar o acervo no catálogo → verificar se tem texto integral → buscar → **abrir a imagem** → transcrever → anexar a fonte com seu nível.
5. Quando o registro direto falta: virar para colateral (registros dos filhos, netos e irmãos do alvo, procurando menção ao nome dos pais) e para os padrinhos e testemunhas que se repetem. A varredura da [bibliografia](bibliografia-como-instrumento.md) do município vem **antes** disso, logo na primeira vez que ele aparece.
6. Ao fim de cada onda, reler os tickets de nível C ou pior e declarar explicitamente o que ainda é hipótese.
