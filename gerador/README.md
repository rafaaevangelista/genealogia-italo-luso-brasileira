# Gerador de árvore

Lê fichas de ancestrais em JSON e gera um site navegável e um CSV. Node, sem dependências.

```
node build-tree.mjs --tickets ./tickets --media ./media --out ./site --title "Árvore"
```

Abrir `site/index.html` no navegador. O HTML é autocontido — nada externo, funciona offline e pode ser aberto por arquivo local.

## A ideia

A árvore é colorida **por nível de evidência**, não por geração nem por ramo. Bate-se o olho e vê-se onde ela é frágil: um ramo verde que termina em dois nós âmbar diz exatamente onde está o trabalho. Clicar em alguém abre a ficha com fontes, transcrições e o campo "falta para subir de nível", que é a fila de pesquisa.

## Fichas

Uma por pessoa, em `tickets/A-<n>.json`, numeração Ahnentafel (pai de *n* é 2*n*, mãe é 2*n*+1). Exemplos comentados em [`exemplo/tickets/`](exemplo/tickets/).

Campos: `ahnentafel`, `name`, `aka[]`, `sex`, `birth`/`marriage`/`death` (cada um com `date`, `place`, `evidence`, `source`), `father`, `mother`, `status`, `evidence`, `sources[]` (`tier`, `cite`, `url`, `transcript`), `missing`, `notes`, `media[]`, `same_person_as[]`.

## Imagens de registro

Criar `media/` e nomear os arquivos com o prefixo da ficha — `A-11_casamento1889.jpg` é associado automaticamente a A-11. Ou declarar no campo `media[]`.

## Validação

Reporta, sem interromper a geração: ficha sem nível de evidência, nível fora da escala A-E, sexo em conflito com a posição na numeração, ramo órfão, `same_person_as` apontando para número inexistente, JSON inválido e duas fichas para o mesmo número.
