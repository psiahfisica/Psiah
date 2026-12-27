(() => {
  'use strict';
  const page = document.getElementById('page');
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/([123])[⁰°](?=\s*ano\b)/g,'$1º');
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const formatCount = (n,one,many) => `${n} ${n === 1 ? one : many}`;
  const url = (...ids) => '#/' + ids.map(encodeURIComponent).join('/');
  const typeFiles = (ano,mat,top,tipo) => ARQUIVOS[`${ano}/${mat}/${top}/${tipo}`] || [];
  const topicCount = (ano, mat, top) => typeFiles(ano.id, mat.id, top[0],'conteudo').length + typeFiles(ano.id, mat.id, top[0],'exercicios').length;
  const matterCount = (ano, mat) => mat.conteudos.reduce((n,t)=>n+topicCount(ano,mat,t),0);
  const yearCount = ano => ano.materias.reduce((n,m)=>n+matterCount(ano,m),0);
  const yearClass = ano => `year-${ano.id[0]}`;
  const searchForm = (value='',standalone=false) => `<form class="search-form ${standalone?'search-standalone':''}" role="search"><span class="magnifier" aria-hidden="true"></span><input type="search" name="busca" aria-label="Pesquisar materiais" placeholder="Pesquisar matérias e conteúdos" value="${esc(value)}" required><button type="submit">Buscar</button></form>`;
  const crumb = items => `<nav class="breadcrumbs" aria-label="Caminho"><a href="#/">Início</a>${items.map((i,idx)=>`<span class="crumb-sep" aria-hidden="true">/</span>${idx===items.length-1?`<span aria-current="page">${esc(i[0])}</span>`:`<a href="${i[1]}">${esc(i[0])}</a>`}`).join('')}</nav>`;
  const section = (title,desc='') => `<div class="section-heading"><div><h2>${esc(title)}</h2>${desc?`<p>${esc(desc)}</p>`:''}</div></div>`;
  const head = (ano,title,desc,yearBadge=false) => `<div class="page-head ${yearClass(ano)}">${yearBadge?`<span class="year-number" aria-hidden="true">${esc(ano.numero)}</span>`:''}<div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></div>`;
  const home = () => `<section class="hero psiah-hero" aria-labelledby="hero-title">
      <div class="hero-ornaments" aria-hidden="true"><span class="ornament ornament-atom atom-a"><i></i></span><span class="ornament ornament-star star-a"></span><span class="ornament ornament-star star-b"></span><span class="ornament ornament-atom atom-b"><i></i></span><span class="ornament ornament-atom atom-c"><i></i></span><span class="ornament ornament-star star-c"></span></div>
      <div class="hero-copy">
        <h1 id="hero-title">Desvende o universo da Física <span class="hero-signature">com a <img class="hero-wordmark" src="assets/psiah-logo-transparente.png" alt="Psiah" width="1672" height="941"></span></h1>
        <p>Estude a teoria, aplique os conceitos e aprofunde seus conhecimentos. Acesse nossos planos de aula, materiais didáticos, listas de exercícios, testes e avaliações.</p>
        ${searchForm()}
      </div>
      <div class="mascot-wrap"><img class="mascot" src="assets/psiah-mascote-transparente.png" alt="Mascote da Psiah, com um livro de Física e um átomo na mão" width="1031" height="1526" fetchpriority="high"></div>
    </section>
    ${section('Escolha seu ano','Materiais organizados por matéria e conteúdo.')}
    <div class="year-grid">${CATALOGO.map(ano=>`<a class="year-card ${yearClass(ano)}" href="${url(ano.id)}"><div class="year-card-top"><h3>${esc(ano.titulo)} do Ensino Médio</h3><span class="circle-arrow" aria-hidden="true">→</span></div><p>${esc(ano.descricao)}</p><div class="card-foot"><span>${formatCount(ano.materias.length,'matéria','matérias')} · ${formatCount(yearCount(ano),'PDF','PDFs')}</span></div></a>`).join('')}</div>`;
  const year = ano => `${crumb([[ano.titulo,url(ano.id)]])}${head(ano,`${ano.titulo} do Ensino Médio`,ano.descricao,true)}${section('Matérias','Selecione uma matéria para acessar os conteúdos.')}<div class="subject-grid">${ano.materias.map(mat=>`<a href="${url(ano.id,mat.id)}" class="subject-card ${yearClass(ano)}"><h3>${esc(mat.titulo)}</h3><p>${esc(mat.descricao)}</p><div class="card-foot"><span>${formatCount(mat.conteudos.length,'conteúdo','conteúdos')} · ${formatCount(matterCount(ano,mat),'PDF','PDFs')}</span><span class="circle-arrow" aria-hidden="true">→</span></div></a>`).join('')}</div>`;
  const topicLink = (ano,mat,top,desc) => `<a class="topic ${yearClass(ano)}" href="${url(ano.id,mat.id,top[0])}"><span class="topic-icon" aria-hidden="true"></span><div class="topic-text"><h3>${esc(top[1])}</h3><p>${esc(desc || formatCount(topicCount(ano,mat,top),'PDF disponível','PDFs disponíveis'))}</p></div><span class="topic-arrow" aria-hidden="true">→</span></a>`;
  const matter = (ano,mat) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)]])}${head(ano,mat.titulo,mat.descricao)}${section('Conteúdos','Escolha o assunto que deseja estudar.')}<div class="list">${mat.conteudos.map(t=>topicLink(ano,mat,t)).join('')}</div><a class="back-link" href="${url(ano.id)}">← Voltar para o ${esc(ano.titulo)}</a>`;
  function panel(title,desc,files){
    return `<section class="download-panel"><h2>${esc(title)}</h2><p class="panel-desc">${esc(desc)}</p>${files.length?files.map(file=>`<div class="pdf-item"><span class="pdf-badge">PDF</span><div class="pdf-details"><strong>${esc(file.titulo)}</strong><div class="pdf-actions"><a href="${esc(file.url)}" target="_blank" rel="noopener">Abrir PDF ↗</a><a href="${esc(file.url)}" download>Baixar ↓</a></div></div></div>`).join(''):'<p class="empty">Nenhum PDF disponível neste momento.</p>'}</section>`;
  }
  const topic = (ano,mat,top) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)],[top[1],url(ano.id,mat.id,top[0])]])}${head(ano,top[1],`${ano.titulo} · ${mat.titulo}`)}<div class="downloads">${panel('Conteúdo teórico','Apostilas, resumos e materiais de estudo.',typeFiles(ano.id,mat.id,top[0],'conteudo'))}${panel('Listas de exercícios','Atividades para praticar e revisar.',typeFiles(ano.id,mat.id,top[0],'exercicios'))}</div><a class="back-link" href="${url(ano.id,mat.id)}">← Voltar para ${esc(mat.titulo)}</a>`;
  function search(q){
    const words=normalize(q).trim().split(/\s+/).filter(Boolean);
    const matches=[];
    for(const ano of CATALOGO)for(const mat of ano.materias)for(const top of mat.conteudos){
      const fileTitles=['conteudo','exercicios'].flatMap(type=>typeFiles(ano.id,mat.id,top[0],type).map(f=>f.titulo));
      const haystack=normalize([ano.titulo,mat.titulo,top[1],...fileTitles].join(' '));
      if(words.length&&words.every(w=>haystack.includes(w)))matches.push(topicLink(ano,mat,top,`${ano.titulo} · ${mat.titulo} · ${formatCount(topicCount(ano,mat,top),'PDF','PDFs')}`));
    }
    return `${crumb([['Pesquisa','#/busca']])}<div class="page-head"><div><h1>Pesquisar conteúdos</h1><p>Encontre materiais por ano, matéria, assunto ou nome do PDF.</p></div></div>${searchForm(q,true)}${q?`<p class="results-label">${formatCount(matches.length,'resultado encontrado','resultados encontrados')} para “${esc(q)}”</p><div class="list">${matches.join('')||'<p class="empty">Nenhum conteúdo corresponde à pesquisa. Tente outras palavras.</p>'}</div>`:''}`;
  }
  const notFound = () => `<section class="not-found"><h1>Página não encontrada</h1><p>Confira o endereço ou escolha um ano na página inicial.</p><a class="back-link" href="#/">← Voltar ao início</a></section>`;
  function render(){
    const hash=location.hash.replace(/^#\/?/,'');
    let [rawPath, rawQuery='']=hash.split('?');
    let parts;
    try{parts=rawPath.split('/').filter(Boolean).map(decodeURIComponent);}catch{parts=['!'];}
    const [anoId,matId,topicId]=parts;
    const ano=CATALOGO.find(a=>a.id===anoId);
    const mat=ano?.materias.find(m=>m.id===matId);
    const top=mat?.conteudos.find(t=>t[0]===topicId);
    let content,title,nav=ano?.id||'inicio';
    if(!anoId){ content=home();title='Ensino Médio';}
    else if(anoId==='busca'){content=search(new URLSearchParams(rawQuery).get('q')||'');title='Pesquisar';nav='';}
    else if(ano&&!matId){content=year(ano);title=ano.titulo;}
    else if(mat&&!topicId){content=matter(ano,mat);title=mat.titulo;}
    else if(top&&parts.length===3){content=topic(ano,mat,top);title=top[1];}
    else{content=notFound();title='Página não encontrada';nav='';}
    page.innerHTML=content;
    document.title=`${title} | Psiah Física`;
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    page.querySelectorAll('form[role="search"]').forEach(f=>f.addEventListener('submit',event=>{event.preventDefault();const value=new FormData(f).get('busca').trim();if(value)location.hash=`#/busca?q=${encodeURIComponent(value)}`;}));
    window.scrollTo(0,0);
  }
  document.getElementById('search-toggle').addEventListener('click',()=>{if(page.querySelector('input[type="search"]'))page.querySelector('input[type="search"]').focus();else{location.hash='#/busca';setTimeout(()=>page.querySelector('input[type="search"]')?.focus(),0);}});
  document.getElementById('skip-link')?.addEventListener('click',event=>{event.preventDefault();document.getElementById('principal').focus();});
  window.addEventListener('hashchange',render);render();
})();

