---
name: genealogia-luso-brasileira
description: Pesquisa genealógica em arquivos do Brasil, Portugal e Itália, inclusive registros de pessoas escravizadas — busca por DGS no FamilySearch, APERS, paróquias, registro civil — com ticket por ancestral, nível de evidência obrigatório e gerador de árvore.
---

# Pesquisa genealógica ítalo-luso-brasileira

## Princípios

1. **Todo ancestral é um ticket.** Um JSON por pessoa, numeração Ahnentafel. Esquema em `exemplo/tickets/`.
2. **Nível de evidência em toda afirmação.** Frase sem nível é frase não dita.
3. **Pesquisa colateral é permitida e muitas vezes é o único caminho.** Fluxo só-retrógrado é regra ruim aqui.
4. **Hipótese não vira família.** Nunca consolidar os parentes de um candidato antes de o candidato estar confirmado.
5. **Nunca repetir nota não verificada como pano de fundo.** Se veio de nota de trabalho do pesquisador, dizer isso toda vez — é assim que hipótese vira fato por desgaste.
6. **Ausência de registro não é fato sobre a pessoa.** É fato sobre o arquivo.

## Níveis de evidência

**A** registro primário, imagem lida · **B** primário por índice, transcrição ou HTR, imagem não aberta · **C** secundário ou tardio, tabela em obra historiográfica · **D** árvore de terceiro ou compilação antiga, com fonte citada · **E** hipótese, tradição familiar, árvore sem fonte.

Nada abaixo de B entra na árvore como estabelecido.

**Regra de desempate: vence o registro mais antigo e mais próximo do fato.** Registro tardio *regulariza* o que o anterior deixou em branco — é a armadilha estrutural deste tipo de pesquisa. Quando duas fontes discordam, registrar as duas e marcar como não resolvido, em vez de escolher a que confirma a hipótese em curso.

Detalhe completo, com a numeração Ahnentafel e a ressalva do colapso de pedigree, em `referencias/niveis-de-evidencia.md`.

## Antes de buscar

Ler a referência que corresponde ao caso:

- `referencias/brasil.md` — a técnica de busca em texto integral por DGS no FamilySearch, que é o que mais rende; APERS; Alegrete; Campinas; imigração.
- `referencias/brasil-escravidao.md` — **ler a abertura antes de qualquer busca sobre ancestral escravizado.** Há um ponto de método que inverte a genealogia convencional: a chave de busca costuma ser o nome do escravizador, não o do ancestral.
- `referencias/portugal.md` e `referencias/italia.md`.
- `referencias/bibliografia-como-instrumento.md` — como alcançar acervo que não se pode visitar.
- `referencias/busca-em-instrumentos-de-pesquisa.md` — **a busca do catálogo de um arquivo procura em descrições, não no conteúdo.** Os instrumentos de pesquisa costumam ser PDFs com OCR indexado por buscadores externos: busca restrita ao domínio acha nome que o catálogo não acha.
- `referencias/campinas-escravidao.md` — fundo judiciário do CMU (50 mil processos), meia sisa, ações de liberdade, Gazeta de Campinas.
- `referencias/pistas-da-web.md` — o que extrair de árvore alheia sem importar erro.
- `referencias/leitura-de-registros.md` — armadilhas na leitura do documento.
- `referencias/dna.md` — se houver dado genético envolvido.

## Gerador de árvore

`scripts/build-tree.mjs`, Node, sem dependências:

```
node scripts/build-tree.mjs --tickets ./tickets --media ./media --out ./site --title "Árvore"
```

Gera HTML autocontido e CSV. A árvore é colorida **por nível de evidência**, o que torna visível onde ela é frágil. Clicar em alguém abre a ficha com fontes, transcrições e o campo `missing` — que é a fila de trabalho. Valida e reporta ficha sem nível, nível fora da escala, sexo em conflito com a posição, ramo órfão, referência a número inexistente e JSON inválido.

## Fluxo

1. Montar os tickets com o que já se sabe, cada um com seu nível.
2. Rodar o gerador e olhar as cores: C, D e E são a fila.
3. Identificar os bloqueantes — os que travam mais ancestrais acima.
4. Para cada um: localizar o acervo → verificar se tem texto integral → buscar → **abrir a imagem** → transcrever → anexar fonte com nível.
5. Quando o registro direto falta: virar para colateral (filhos, netos e irmãos do alvo, procurando menção ao nome dos pais) e para a bibliografia.
6. Ao fim de cada onda, reler os tickets de nível C ou pior e declarar o que ainda é hipótese.

## Nunca

Publicar dado de pessoa viva. Subir kit de DNA fasado ou reconstruído ao GEDmatch, que é proibido nos termos de upload. Tratar consenso entre árvores online como evidência. Promover nome de tabela bibliográfica a nível A.
