# Bibliografia histórica como instrumento de busca

## A ideia

Historiadores que escrevem sobre escravidão, migração ou uma região específica trabalharam os mesmos arquivos que você precisa, e publicam **nomes**: em tabelas, apêndices nominais, notas de rodapé e transcrições no corpo do texto. Uma tese que trabalhou um fundo não digitalizado é o melhor substituto remoto que existe para esse fundo.

Isso ajuda no caso do APERS, em que muita coisa está indexada mas só se consulta presencialmente. Uma dissertação que leu aqueles inventários cita caixa, maço e nome. Você não pode abrir o documento, mas pode ler quem o abriu.

## O que se encontra na bibliografia

1. **Nomes diretamente** — apêndices nominais, tabelas de anúncios de fuga, listas de matrícula, quadros de posse de cativos por senhor.
2. **A referência de arquivo** — e isso vale mais que o nome. Uma nota que diz "Arquivo Público do Estado de São Paulo, caixa 39, ordem 516, antigo maço 21" te dá a coordenada exata para pedir ou consultar depois. É o instrumento de busca que o arquivo muitas vezes não publica.
3. **O mapa do acervo** — qual fundo guarda o quê, o que sobreviveu, o que se perdeu, quais anos faltam. Economiza viagens.
4. **O contexto que decide leitura** — se naquela comarca e década os registros de cor eram feitos de tal modo, se havia prática de reconhecimento tardio de filhos, se a paróquia manteve livro separado de escravos.

## Onde procurar

- **BDTD** (`bdtd.ibict.br`) — teses e dissertações brasileiras, texto integral, busca por palavra. Primeira parada.
- **Repositórios institucionais** da universidade da região (Lume/UFRGS para o Rio Grande do Sul, e equivalentes).
- **Anais da ANPUH** — simpósios nacionais e regionais; muita comunicação com tabela nominal.
- **SciELO** e **Portal de Periódicos CAPES**.
- **Revista da ASBRAP** (`asbrap.org.br`) — genealogia paulista revisada, com citação de fonte primária. Ver `pistas-da-web.md`.
- **Google Scholar** com o nome do município mais "escravidão", "inventários", "batismos".

## Busca eficiente

Buscar por **topônimo mais tipo de fonte**, não por sobrenome: "Alegrete inventários escravidão", "Campanha gaúcha cativos século XIX". O sobrenome do seu ancestral quase nunca está no título ou no resumo, mas está no PDF — então depois de localizar a tese, buscar o sobrenome **dentro** do arquivo.

Teses em PDF são pesquisáveis por texto. Baixar e procurar o nome, as variantes de grafia e o nome do escravizador, se conhecido.

## Roteiro por município

Fazer uma vez para cada município e período em pesquisa, **logo que o município aparece**, antes de partir para colaterais:

1. Buscar teses, dissertações e artigos por **município + tipo de fonte + período**. Ler as referências dos que forem achados para chegar aos seguintes.
2. Baixar o PDF e extrair o texto com `pdftotext -layout`. Conferir quais páginas vieram vazias: são imagem e precisam ser lidas à parte.
3. Procurar no texto o nome do ancestral e suas grafias; **cônjuges, padrinhos e testemunhas**; o escravizador; e os termos `Filme`, `DGS`, `familysearch.org`, `Livro`, `maço`, `estante`.
4. Registrar três coisas separadas: **pessoas** (nível C, com página), **coordenadas de arquivo** (vão para o campo `missing` do ticket) e **números de filme** (testar no FamilySearch).
5. Anotar também o que **não** foi achado. Nome ausente de uma tese não diz nada sobre a pessoa: o autor publica exemplos, não o fundo inteiro.

Exemplo de resultado desse roteiro: [Alegrete](../acervos/alegrete.md).

## Como isso entra no ticket

Uma tabela publicada é **nível C** — fonte secundária, por melhor que seja o trabalho. O historiador pode ter normalizado grafia, resumido, ou errado a transcrição.

O valor está na **referência de arquivo indicada na nota**. O fluxo correto:

1. Nome encontrado em tabela de tese → ticket em nível C, com a citação bibliográfica completa como fonte.
2. A nota de rodapé que indica o documento original → vai para o campo `missing`: "confirmar em [arquivo, fundo, caixa, maço]".
3. Quando o documento original for lido → o ticket sobe para A e a tese vira fonte de apoio, não fonte principal.

**Nunca promover um nome de tabela a nível A.** E registrar sempre a citação completa, porque a página e o volume são o que permite voltar.

## Armadilha

Historiografia tem controvérsia. Dois autores podem ler o mesmo maço e discordar sobre quem é filho de quem. Se duas obras divergem, isso é informação: registrar as duas leituras no ticket e marcar como não resolvido, em vez de escolher a que confirma a hipótese em curso.
