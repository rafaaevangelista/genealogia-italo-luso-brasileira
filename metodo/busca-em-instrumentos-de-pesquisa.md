# Buscar dentro do instrumento, não no catálogo

## O problema

A busca de um catálogo de arquivo procura na **descrição** que o arquivista escreveu, não no **conteúdo** do documento. São coisas muito diferentes de tamanho.

Medida concreta: o catálogo do Centro de Memória da Unicamp retorna 21 resultados para "alforria". O fundo judiciário sob custódia do mesmo CMU tem por volta de **50 mil processos**, do fim do século XVIII a meados do XX, e a descrição do grupo diz explicitamente que entre eles há liberdade de escravos. Os 21 resultados não são o acervo: são as 21 descrições em que alguém escreveu aquela palavra.

Nome de pessoa é o caso extremo. Uma descrição arquivística registra o autor e o réu de um processo, e quase nunca as pessoas citadas dentro dele — que é exatamente onde está a pessoa escravizada, a testemunha, o padrinho, a mãe.

## A saída: os instrumentos de pesquisa são PDFs, e os PDFs têm OCR indexado

Arquivos publicam **relações de itens** — tabelas processo a processo, com número, tipo de ação, partes e ano. Esses instrumentos saem como PDF no site do arquivo. O OCR deles é indexado por buscadores externos, **mas não entra na busca do próprio catálogo**.

Consequência prática: uma busca web restrita ao domínio do arquivo encontra nomes que a busca do arquivo não encontra.

No CMU, dois PDFs cobrem o fundo judiciário inteiro, um por comarca, e trazem linhas assim:

> `95 · HOMICÍDIO · 1 · ANTÔNIO (ESCRAVO) · DOMINGOS (ESCRAVO) · 1806`
> `161 · DEVASSA CRIME (ARROMBAMENTO E FUGA DA CADEIA) · JOAQUIM NAÇÃO (ESCRAVO DE INÁCIO BUENO CAMARGO) · 1826`
> `25 · INQUIRIÇÃO TESTEMUNHAS (JUSTIFICAÇÃO LIBERDADE) · DE FRANCISCO, ESCRAVO DO ... · 1814`

São pessoas escravizadas nomeadas, com ano e número de processo, num índice que a busca do catálogo não alcança.

## Como fazer

1. **Busca web restrita ao domínio do arquivo**, com o nome entre aspas:
   `site:atom.cmu.unicamp.br "Joaquim Nação"`
   Funciona em qualquer arquivo que publique PDF — repositórios AtoM, páginas de instrumentos de pesquisa, boletins.

2. **Localizar e baixar os instrumentos inteiros.** Se um PDF-índice aparece numa busca, vale baixá-lo e procurar dentro dele localmente, com todas as variantes de grafia. É mais rápido e mais completo que consultar online.

3. **Buscar também pelo escravizador**, pelo topônimo e pelo tipo de ação — ver [`acervos/brasil-escravidao.md`](../acervos/brasil-escravidao.md).

4. **Buscar sem acento.** O OCR perde diacrítico com frequência: `"Innocencia"` e `"Inocencia"` dão resultados diferentes.

5. **Repositórios de periódicos digitalizados** têm o mesmo comportamento: o conteúdo OCR do jornal é indexado, e uma busca por nome pode achar uma notícia de cem anos atrás que menciona a pessoa. Notícia de jornal não é registro civil, mas situa a pessoa numa data e num lugar — e isso basta para saber em que livro procurar.

## Limites

OCR de manuscrito erra muito, e OCR de impresso do século XIX erra bastante. Resultado zero não é prova de ausência, aqui ainda menos que em outros lugares.

O instrumento de pesquisa é uma **relação**, não o documento. Encontrar o nome na tabela é nível B: dá o número do processo e autoriza pedir o documento, não substitui lê-lo.

Indexação externa é instável. Um PDF pode sair do índice do buscador sem que nada mude no arquivo. Quando um instrumento for útil, baixar e guardar.
