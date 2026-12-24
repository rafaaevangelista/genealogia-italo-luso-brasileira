#!/usr/bin/env node
// build-tree.mjs — gera site de árvore + CSV a partir de tickets JSON.
//
// Copyright (C) 2026 Rafael de Almeida Evangelista
//
// This program is free software: you can redistribute it and/or modify it
// under the terms of the GNU General Public License as published by the Free
// Software Foundation, either version 3 of the License, or (at your option)
// any later version. This program is distributed in the hope that it will be
// useful, but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General
// Public License for more details. You should have received a copy of the GNU
// General Public License along with this program. If not, see
// <https://www.gnu.org/licenses/>.
//
// Sem dependências. Uso:
//   node build-tree.mjs --tickets ./tickets --media ./media --out ./site
//
// Um ticket por ancestral, em tickets/A-<n>.json, numeração Ahnentafel
// (pai de n = 2n, mãe de n = 2n+1). Ver SKILL.md para o esquema de campos.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, basename, extname } from "node:path";

const TIERS = ["A", "B", "C", "D", "E"];
const TIER_LABEL = {
  A: "A — registro primário, imagem lida",
  B: "B — primário por índice/HTR, imagem não aberta",
  C: "C — secundário ou tardio",
  D: "D — árvore de terceiro sem fonte",
  E: "E — hipótese ou tradição familiar",
};

function parseArgs(argv) {
  const out = { tickets: "./tickets", media: "./media", out: "./site", title: "Árvore" };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      if (k in out) out[k] = argv[++i];
      else if (k === "help") { console.log("--tickets --media --out --title"); process.exit(0); }
      else { console.error(`flag desconhecida: ${a}`); process.exit(1); }
    }
  }
  return out;
}

function loadTickets(dir) {
  if (!existsSync(dir)) { console.error(`diretório de tickets não encontrado: ${dir}`); process.exit(1); }
  const people = new Map();
  const problems = [];
  for (const f of readdirSync(dir)) {
    if (extname(f) !== ".json") continue;
    let t;
    try { t = JSON.parse(readFileSync(join(dir, f), "utf8")); }
    catch (e) { problems.push(`${f}: JSON inválido — ${e.message}`); continue; }
    const n = Number(t.ahnentafel);
    if (!Number.isInteger(n) || n < 1) { problems.push(`${f}: campo ahnentafel ausente ou inválido`); continue; }
    if (people.has(n)) { problems.push(`A-${n}: dois tickets para o mesmo número (${f})`); continue; }
    t._file = f;
    people.set(n, t);
  }
  return { people, problems };
}

// Indexa imagens por prefixo do nome do arquivo: "A-5_*" ou pelo campo media do ticket.
function addMedia(people, mediaDir) {
  if (!existsSync(mediaDir)) return;
  const files = readdirSync(mediaDir).filter((f) => {
    try { return statSync(join(mediaDir, f)).isFile(); } catch { return false; }
  });
  for (const [n, p] of people) {
    const byPrefix = files.filter((f) => basename(f).startsWith(`A-${n}_`));
    const declared = Array.isArray(p.media) ? p.media : [];
    p._media = [...new Set([...declared, ...byPrefix])];
  }
}

const gen = (n) => Math.floor(Math.log2(n)) + 1;

function validate(people) {
  const issues = [];
  for (const [n, p] of people) {
    for (const [side, num] of [["pai", 2 * n], ["mãe", 2 * n + 1]]) {
      const declared = side === "pai" ? p.father : p.mother;
      if (declared != null && Number(declared) !== num)
        issues.push(`A-${n}: campo ${side} aponta A-${declared}, mas a numeração exige A-${num}`);
    }
    if (n > 1 && !people.has(Math.floor(n / 2)))
      issues.push(`A-${n}: o filho A-${Math.floor(n / 2)} não existe (ramo órfão)`);
    if (p.evidence && !TIERS.includes(p.evidence))
      issues.push(`A-${n}: nível de evidência "${p.evidence}" fora da escala A-E`);
    if (!p.evidence)
      issues.push(`A-${n}: sem nível de evidência declarado`);
    const sex = n === 1 ? null : n % 2 === 0 ? "M" : "F";
    if (sex && p.sex && p.sex !== sex)
      issues.push(`A-${n}: sexo "${p.sex}" conflita com a posição (${sex}) na numeração`);
    for (const alias of p.same_person_as || []) {
      if (!people.has(Number(alias)))
        issues.push(`A-${n}: same_person_as aponta A-${alias}, que não existe`);
    }
  }
  return issues;
}

function stats(people) {
  const byTier = Object.fromEntries(TIERS.map((t) => [t, 0]));
  const byStatus = {};
  const byGen = {};
  let collapsed = 0;
  for (const [n, p] of people) {
    if (p.evidence && byTier[p.evidence] !== undefined) byTier[p.evidence]++;
    const s = p.status || "sem status";
    byStatus[s] = (byStatus[s] || 0) + 1;
    const g = gen(n);
    byGen[g] = (byGen[g] || 0) + 1;
    if ((p.same_person_as || []).length) collapsed++;
  }
  return { total: people.size, byTier, byStatus, byGen, collapsed };
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function evt(e) {
  if (!e || typeof e !== "object") return null;
  const bits = [e.date, e.place].filter(Boolean).join(" — ");
  return bits ? { text: bits, tier: e.evidence || null, source: e.source || null } : null;
}

function toCSV(people) {
  const head = ["ahnentafel", "geracao", "nome", "sexo", "nascimento", "casamento", "obito", "status", "evidencia", "falta", "fontes", "mesma_pessoa_que"];
  const rows = [head];
  for (const n of [...people.keys()].sort((a, b) => a - b)) {
    const p = people.get(n);
    rows.push([
      n, gen(n), p.name || "", p.sex || "",
      evt(p.birth)?.text || "", evt(p.marriage)?.text || "", evt(p.death)?.text || "",
      p.status || "", p.evidence || "", p.missing || "",
      (p.sources || []).map((s) => s.cite).filter(Boolean).join(" | "),
      (p.same_person_as || []).map((x) => `A-${x}`).join(" "),
    ]);
  }
  return rows.map((r) => r.map((c) => {
    const v = String(c ?? "");
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  }).join(",")).join("\n");
}

function html(people, st, issues, problems, opts) {
  const data = {};
  for (const [n, p] of people) {
    data[n] = {
      n, gen: gen(n), name: p.name || `A-${n} (desconhecido)`, sex: p.sex || (n === 1 ? "" : n % 2 === 0 ? "M" : "F"),
      aka: p.aka || [], status: p.status || "", evidence: p.evidence || "",
      birth: evt(p.birth), marriage: evt(p.marriage), death: evt(p.death),
      sources: p.sources || [], missing: p.missing || "", notes: p.notes || "",
      media: p._media || [], same: p.same_person_as || [],
      hasFather: people.has(2 * n), hasMother: people.has(2 * n + 1),
    };
  }
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(opts.title)}</title>
<style>
:root{--bg:#faf9f7;--fg:#1a1a1a;--mut:#6b6b6b;--line:#ddd9d3;--card:#fff;
--A:#2e7d4f;--B:#4a9d8f;--C:#c99a2e;--D:#d9792e;--E:#c0453b;--X:#9a9a9a}
@media(prefers-color-scheme:dark){:root{--bg:#1a1917;--fg:#eceae6;--mut:#9a958d;--line:#36332e;--card:#232120}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
header{padding:20px 24px 12px;border-bottom:1px solid var(--line)}
h1{margin:0 0 4px;font-size:21px;font-weight:650}
.sub{color:var(--mut);font-size:13px}
.wrap{display:flex;gap:0;align-items:flex-start}
#tree{flex:1 1 auto;padding:16px 8px 60px 20px;min-width:0}
#side{flex:0 0 380px;position:sticky;top:0;max-height:100vh;overflow:auto;border-left:1px solid var(--line);padding:18px 20px 60px}
@media(max-width:900px){.wrap{flex-direction:column}#side{position:static;flex:1 1 auto;border-left:0;border-top:1px solid var(--line);max-height:none;width:100%}}
ul.br{list-style:none;margin:0;padding-left:17px;border-left:1px solid var(--line)}
ul.br.root{padding-left:0;border-left:0}
li.node{margin:1px 0}
.row{display:flex;align-items:center;gap:7px;padding:3px 6px;border-radius:5px;cursor:pointer}
.row:hover{background:var(--card)}
.row.sel{background:var(--card);box-shadow:inset 2px 0 0 var(--fg)}
.tw{width:13px;color:var(--mut);font-size:10px;flex:0 0 13px;text-align:center;user-select:none}
.dot{width:8px;height:8px;border-radius:50%;flex:0 0 8px}
.nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.num{color:var(--mut);font-size:11px;font-variant-numeric:tabular-nums;flex:0 0 auto}
.yr{color:var(--mut);font-size:12px;flex:0 0 auto}
.rel{font-size:10px;color:var(--mut);border:1px solid var(--line);border-radius:3px;padding:0 3px;flex:0 0 auto}
.ghost .nm{color:var(--mut);font-style:italic}
h2{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin:0 0 8px;font-weight:600}
.pname{font-size:18px;font-weight:650;margin:0 0 2px}
.pmeta{color:var(--mut);font-size:12px;margin-bottom:14px}
.f{margin:0 0 11px}
.f .k{font-size:11px;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}
.f .v{margin-top:1px}
.tier{display:inline-block;font-size:10px;font-weight:700;width:15px;height:15px;line-height:15px;text-align:center;border-radius:3px;color:#fff;vertical-align:1px}
.src{border-left:2px solid var(--line);padding:5px 0 5px 9px;margin:7px 0;font-size:13px}
.src .cite{font-weight:550}
.src .tr{color:var(--mut);font-size:12px;margin-top:3px;white-space:pre-wrap}
a{color:inherit}
.miss{background:color-mix(in srgb,var(--C) 14%,transparent);border-left:2px solid var(--C);padding:7px 9px;font-size:13px;border-radius:0 4px 4px 0}
.thumbs{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.thumbs img{width:62px;height:62px;object-fit:cover;border-radius:4px;border:1px solid var(--line);cursor:zoom-in}
#lb{display:none;position:fixed;inset:0;background:#000d;align-items:center;justify-content:center;z-index:9;padding:24px}
#lb.on{display:flex}#lb img{max-width:100%;max-height:100%;object-fit:contain}
.bar{display:flex;flex-wrap:wrap;gap:12px;padding:10px 24px;border-bottom:1px solid var(--line);font-size:12px;color:var(--mut);align-items:center}
.bar b{color:var(--fg);font-weight:600}
.leg{display:inline-flex;align-items:center;gap:4px}
button{font:inherit;font-size:12px;background:var(--card);color:var(--fg);border:1px solid var(--line);border-radius:5px;padding:3px 9px;cursor:pointer}
.warn{margin:0 24px 14px;padding:9px 12px;border-radius:5px;background:color-mix(in srgb,var(--E) 11%,transparent);border-left:3px solid var(--E);font-size:13px}
.warn ul{margin:5px 0 0;padding-left:18px}.warn li{margin:1px 0}
</style></head><body>
<header><h1>${esc(opts.title)}</h1>
<div class="sub">${st.total} ancestrais · ${Object.keys(st.byGen).length} gerações${st.collapsed ? ` · ${st.collapsed} com colapso de pedigree` : ""}</div></header>
<div class="bar">
  <button onclick="expandAll(1)">expandir tudo</button>
  <button onclick="expandAll(0)">recolher</button>
  <span>nível de evidência:</span>
  ${TIERS.map((t) => `<span class="leg"><span class="dot" style="background:var(--${t})"></span>${t} <b>${st.byTier[t]}</b></span>`).join("")}
  <span class="leg"><span class="dot" style="background:var(--X)"></span>sem <b>${st.total - TIERS.reduce((a, t) => a + st.byTier[t], 0)}</b></span>
</div>
${issues.length || problems.length ? `<div class="warn"><b>${issues.length + problems.length} problema(s) de consistência</b><ul>${[...problems, ...issues].slice(0, 40).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>${issues.length + problems.length > 40 ? "<div>…</div>" : ""}</div>` : ""}
<div class="wrap"><div id="tree"></div><div id="side"><h2>ficha</h2><div id="det"><div class="sub">Clique em alguém na árvore.</div></div></div></div>
<div id="lb" onclick="this.classList.remove('on')"><img id="lbi" alt=""></div>
<script>
const D=${JSON.stringify(data)};
const MEDIA=${JSON.stringify(opts.mediaRel)};
const TL=${JSON.stringify(TIER_LABEL)};
const open=new Set([1]);let sel=null;
const tc=p=>p&&p.evidence?'var(--'+p.evidence+')':'var(--X)';
const yr=p=>{const g=e=>e&&e.text?(e.text.match(/\\d{4}/)||[""])[0]:"";const a=g(p.birth),b=g(p.death);return a||b?"("+a+(b?"–"+b:"")+")":""};
function buildBranch(n,root){const p=D[n];const li=document.createElement("li");li.className="node";
 const kids=[2*n,2*n+1].filter(k=>D[k]);
 const row=document.createElement("div");row.className="row"+(sel===n?" sel":"")+(p?"":" ghost");
 row.onclick=e=>{e.stopPropagation();if(kids.length)toggleNode(n);select(n)};
 const tw=document.createElement("span");tw.className="tw";tw.textContent=kids.length?(open.has(n)?"▾":"▸"):"";row.appendChild(tw);
 const d=document.createElement("span");d.className="dot";d.style.background=tc(p);row.appendChild(d);
 const nm=document.createElement("span");nm.className="nm";nm.textContent=p?p.name:"A-"+n+" (sem ticket)";row.appendChild(nm);
 const y=yr(p||{});if(y){const s=document.createElement("span");s.className="yr";s.textContent=y;row.appendChild(s)}
 const num=document.createElement("span");num.className="num";num.textContent="A-"+n;row.appendChild(num);
 if(p&&p.same&&p.same.length){const r=document.createElement("span");r.className="rel";r.textContent="=A-"+p.same.join(",A-");row.appendChild(r)}
 li.appendChild(row);
 if(kids.length&&open.has(n)){const ul=document.createElement("ul");ul.className="br";for(const k of kids)ul.appendChild(buildBranch(k));li.appendChild(ul)}
 return li}
function render(){const ul=document.createElement("ul");ul.className="br root";ul.appendChild(buildBranch(1,1));
 const t=document.getElementById("tree");t.innerHTML="";t.appendChild(ul)}
function toggleNode(n){open.has(n)?open.delete(n):open.add(n);render()}
function expandAll(on){open.clear();if(on)for(const k of Object.keys(D))open.add(Number(k));else open.add(1);render()}
function revealAndSelect(n){let c=n;while(c>=1){open.add(c);c=Math.floor(c/2)}select(n);
 const el=[...document.querySelectorAll(".num")].find(e=>e.textContent==="A-"+n);if(el)el.scrollIntoView({block:"center"})}
function relLink(n,label){return '<a href="#" onclick="revealAndSelect('+n+');return false">'+label+'</a>'}
function fld(k,v){return v?'<div class="f"><div class="k">'+k+'</div><div class="v">'+v+'</div></div>':""}
function badge(t){return t?'<span class="tier" style="background:var(--'+t+')" title="'+(TL[t]||"")+'">'+t+'</span> ':""}
function ev(e){return e?badge(e.tier)+e.text:""}
function select(n){sel=n;const p=D[n];const o=document.getElementById("det");
 if(!p){o.innerHTML='<div class="pname">A-'+n+'</div><div class="pmeta">sem ticket — ancestral não pesquisado</div>';render();return}
 let h='<div class="pname">'+p.name+'</div><div class="pmeta">A-'+n+' · geração '+p.gen+(p.sex?' · '+(p.sex==="M"?"homem":"mulher"):"")+(p.status?' · '+p.status:"")+'</div>';
 h+=fld("nível de evidência",p.evidence?badge(p.evidence)+(TL[p.evidence]||""):"<i>não declarado</i>");
 if(p.aka.length)h+=fld("também grafado",p.aka.join(" · "));
 h+=fld("nascimento",ev(p.birth));h+=fld("casamento",ev(p.marriage));h+=fld("óbito",ev(p.death));
 const par=[];if(p.hasFather)par.push(relLink(2*n,D[2*n].name));if(p.hasMother)par.push(relLink(2*n+1,D[2*n+1].name));
 h+=fld("pais",par.join("<br>"));
 if(n>1)h+=fld("filho(a) de quem desce",relLink(Math.floor(n/2),D[Math.floor(n/2)]?D[Math.floor(n/2)].name:"A-"+Math.floor(n/2)));
 if(p.same.length)h+=fld("mesma pessoa que",p.same.map(x=>relLink(x,"A-"+x)).join(" · "));
 if(p.sources.length){h+='<h2 style="margin-top:18px">fontes</h2>';
  for(const s of p.sources){h+='<div class="src">'+badge(s.tier)+'<span class="cite">'+(s.url?'<a href="'+s.url+'" target="_blank" rel="noopener">'+(s.cite||s.url)+'</a>':(s.cite||""))+'</span>'+(s.transcript?'<div class="tr">'+s.transcript+'</div>':"")+'</div>'}}
 if(p.missing)h+='<h2 style="margin-top:18px">falta para subir de nível</h2><div class="miss">'+p.missing+'</div>';
 if(p.notes)h+='<h2 style="margin-top:18px">notas</h2><div style="font-size:13px;white-space:pre-wrap">'+p.notes+'</div>';
 if(p.media.length){h+='<h2 style="margin-top:18px">imagens</h2><div class="thumbs">'+p.media.map(m=>'<img src="'+MEDIA+'/'+m+'" onclick="openLightbox(this.src)" alt="">').join("")+'</div>'}
 o.innerHTML=h;render()}
function openLightbox(src){document.getElementById("lbi").src=src;document.getElementById("lb").classList.add("on")}
render();select(1);
</script></body></html>`;
}

const o = parseArgs(process.argv);
const { people, problems } = loadTickets(o.tickets);
addMedia(people, o.media);
if (!people.has(1)) { console.error("falta o ticket A-1 (o probando)."); process.exit(1); }
const issues = validate(people);
const st = stats(people);
mkdirSync(o.out, { recursive: true });
writeFileSync(join(o.out, "index.html"), html(people, st, issues, problems, { ...o, mediaRel: "../" + basename(o.media) }), "utf8");
writeFileSync(join(o.out, "ancestrais.csv"), toCSV(people), "utf8");

console.log(`${people.size} ancestrais, ${Object.keys(st.byGen).length} gerações`);
console.log("por nível: " + TIERS.map((t) => `${t}=${st.byTier[t]}`).join("  ") + `  sem=${st.total - TIERS.reduce((a, t) => a + st.byTier[t], 0)}`);
for (const [s, c] of Object.entries(st.byStatus)) console.log(`  ${s}: ${c}`);
if (problems.length) { console.log(`\n${problems.length} arquivo(s) com problema:`); problems.forEach((p) => console.log("  ! " + p)); }
if (issues.length) { console.log(`\n${issues.length} inconsistência(s):`); issues.slice(0, 30).forEach((i) => console.log("  - " + i)); }
console.log(`\n→ ${join(o.out, "index.html")}\n→ ${join(o.out, "ancestrais.csv")}`);
