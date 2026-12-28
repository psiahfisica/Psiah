// Cria as cinco pastas de materiais PDF e Word para cada conteúdo previsto no catalogo.js.
// Uso: node scripts/preparar_pastas.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const catalogo = vm.runInNewContext(fs.readFileSync(path.join(root,'catalogo.js'),'utf8') + '\nCATALOGO;');
let total=0;
for(const ano of catalogo) for(const mat of ano.materias) for(const top of mat.conteudos) for(const tipo of ['conteudo','exercicios','planos-de-aula','testes','avaliacoes']){
  const dir = path.join(root,'materiais',ano.id,mat.id,top[0],tipo);
  fs.mkdirSync(dir, {recursive:true});
  const placeholder=path.join(dir,'.gitkeep');
  if(!fs.existsSync(placeholder)) fs.writeFileSync(placeholder,'');
  total++;
}
console.log(`${total} pastas preparadas.`);
