# Sites de genealogia: como extrair pista sem importar erro

## Regra única

**O valor de uma árvore alheia está nas fontes que ela cita, nunca nas conclusões que ela afirma.**

Uma árvore sem fonte anexada contribui com um nome para tentar, e nada mais. Uma árvore com fonte anexada contribui com uma coordenada de arquivo, que é o que interessa.

## Fluxo obrigatório

1. Ler a afirmação e separar: o que é **alegado** e o que é **citado**.
2. Criar ticket em **nível D** (alegação com fonte citada) ou **E** (alegação sem fonte).
3. O campo `missing` recebe: "localizar o registro primário em [o que a árvore cita]", ou "sem fonte — procurar registro primário do zero".
4. Só sobe de nível quando você abrir o documento.

Nunca copiar datas, lugares ou filiação de árvore alheia para dentro de um ticket como se fossem dados. Copiar como **alegação de terceiro, com autoria e data da captura**.

## A armadilha que mais custa tempo: relato circular

Dez árvores dizendo a mesma coisa parecem corroboração e quase nunca são. Em geral são dez cópias de uma única árvore sem fonte, propagada por importação de GEDCOM. Em plataformas colaborativas isso é ainda pior, porque a cópia volta para a origem e parece confirmação independente.

**Consenso entre árvores não é evidência.** Antes de dar peso a uma convergência, verificar se as árvores citam fontes *diferentes*. Se nenhuma cita fonte, o conjunto vale exatamente o que vale uma.

Sinal de alerta: data ou grafia idêntica e improvável repetida em todas (um dia exato para um nascimento do século XVIII, por exemplo), ou um erro característico que se repete.

## Plataformas

**FamilySearch Family Tree** — árvore única e colaborativa: qualquer pessoa edita qualquer registro, inclusive os seus. Isso tem duas consequências. Terceiros inserem dados sem fonte nos seus ancestrais — registrar isso em nota de pesquisa em vez de simplesmente apagar, para não entrar em guerra de edição. E o histórico de alterações mostra quem mudou o quê e quando, o que é útil para avaliar a procedência de uma afirmação.

**MyHeritage, Ancestry, Geneanet, Geni, WikiTree** — árvores privadas de usuários, qualidade muito variável. O WikiTree exige fonte com mais rigor que os demais. Geneanet é forte em Portugal, Espanha, França e Itália.

**Find a Grave / Billion Graves** — lápides fotografadas. A lápide é fonte primária para data de morte e às vezes de nascimento, mas a *transcrição* e a *filiação* no site são de voluntários. Pedir sempre a foto.

## Brasil: as compilações clássicas

**Genealogia Paulistana**, de Luís Gonzaga da Silva Leme, nove volumes publicados entre 1903 e 1905, é talvez a maior compilação genealógica brasileira. A partir de 1999 voluntários transcreveram a obra e desde 2003 ela está na internet. A genealogista Marta Maria Amato a reeditou com correções e acréscimos inéditos. **Toda a obra se organiza em torno do entrelaçamento das famílias paulistas com o casal João Ramalho e Bartira** — o que a torna a referência obrigatória para qualquer linha paulista colonial, e também a fonte de quase toda afirmação de descendência de Bartira que circula.

Tratar como **nível D**. Tem 120 anos, foi escrita antes de boa parte dos arquivos estar organizada, e contém erros documentados — artigos posteriores mostram, por exemplo, casais a quem Silva Leme atribui cinco filhos quando tiveram nove.

**Nobiliarquia Paulistana**, de Pedro Taques de Almeida Paes Leme, escrita por volta de 1750-1770, é a compilação anterior. **As duas discordam entre si** em pontos relevantes — há casais que aparecem sem descendência numa e com descendência na outra. Divergência entre as duas é motivo para marcar o ponto como não resolvido, não para escolher a versão conveniente.

**Revista da ASBRAP** (`asbrap.org.br`) — publica "achegas a Silva Leme": correções e ampliações **com citação de fonte primária**, tipicamente arquivo, caixa, ordem e maço. Vale mais que a própria Genealogia Paulistana, justamente porque indica a coordenada do documento. Ver `bibliografia-como-instrumento.md`.

**Centro de Memória da Unicamp** (`atom.cmu.unicamp.br`) — repositório com manuscritos genealógicos digitalizados, inclusive subsídios e correções manuscritas à Genealogia Paulistana.

## Colapso de pedigree

Linhas paulistas coloniais convergem fortemente: a mesma pessoa ocupa vários números Ahnentafel. Árvores online raramente marcam isso e exibem ancestrais repetidos como se fossem pessoas distintas, o que infla a contagem e dá falsa impressão de amplitude. Usar o campo `same_person_as` do ticket e nunca criar ticket duplicado.

## O que nunca fazer

Não importar GEDCOM de terceiro para dentro da sua base. Não aceitar ligação a nobreza ou a figura histórica famosa sem registro primário — é a classe de afirmação com maior taxa de erro em genealogia amadora, e a que mais se propaga. Não usar a quantidade de árvores que afirmam algo como medida de confiança.
