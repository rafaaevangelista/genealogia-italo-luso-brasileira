# Genealogia ítalo-luso-brasileira

Método, coordenadas de arquivo e uma ferramenta para pesquisa genealógica em acervos do Brasil, de Portugal e da Itália — incluindo registros de pessoas escravizadas.

Quase toda a documentação e o ferramental de genealogia disponíveis hoje foram feitos para o mundo anglófono. Quem pesquisa família brasileira redescobre sozinho, a cada vez, coisas que já foram descobertas: qual número de filme guarda o livro de batismos de uma paróquia, que um arquivo estadual está indexado mas não digitalizado, que determinado volume tem imagem e não tem transcrição. Este repositório existe para que esse trabalho não seja refeito.

## O que tem aqui

**[`metodo/`](metodo/)** — como conduzir a pesquisa e como avaliar o que se encontra.

- [Níveis de evidência e organização por ticket](metodo/niveis-de-evidencia.md) — a escala A-E, a regra de desempate entre registros que discordam, e a numeração Ahnentafel com a ressalva do colapso de pedigree.
- [Leitura de registros](metodo/leitura-de-registros.md) — sobrenomes devocionais, classificação de cor, idades declaradas, variação de grafia.
- [Bibliografia como instrumento de busca](metodo/bibliografia-como-instrumento.md) — como usar tese e artigo para alcançar acervo que você não pode visitar.
- [Buscar dentro do instrumento, não no catálogo](metodo/busca-em-instrumentos-de-pesquisa.md) — por que a busca do arquivo acha 21 coisas onde há 50 mil processos, e o que fazer a respeito.
- [Pistas da web](metodo/pistas-da-web.md) — o que extrair de árvore alheia sem importar erro, e por que consenso entre árvores não é evidência.
- [DNA](metodo/dna.md) — o que um segmento prova e o que não prova.

**[`acervos/`](acervos/)** — onde estão os documentos, com o que já foi verificado e quando.

- [Brasil](acervos/brasil.md) · [Registros de pessoas escravizadas](acervos/brasil-escravidao.md) · [Alegrete](acervos/alegrete.md) · [Campinas](acervos/campinas-escravidao.md) · [Portugal](acervos/portugal.md) · [Itália](acervos/italia.md) · [Argentina](acervos/argentina.md)

A seção da Itália traz um teste de dez segundos que diz se um comune tem nomes indexados no Antenati ou se é folhear ano a ano, e a armadilha de jurisdição que manda metade das pesquisas ao arquivo errado.

**[`gerador/`](gerador/)** — ferramenta em Node, sem dependências, que lê fichas de ancestrais em JSON e gera um site de árvore e um CSV. A árvore é colorida **por nível de evidência**, de modo que se vê onde ela é frágil. [Como usar](gerador/README.md).

**[`skill/`](skill/)** — empacotamento para quem usa um agente de IA com suporte a *skills*. É uma conveniência, não o centro: o conteúdo de `metodo/` e `acervos/` é markdown comum e se lê sem ferramenta nenhuma.

## Comece por aqui

Se você está começando uma pesquisa, leia [níveis de evidência](metodo/niveis-de-evidencia.md) primeiro. É a parte que mais evita retrabalho: quase todo erro caro em genealogia vem de tratar como estabelecido algo que era alegação.

Se você esbarrou num arquivo que não dá para visitar, vá direto para [bibliografia como instrumento](metodo/bibliografia-como-instrumento.md).

Se o seu ancestral foi escravizado, leia [a introdução de `brasil-escravidao.md`](acervos/brasil-escravidao.md) antes de buscar — há um ponto de método ali que inverte a genealogia convencional e sem o qual a busca não produz resultado.

## Sobre as coordenadas de arquivo

Cada entrada em `acervos/` traz a data em que foi verificada. Número de filme muda, acervo é reorganizado, endereço de e-mail morre. **Uma coordenada errada faz alguém perder uma viagem**, então: confira antes de viajar, e, se encontrar divergência, abra uma issue ou um pull request. Pendências conhecidas estão marcadas como tal — são convite a contribuir.

## Contribuições

São bem-vindas, sobretudo coordenadas de arquivo de outras regiões. Ver [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

Código em [GPL-3.0](LICENSE). Documentação em [CC BY-SA 4.0](LICENSE-DOCS.md), que é compatível em via única com a GPLv3.

## Créditos

A ideia de organizar a pesquisa em tickets por ancestral, com numeração Ahnentafel e dependência entre eles, veio de um [*skill* de genealogia publicado por Steve Ruiz](https://gist.github.com/steveruizok/9741dbc3726334adbc037f7316aa1914). Nenhum código daquele trabalho foi usado aqui: o gerador foi escrito do zero, e o método diverge em pontos importantes — este repositório permite pesquisa colateral e descendente, que lá é vedada por desenho, e trata de acervos que lá não aparecem.

Autor: Rafael de Almeida Evangelista.
