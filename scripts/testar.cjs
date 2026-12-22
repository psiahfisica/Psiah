// Teste de rotas, catálogo e renderização sem dependências externas.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const catalogSource=fs.readFileSync(path.join(root,'catalogo.js'),'utf8');
const catalog=vm.runInNewContext(catalogSource+'\nCATALOGO;');
const app=fs.readFileSync(path.join(root,'assets','app.js'),'utf8');
const pdfIndex='const ARQUIVOS = {"1-ano/cinematica/movimento-uniforme/conteudo":[{"titulo":"Apostila de teste","url":"materiais/apostila%20teste.pdf"}]};';
function render(hash){
  const page={innerHTML:'',querySelectorAll:()=>[]};
  const document={title:'',getElementById:id=>id==='page'?page:{addEventListener(){}},querySelectorAll:()=>[]};
  const context={document,location:{hash},window:{scrollTo(){},addEventListener(){}},URLSearchParams,encodeURIComponent,decodeURIComponent};
  vm.runInNewContext(catalogSource+'\n'+pdfIndex+'\n'+app,context);
  return page.innerHTML;
}
assert.match(render('#/'),/Escolha seu ano/);
assert.match(render('#/'),/1º Ano/);
assert.match(render('#/'),/2º Ano/);
assert.match(render('#/'),/3º Ano/);
let total=0;
for(const ano of catalog){
  const numero=ano.id.split('-')[0];
  assert.equal(ano.titulo, numero+'º Ano');
  assert.equal(ano.numero, numero+'º');
  assert.ok(render(`#/${ano.id}`).includes(ano.titulo+' do Ensino Médio'));
  const busca=render('#/busca?q='+encodeURIComponent(ano.titulo));
  assert.ok(busca.includes(ano.materias[0].conteudos[0][1]));
  for(const outro of catalog) if(outro.id!==ano.id) assert.ok(!busca.includes(outro.titulo));
  for(const mat of ano.materias){
    assert.ok(render(`#/${ano.id}/${mat.id}`).includes(mat.titulo));
    for(const top of mat.conteudos){
      const html=render(`#/${ano.id}/${mat.id}/${top[0]}`);
      assert.ok(html.includes(top[1]));
      assert.ok(html.includes('Conteúdo teórico')&&html.includes('Listas de exercícios'));
      for(const tipo of ['conteudo','exercicios']) assert.ok(fs.existsSync(path.join(root,'materiais',ano.id,mat.id,top[0],tipo)));
      total++;
    }
  }
}
assert.match(render('#/1-ano/cinematica/movimento-uniforme'),/Apostila de teste/);
assert.match(render('#/1-ano/cinematica/movimento-uniforme'),/Baixar/);
assert.match(render('#/busca?q='+encodeURIComponent('1⁰ Ano')),/Movimento uniforme/);
assert.match(render('#/busca?q=cinematica'),/Movimento uniforme/);
assert.match(render('#/busca?q=%22%3Cscript%3E'),/&quot;&lt;script&gt;/);
assert.match(render('#/busca?q=apostila%20de%20teste'),/Movimento uniforme/);
assert.match(render('#/nao-existe'),/Página não encontrada/);
console.log(`OK: ${catalog.length} anos e ${total} conteúdos, rotas, busca, links PDF e pastas conferidos.`);
