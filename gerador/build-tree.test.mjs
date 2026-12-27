// node --test   (fichas fictícias, criadas em pasta temporária)
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("./build-tree.mjs", import.meta.url));

function run(tickets, { args = [], media = [], raw = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "arvore-"));
  mkdirSync(join(dir, "tickets")); mkdirSync(join(dir, "media"));
  for (const t of tickets) writeFileSync(join(dir, "tickets", `A-${t.ahnentafel}.json`), JSON.stringify({ evidence: "A", ...t }));
  for (const [f, c] of Object.entries(raw)) writeFileSync(join(dir, "tickets", f), c);
  for (const m of media) writeFileSync(join(dir, "media", m), "x");
  const r = spawnSync(process.execPath, [SCRIPT, "--ano", "2026", ...args], { cwd: dir, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const out = join(dir, args.includes("--incluir-vivos") ? "site-privado" : "site");
  const read = (f) => (existsSync(join(out, f)) ? readFileSync(join(out, f), "utf8") : "");
  const html = read("index.html");
  return { log: r.stdout, html, csv: read("ancestrais.csv"), buscas: read("buscas.csv"), data: JSON.parse(html.match(/^const D=(.*);$/m)[1]) };
}
const hidden = (r) => Object.values(r.data).filter((p) => p.living).map((p) => p.n);

test("sem data nenhuma, o limite sobe geração a geração", () => {
  const r = run([{ ahnentafel: 1, name: "Um Vivo", birth: { date: "1975" } }, { ahnentafel: 2, name: "Dois" }, { ahnentafel: 4, name: "Quatro" },
    { ahnentafel: 8, name: "Oito" }, { ahnentafel: 16, name: "Dezesseis" }, { ahnentafel: 32, name: "Trinta" }, { ahnentafel: 64, name: "Sessenta" }]);
  assert.deepEqual(hidden(r), [1, 2, 4, 8, 16]); // 1975-12*5 = 1915, mais de 110 anos antes de 2026
});

test("limite de 110 anos, óbito hipotético e correção manual", () => {
  const f = (x) => hidden(run([{ ahnentafel: 1, name: "Um", death: { date: "2000" } }, { ahnentafel: 2, name: "Dois", ...x }])).includes(2);
  assert.equal(f({ birth: { date: "1916" } }), false);
  assert.equal(f({ birth: { date: "1917" } }), true);
  assert.equal(f({ birth: { date: "c. 1914" } }), true);
  assert.equal(f({ birth: { date: "depois de 1850" } }), true);
  assert.equal(f({ birth: { date: "1940" }, death: { date: "1990" } }), false);
  assert.equal(f({ birth: { date: "1940" }, death: { date: "1990", evidence: "E" } }), true);
  assert.equal(f({ birth: { date: "1940" }, death: { date: "desconhecida" } }), true);
  assert.equal(f({ birth: { date: "1940" }, death: { date: "viva em 2020" } }), true);
  assert.equal(f({ birth: { date: "1940" }, living: false }), false);
  assert.equal(f({ birth: { date: "1800" }, living: true }), true);
});

test("nada de pessoa viva chega aos arquivos públicos", () => {
  const t = [
    { ahnentafel: 1, name: "José Conceição Vivo", aka: ["Zeca Apelido"], birth: { date: "1971-03-04", place: "SEGREDO1" }, notes: "SEGREDO2", media: ["SEGREDO3.jpg"], sources: [{ cite: "SEGREDO4" }], searches: [{ where: "SEGREDO5", result: "nada" }] },
    { ahnentafel: 2, name: "Pai Morto", birth: { date: "1990" }, death: { date: "2001" }, notes: "Informação de JOSE  CONCEICAO VIVO e de Zeca Apelido.", media: ["SEGREDO3.jpg"], sources: [{ cite: "Relato de José Conceição Vivo", transcript: "🙂 José Conceição Vivo disse" }] },
  ];
  const r = run(t, { media: ["A-1_SEGREDO6.jpg", "A-2_ok.jpg"], raw: { "A-9.json": '{"name":"SEGREDO7' } });
  for (const f of [r.html, r.csv, r.buscas]) assert.doesNotMatch(f, /SEGREDO|vivo\b(?!")|Zeca|1971|concei[cç][aã]o/iu);
  assert.deepEqual(r.data[2].media, ["A-2_ok.jpg"]);
  assert.match(r.data[2].notes, /Informação de \[pessoa viva\] e de \[pessoa viva\]\./);
  assert.match(r.log, /menos de 12 anos/); // o aviso fica no terminal
  const full = run(t, { args: ["--incluir-vivos"] });
  assert.match(full.html, /Uso privado/); assert.match(full.html, /SEGREDO2/);
});

test("homônimo de falecido não é apagado, e o terminal avisa", () => {
  const r = run([{ ahnentafel: 1, name: "Ana Exemplo", birth: { date: "1980" } }, { ahnentafel: 3, name: "Ana Exemplo", death: { date: "2000" }, notes: "Ana Exemplo" }]);
  assert.equal(r.data[3].name, "Ana Exemplo"); assert.match(r.log, /homônimo/);
});

test("mesma pessoa em duas posições recebe um só tratamento", () => {
  const r = run([{ ahnentafel: 1, name: "Um", death: { date: "2010" } }, { ahnentafel: 2, name: "X Y", same_person_as: [3], death: { date: "2001" } }, { ahnentafel: 3, name: "X Y" }]);
  assert.deepEqual(hidden(r), []);
});

test("datas impossíveis são acusadas", () => {
  const old = (a, b) => run([{ ahnentafel: 1, name: "F", ...a }, { ahnentafel: 3, name: "M", ...b }]).log;
  assert.match(old({ birth: { date: "1850" } }, { death: { date: "1848" } }), /nasceu depois da morte dela/);
  assert.match(old({ birth: { date: "1850" } }, { birth: { date: "1840" } }), /menos de 12 anos/);
  assert.match(old({ birth: { date: "1850" } }, { birth: { date: "1780" } }), /mais de 55 anos/);
  assert.match(old({}, { birth: { date: "1850" }, death: { date: "1840" } }), /nascimento posterior ao óbito/);
  assert.match(old({}, { marriage: { date: "1850" }, death: { date: "1840" } }), /casamento posterior/);
  assert.match(old({}, { birth: { date: "19/11/78" } }), /não conferida/);
});

test("datas aproximadas ou plausíveis não geram aviso", () => {
  for (const [c, m] of [["1850", "c. 1836"], ["1850", "antes de 1840"], ["1850-60", "1830"], ["1751", "1730/31"], ["século XIX", "1820"], ["1878-11-19", "1850-12-01"]])
    assert.doesNotMatch(run([{ ahnentafel: 1, name: "F", birth: { date: c } }, { ahnentafel: 3, name: "M", birth: { date: m } }]).log, /inconsistência/, `${c} / ${m}`);
  assert.doesNotMatch(run([{ ahnentafel: 1, name: "F", birth: { date: "1851" } }, { ahnentafel: 2, name: "P", death: { date: "1850" } }]).log, /inconsistência/);
});

test("buscas sem resultado", () => {
  const r = run([{ ahnentafel: 1, name: "Um", death: { date: "1900" }, searches: [
    { where: "Paróquia", method: "texto_integral", result: "nada" }, { where: "Arquivo", method: "catalogo", result: "nada" }, { where: "Cartório", result: "nada" }] }]);
  assert.equal(r.buscas.split("\n").length, 4);
  assert.match(r.log, /busca 2: "nada" no catálogo/); assert.match(r.log, /busca 3: "nada" sem o método/);
  assert.doesNotMatch(r.log, /busca 1:/);
});
