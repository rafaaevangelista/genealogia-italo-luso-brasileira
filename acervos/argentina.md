# Acervos — Argentina

*Verificado em 27/12/2026. A busca do CEMLA foi testada com três consultas. A do Archivo General de la Nación ficou parada em "Cargando resultados", e o que se diz dela aqui vem da própria página.*

## Quando procurar aqui

Quando o imigrante viveu no Brasil e a chegada não aparece nas listas de Santos nem na Hospedaria (ver [Brasil](brasil.md)). Desembarcar em Buenos Aires e seguir depois para o Brasil é uma hipótese a testar, não uma explicação para a falta do registro brasileiro.

As duas bases abaixo tratam do mesmo tipo de fonte, os livros de entrada de passageiros por mar no porto de Buenos Aires. Não valem como duas confirmações independentes: se ambas mostram a mesma chegada, a fonte é uma só.

## CEMLA — Centro de Estudios Migratorios Latinoamericanos

Busca em `search.cemla.com`; apresentação em `cemla.com`.

**Como buscar.** O sobrenome é obrigatório. Nome e período são opcionais. Há um CAPTCHA a cada formulário, portanto a busca é manual.

**O nome não aceita pedaço.** "Pas" não trouxe nada, e "Pasquale" trouxe oito registros com o mesmo sobrenome. Para pegar todas as grafias de uma vez, deixar o nome em branco, buscar só pelo sobrenome e ler a lista.

**O que a base registra.** Sobrenome, nome, nacionalidade, estado civil, idade na chegada, profissão, data de chegada, navio e porto de embarque. O lugar de nascimento só começa a aparecer em 1925, e nem sempre. **Não há nome dos pais nem data de nascimento.**

**Período.** O CEMLA informa de 1882 a 1960, com falhas:

- 1870 a 1881: livros perdidos.
- 1882 a 1932: muitos livros danificados ou destruídos em parte.
- 1933 a 1937: na maior parte, só italianos e espanhóis.
- Depois de 1937, outras instituições descrevem uma cobertura menor que a informada pelo CEMLA: 1938-1945, 1947-1948, parte de 1949 e 1950. **Pendência:** confirmar com o CEMLA.

**Cem resultados é o teto, e o corte é no fim do período.** No teste, uma busca de 1890 a 1915 parou em dezembro de 1907, com os registros mais antigos. Se vierem exatamente cem, anotar a data do último e recomeçar dali. O período de fato coberto é o que vai para `searches[]`, não o que foi pedido.

**Há registros repetidos.** A mesma pessoa pode aparecer duas vezes, com pequenas diferenças de preenchimento. Contar pessoas, não linhas.

**A base inclui quem embarcou no Brasil.** Há famílias italianas com Santos e Rio de Janeiro como porto de embarque. Serve, portanto, também para quem viveu no Brasil e seguiu para a Argentina.

**Reutilização.** A página de termos de uso não tem regra nenhuma, só texto de preenchimento. Na falta de licença, não copiar a base nem automatizar consultas sem autorização. Contato: `cemla@cemla.com`.

## Archivo General de la Nación — consulta de antecedentes migratorios

[Buscador](https://www.argentina.gob.ar/interior/archivo-general-de-la-nacion/consulta-de-antecedentes-migratorios) público e sem CAPTCHA. Cobre o porto de Buenos Aires de 1882 a 1937.

**Como buscar.** Por período, sobrenome, nome ou navio. Nenhum campo é obrigatório, o que permite listar um navio inteiro e procurar parentes e vizinhos que viajaram juntos.

**A vantagem é a imagem.** Quando o livro está digitalizado, o PDF completo pode ser baixado. É o caminho para sair do índice e ler o registro.

**Entradas anteriores e por terra.** O CEMLA indica o Archivo General para os livros anteriores a 1870 e o arquivo intermediário dele para entradas por terra vindas do Uruguai, do Brasil ou do Chile.

**Tela parada não é zero.** Se ficar em "Cargando resultados", a busca não foi feita. Repetir em outro momento.

## Grafias

Nome e sobrenome podem ter sido alterados no registro ou na digitação. Testar:

- a forma italiana, a espanhola e as brasileiras, inclusive na ortografia antiga: *Pasquale*, *Pascual*, *Pascoal* e *Paschoal*; *Giuseppe* e *José*; *Giovanni*, *Juan* e *João*;
- letras dobradas e simples, e a troca de vogal final;
- só o primeiro sobrenome, depois os dois; o mesmo para nomes compostos;
- crianças pelo sobrenome da mãe.

## Que nível de evidência

**B** para a chegada encontrada na base; **A** só depois de ler a página do livro.

**Isso vale para a chegada, não para a identidade.** Sem o nome dos pais e quase sempre sem o lugar de nascimento, um homônimo de idade parecida é indistinguível. Que o passageiro seja o seu ancestral continua sendo hipótese, nível **E**, até que outro elemento o ligue a ele: profissão, companheiros de viagem ou documento posterior que mencione a passagem pela Argentina.

**Busca vazia** não prova que a pessoa não passou por Buenos Aires, por causa dos livros perdidos. Registrar em `searches[]`, com as grafias e o período testados, como `"method": "indice"` (ver [gerador](../gerador/README.md)).
