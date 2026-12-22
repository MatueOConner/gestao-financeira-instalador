// Prepara uma versão para publicar: node publicar.mjs <instalador.exe> <versão> "<novidades>"
// O GitHub não aceita arquivo maior que 100 MB no repositório: o instalador vai em partes e o workflow junta, confere e publica.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const [arq, versao, novidades = ""] = process.argv.slice(2), MB = 1024 * 1024;
if (!arq || !/^\d+\.\d+\.\d+$/.test(versao ?? "")) { console.error('Uso: node publicar.mjs <instalador.exe> <versão> "<novidades>"'); process.exit(1); }
const d = readFileSync(arq); rmSync("partes", { recursive: true, force: true }); mkdirSync("partes");
for (let i = 0, n = 0; i < d.length; i += 45 * MB, n++) writeFileSync(`partes/${String(n).padStart(2, "0")}`, d.subarray(i, i + 45 * MB));
writeFileSync("versao.json", JSON.stringify({ versao, arquivo: "Instalar-Gestao-Financeira.exe", tamanho: d.length, sha512: createHash("sha512").update(d).digest("hex"), novidades }, null, 2) + "\n");
console.log(`Pronto: ${versao}, ${d.length} bytes.`);
