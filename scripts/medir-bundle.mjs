import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { gzipSync } from "node:zlib";

const VERSOES = [
  { id: "baseline", nome: "Baseline (React puro)" },
  { id: "mui", nome: "Material UI" },
  { id: "tailwind", nome: "Tailwind CSS" },
  { id: "chakra", nome: "Chakra UI" },
];

const kb = (bytes) => (bytes / 1024).toFixed(1);

function medirBundle(id) {
  const pasta = join("dist", id, "assets");
  if (!existsSync(pasta)) {
    throw new Error(`Pasta ${pasta} não encontrada. Rode "npm run build" antes de medir.`);
  }
  let bruto = 0;
  let gzip = 0;
  for (const arquivo of readdirSync(pasta)) {
    if (![".js", ".css"].includes(extname(arquivo))) continue;
    const conteudo = readFileSync(join(pasta, arquivo));
    bruto += conteudo.length;
    gzip += gzipSync(conteudo, { level: 9 }).length;
  }
  return { bruto, gzip };
}

function contarLinhas(id) {
  const pasta = join("src", id);
  let linhas = 0;
  for (const arquivo of readdirSync(pasta)) {
    const texto = readFileSync(join(pasta, arquivo), "utf8");
    linhas += texto.split("\n").filter((l) => l.trim() !== "").length;
  }
  return linhas;
}

const linhasApp = (id) =>
  existsSync(join("src", id, "App.jsx"))
    ? readFileSync(join("src", id, "App.jsx"), "utf8").split("\n").filter((l) => l.trim() !== "").length
    : 0;

const resultados = VERSOES.map((v) => ({
  ...v,
  ...medirBundle(v.id),
  linhas: contarLinhas(v.id),
  linhasApp: linhasApp(v.id),
}));
const base = resultados.find((r) => r.id === "baseline");

console.log("\nBundle de produção (JS + CSS) e linhas da camada visual\n");
console.table(
  resultados.map((r) => ({
    Versão: r.nome,
    "Total (kB)": kb(r.bruto),
    "Total gzip (kB)": kb(r.gzip),
    "Custo da lib, gzip (kB)": r.id === "baseline" ? "—" : kb(r.gzip - base.gzip),
    "Linhas (App.jsx)": r.id === "baseline" ? "—" : r.linhasApp,
    "Linhas (total da pasta)": r.id === "baseline" ? "—" : r.linhas,
  }))
);

const linhasMd = resultados
  .map((r) =>
    r.id === "baseline"
      ? `| ${r.nome} | ${kb(r.bruto)} | ${kb(r.gzip)} | referência | — | — |`
      : `| ${r.nome} | ${kb(r.bruto)} | ${kb(r.gzip)} | ${kb(r.gzip - base.gzip)} | ${r.linhasApp} | ${r.linhas} |`
  )
  .join("\n");

const md = `# Resultado da medição

Gerado por \`npm run lab\` em ${new Date().toLocaleString("pt-BR")}.

| Versão | Total (kB) | Total gzip (kB) | Custo da lib, gzip (kB) | Linhas App.jsx | Linhas da pasta (App + tema + CSS + main) |
|---|---|---|---|---|---|
${linhasMd}

O "custo da lib" é o tamanho gzip da versão menos o baseline (React + lógica compartilhada).
Linhas contadas sem linhas em branco. Os números variam conforme as versões instaladas.
`;

writeFileSync(join("docs", "resultados-medicao.md"), md);
console.log("Resultado salvo em docs/resultados-medicao.md\n");
