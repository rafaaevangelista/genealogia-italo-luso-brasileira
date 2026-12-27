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

Campos: `ahnentafel`, `name`, `aka[]`, `sex`, `birth`/`marriage`/`death` (cada um com `date`, `place`, `evidence`, `source`), `father`, `mother`, `status`, `evidence`, `sources[]` (`tier`, `cite`, `url`, `transcript`), `missing`, `notes`, `media[]`, `same_person_as[]`, `searches[]`, `living`.

## Pessoas vivas

Por padrão, quem pode estar vivo aparece só como "Pessoa viva": nome, datas, fontes, notas e imagens ficam de fora do site e do CSV. É tratado como vivo quem não tem óbito comprovado e pode ter nascido há menos de 110 anos. Sem data de nascimento, o limite é calculado a partir do filho (nascimento menos 12 anos), geração a geração. Óbito de nível E não conta como prova.

Para corrigir um caso, usar `"living": true` ou `"living": false` na ficha. Na dúvida, o gerador oculta.

O nome completo dessas pessoas também é retirado dos textos das outras fichas. **Isso não substitui a leitura antes de publicar**: apelido, prenome solto, parentesco descrito em nota e informação visível numa imagem não são reconhecidos. As imagens não são copiadas nem alteradas, e os metadados delas continuam lá. O terminal lista as que não devem ser publicadas.

Para uso próprio, a versão completa:

```
node build-tree.mjs --tickets ./tickets --media ./media --incluir-vivos
```

Sem `--out`, essa versão é gravada em `site-privado/`, separada da que se publica.

## Buscas já feitas

O campo `searches[]` registra cada busca, inclusive a que não achou nada, para que não seja refeita:

```json
"searches": [{
  "date": "2026-12-20",
  "where": "Paróquia de Vila Exemplo, batismos",
  "ref": "grupo de imagens 0000000",
  "period": "1880-1890",
  "terms": ["Exemplo", "Exenplo"],
  "method": "texto_integral",
  "result": "nada",
  "notes": "Falta ler as imagens uma a uma."
}]
```

`result`: `nada`, `inconclusivo` ou `achado`. `method`: `imagem`, `texto_integral`, `indice` ou `catalogo`. As buscas aparecem na ficha da pessoa e, reunidas, em `buscas.csv`. O gerador avisa quando há um "nada" sem método declarado ou obtido só no catálogo, porque nenhum dos dois permite concluir que o registro não existe.

## Imagens de registro

Criar `media/` e nomear os arquivos com o prefixo da ficha — `A-11_casamento1889.jpg` é associado automaticamente a A-11. Ou declarar no campo `media[]`.

## Validação

Reporta, sem interromper a geração: ficha sem nível de evidência, nível fora da escala A-E, sexo em conflito com a posição na numeração, ramo órfão, `same_person_as` apontando para número inexistente, JSON inválido e duas fichas para o mesmo número.

Confere também as datas, comparando anos: nascimento ou casamento posterior ao óbito, casamento antes dos 12 anos, vida de mais de 110 anos, pai ou mãe com menos de 12 anos, mãe com mais de 55 ou pai com mais de 80, filho nascido depois da morte da mãe (ou mais de um ano depois da do pai) e datas incompatíveis entre fichas marcadas como a mesma pessoa. Entende "c. 1850", "antes de 1850", "década de 1850", "1850-60" e "século XIX", e só acusa o que continua errado na leitura mais favorável da data.

Avisos sobre pessoas ocultas aparecem só no terminal, não na página.

## Testes

```
node --test
```

A ocultação de vivos, a auditoria de datas e o registro de buscas foram inspirados no [Found](https://github.com/0xBreadguy/found) (MIT). O código daqui é próprio.
