(() => {
  'use strict';
  const page = document.getElementById('page');
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/([123])[⁰°](?=\s*ano\b)/g,'$1º');
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const formatCount = (n,one,many) => `${n} ${n === 1 ? one : many}`;
  const url = (...ids) => '#/' + ids.map(encodeURIComponent).join('/');
  const typeFiles = (ano,mat,top,tipo) => ARQUIVOS[`${ano}/${mat}/${top}/${tipo}`] || [];
  const MATERIAL_TYPES = [
    {id:'conteudo',title:'Conteúdo teórico',desc:'Apostilas, resumos e materiais de estudo.'},
    {id:'exercicios',title:'Listas de exercícios',desc:'Questões para praticar e consolidar os conceitos.'},
    {id:'planos-de-aula',title:'Planos de aula',desc:'Roteiros, objetivos e propostas de atividades.'},
    {id:'testes',title:'Testes',desc:'Testes de aprendizagem e revisão.'},
    {id:'avaliacoes',title:'Avaliações',desc:'Instrumentos de avaliação e verificação da aprendizagem.'}
  ];
  const topicCount = (ano,mat,top) => MATERIAL_TYPES.reduce((n,type)=>n+typeFiles(ano.id,mat.id,top[0],type.id).length,0);
  const matterCount = (ano, mat) => mat.conteudos.reduce((n,t)=>n+topicCount(ano,mat,t),0);
  const yearCount = ano => ano.materias.reduce((n,m)=>n+matterCount(ano,m),0);
  const yearClass = ano => `year-${ano.id[0]}`;
  // Ilustrações autorais: esquemas físicos específicos para cada ano e matéria.
  const physicsDrawings = {
    mechanics: '<path d="M10 67h80M17 67V12h66v55M9 12h82" opacity=".65"/><path d="M27 13v35m13-35v35m13-35v35m13-35 18 20"/><circle cx="27" cy="55" r="6.5" fill="var(--sphere-fill)"/><circle cx="40" cy="55" r="6.5" fill="var(--sphere-fill)"/><circle cx="53" cy="55" r="6.5" fill="var(--sphere-fill)"/><circle cx="88" cy="38" r="6.5" fill="var(--sphere-fill)"/><path d="M76 45q-3 8-13 11" stroke-dasharray="3 4"/><path d="m66 51-4 5 6 1"/>',
    heatLight: '<path d="M40 13 13 64h58L40 13Z" fill="var(--glass-fill)"/><path d="M3 39h23l25 4 14 8M51 43l39-11M51 43l39 0M51 43l39 11M51 43l37 22" /><path d="M3 35v8m86-15v8m0 3v8m0 3v8" opacity=".4"/><path d="M72 14q5-8 10 0t10 0" opacity=".85"/>',
    electricity: '<path d="M24 35V13h52v13M76 54v13H24V44M15 35h18m-14 9h10"/><circle cx="76" cy="40" r="14" fill="url(#physics-electricity-glass)"/><path d="m67 31 18 18m0-18L67 49M76 22v-6m17 11 5-4m-5 30 5 4M11 40H5m4-5-4 5 4 5"/><path d="m44 9 6 4-6 4" opacity=".8"/>',
    'introducao-a-fisica':'<path d="M10 62H89V50H10Z" fill="var(--glass-fill)"/><path d="M20 50v8m10-8v5m10-5v8m10-8v5m10-5v8m10-8v5m10-5v8M16 42V11h32M16 42h32M16 42 70 17m-11 0h11v10" /><circle cx="16" cy="42" r="2.8" fill="var(--sphere-fill)"/>',
    cinematica:'<path d="M11 65V12m0 53h80m-84-45 4-8 4 8m68 41 8 4-8 4" opacity=".8"/><path d="M20 57Q50-5 82 57" stroke-dasharray="4 4"/><circle cx="47" cy="27" r="6.5" fill="var(--sphere-fill)"/><path d="m47 27 19-4m-6-3 6 3-4 5M20 57l13-22m-8 5 8-5 0 9"/>',
    dinamica:'<path d="M8 63h84M18 63l60-34v34" fill="var(--glass-fill)"/><g transform="rotate(-29 49 46)"><rect x="37" y="31" width="24" height="17" rx="2" fill="var(--sphere-fill)"/><path d="M49 31V13m-4 6 4-6 4 6m8 20h21m-6-4 6 4-6 4"/></g><path d="M49 46v23m-4-6 4 6 4-6" />',
    'trabalho-e-energia':'<path d="M20 11h61M51 11l-20 38m20-38 22 36" opacity=".75"/><path d="M31 49Q51 68 73 47" stroke-dasharray="4 4"/><circle cx="31" cy="49" r="8" fill="var(--sphere-fill)"/><circle cx="73" cy="47" r="8" fill="var(--sphere-fill)"/><path d="m54 62 9-5-2 9M12 68h77" opacity=".8"/>',
    gravitacao:'<ellipse cx="50" cy="40" rx="42" ry="20" transform="rotate(-23 50 40)"/><ellipse cx="50" cy="40" rx="34" ry="33" transform="rotate(24 50 40)" stroke-dasharray="5 4" opacity=".65"/><circle cx="50" cy="40" r="13" fill="var(--sphere-fill)"/><circle cx="12" cy="40" r="5.5" fill="var(--sphere-fill)"/><circle cx="77" cy="24" r="4" fill="var(--sphere-fill)"/><path d="M50 15v5m-5-2.5h10" opacity=".6"/>',
    hidrostatica:'<path d="M19 15v49h62V15M19 34q10-5 20 0t20 0 22 0"/><path d="M19 34q10-5 20 0t20 0 22 0v30H19Z" fill="var(--glass-fill)" stroke="none"/><rect x="39" y="37" width="22" height="18" rx="2" fill="var(--sphere-fill)"/><path d="M50 37V14m-5 7 5-7 5 7M50 55v14m-4-5 4 5 4-5M25 44h6m-6 9h9m31-9h6m-9 9h9"/>',
    termologia:'<path d="M35 45V15a8 8 0 0 1 16 0v30a13 13 0 1 1-16 0Z" fill="var(--glass-fill)"/><circle cx="43" cy="56" r="7.5" fill="var(--sphere-fill)"/><path d="M43 55V24" stroke-width="4"/><path d="M52 17h8m-8 10h5m-5 10h8M67 18q-7 5 0 10t0 10m11-23q-7 5 0 10t0 10m8 7q-7 5 0 10"/>',
    termodinamica:'<path d="M25 14v52h50V14M25 42h50v24H25Z" fill="var(--glass-fill)"/><rect x="27" y="31" width="46" height="11" rx="1" fill="var(--sphere-fill)"/><path d="M50 8v23m-5-17 5-6 5 6M13 57h10m-5-4 5 4-5 4M87 53H77m5-4-5 4 5 4"/><g fill="var(--sphere-fill)" stroke-width=".8"><circle cx="36" cy="49" r="2.8"/><circle cx="48" cy="59" r="2.8"/><circle cx="63" cy="50" r="2.8"/><circle cx="68" cy="60" r="2.8"/></g>',
    optica:'<path d="M50 8C29 26 29 54 50 72 71 54 71 26 50 8Z" fill="var(--glass-fill)"/><path d="M5 40h90" stroke-dasharray="3 4" opacity=".6"/><path d="M7 22h31L82 40 94 47M7 58h31L82 40 94 33M7 40h75"/><circle cx="82" cy="40" r="3.5" fill="var(--sphere-fill)"/>',
    ondulatoria:'<path d="M7 40h86" stroke-dasharray="3 4" opacity=".75"/><path d="M7 40C14 13 27 13 34 40S54 67 61 40 81 13 88 40" stroke-width="2.7"/><path d="M21 13v8m54-8v8m-54-4h54m-50-4-4 4 4 4m46-8 4 4-4 4"/><path d="M8 40v15m-3-5 3 5 3-5" opacity=".65"/>',
    eletrostatica:'<g fill="var(--glass-fill)"><circle cx="20" cy="40" r="13"/><circle cx="80" cy="40" r="13"/></g><path d="M14 40h12m-6-6v12m54-6h12"/><path d="M33 40h34m-6-4 6 4-6 4M28 29Q50 4 72 29m-9-3 9 3-1-8M28 51q22 25 44 0m-9 3 9-3-1 8"/>',
    eletrodinamica:'<path d="M14 15h28m16 0h28v50H73m-34 0H14V15M42 7v16m5-11v6m5-11v16m6-11v6"/><path d="M39 65l4-7 7 14 7-14 7 14 5-7h4"/><path d="M86 28v18m-4-6 4 6 4-6M22 19l6-4-6-4"/><circle cx="14" cy="40" r="3.2" fill="var(--sphere-fill)"/>',
    eletromagnetismo:'<path d="M25 12h15v29a10 10 0 0 0 20 0V12h15v29a25 25 0 0 1-50 0Z" fill="var(--glass-fill)"/><path d="M25 23h15m20 0h15M40 12Q50 3 60 12M36 6Q50-5 64 6M20 17Q6 38 12 54m68-37q14 21 8 37" stroke-dasharray="3 3"/><path d="M43 18h14m-5-4 5 4-5 4" opacity=".85"/>',
    'fisica-moderna':'<ellipse cx="50" cy="40" rx="38" ry="14"/><ellipse cx="50" cy="40" rx="38" ry="14" transform="rotate(60 50 40)"/><ellipse cx="50" cy="40" rx="38" ry="14" transform="rotate(120 50 40)"/><circle cx="50" cy="40" r="7.5" fill="var(--sphere-fill)"/><circle cx="88" cy="40" r="4.3" fill="var(--sphere-fill)"/><circle cx="32" cy="9" r="4.3" fill="var(--sphere-fill)"/><circle cx="31" cy="73" r="4.3" fill="var(--sphere-fill)"/>'
  };
  const yearDrawing = {'1-ano':'mechanics','2-ano':'heatLight','3-ano':'electricity'};
  const illustrationColors = {
    mechanics:['#f2dbc8','#c2826d','#94cbe4'],heatLight:['#f6d093','#e69b8e','#8ecbdc'],electricity:['#ffe1b1','#e2ae65','#8fcbdc'],
    'introducao-a-fisica':['#f6dfd4','#cf9c7f','#8dc9e5'],cinematica:['#d4f3f1','#82b9d0','#c0e2db'],dinamica:['#ffe6c7','#d39a74','#eeb789'],
    'trabalho-e-energia':['#f9dfb8','#d9ac6f','#91cbb1'],gravitacao:['#cceaf3','#83a8cb','#eed0a1'],hidrostatica:['#ccecf4','#7dabd1','#96d8dc'],
    termologia:['#f8d2ba','#dc8c80','#f2c17b'],termodinamica:['#f4d7b8','#d0a16f','#e6a797'],optica:['#e1edf7','#8bbbde','#f1c77e'],ondulatoria:['#cdeee3','#78c6bc','#e5bcaa'],
    eletrostatica:['#ffcbc0','#d99384','#86c7df'],eletrodinamica:['#ffe8be','#d7a469','#a9d2c5'],eletromagnetismo:['#f5c5b9','#a2c9e4','#cc8790'],'fisica-moderna':['#c8e9f2','#86c6cd','#efc08d']
  };
  const physicsIcon = key => {
    if (!Object.hasOwn(physicsDrawings,key)) key='fisica-moderna';
    const id='physics-'+key;
    const [light,mid,accent]=illustrationColors[key]||['#fbd9cc','#c58a7b','#efbba9'];
    const drawing=physicsDrawings[key].replaceAll('var(--sphere-fill)', 'url(#'+id+'-ball)').replaceAll('var(--glass-fill)', 'url(#'+id+'-glass)');
    return `<svg class="physics-card-art" viewBox="0 0 100 80" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}-stroke" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${light}"/><stop offset=".42" stop-color="${mid}"/><stop offset=".67" stop-color="${accent}"/><stop offset="1" stop-color="${mid}"/></linearGradient><radialGradient id="${id}-ball" cx=".3" cy=".24" r=".8"><stop stop-color="${light}"/><stop offset=".44" stop-color="${accent}"/><stop offset="1" stop-color="${mid}"/></radialGradient><linearGradient id="${id}-glass" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${light}" stop-opacity=".26"/><stop offset="1" stop-color="${mid}" stop-opacity=".08"/></linearGradient></defs><g stroke="url(#${id}-stroke)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`;
  };
  const searchForm = (value='',standalone=false) => `<form class="search-form ${standalone?'search-standalone':''}" role="search"><span class="magnifier" aria-hidden="true"></span><input type="search" name="busca" aria-label="Pesquisar materiais" placeholder="Buscar matéria ou conteúdo" value="${esc(value)}" required><button type="submit">Buscar</button></form>`;
  const crumb = items => `<nav class="breadcrumbs" aria-label="Caminho"><a href="#/">Início</a>${items.map((i,idx)=>`<span class="crumb-sep" aria-hidden="true">/</span>${idx===items.length-1?`<span aria-current="page">${esc(i[0])}</span>`:`<a href="${i[1]}">${esc(i[0])}</a>`}`).join('')}</nav>`;
  const section = (title,desc='') => `<div class="section-heading"><div><h2>${esc(title)}</h2>${desc?`<p>${esc(desc)}</p>`:''}</div></div>`;
  const head = (ano,title,desc,yearBadge=false,topicKey='') => `<div class="page-head ${yearClass(ano)}">${yearBadge?`<span class="year-number" aria-hidden="true">${esc(ano.numero)}</span>`:topicKey?TopicArt.svg(topicKey,'topic-head-art'):''}<div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></div>`;
  const home = () => `<section class="hero psiah-hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">Desvende o universo da Física <span class="hero-signature">com a <img class="hero-wordmark" src="assets/psiah-logo-oficial.webp" alt="Psiah" width="1050" height="591"></span></h1>
        <p>Estude a teoria, aplique os conceitos e aprofunde seus conhecimentos. Acesse nossos planos de aula, materiais didáticos, listas de exercícios, testes e avaliações.</p>
        ${searchForm()}
      </div>
      <div class="mascot-wrap"><div class="mascot-art"><img class="mascot" src="assets/psiah-mascote-original.webp" alt="Mascote da Psiah, com um livro de Física e um átomo na mão" width="1224" height="1285" fetchpriority="high"></div></div>
    </section>
    ${section('Escolha seu ano','Materiais organizados por matéria e conteúdo.')}
    <div class="year-grid">${CATALOGO.map(ano=>`<a class="year-card ${yearClass(ano)}" href="${url(ano.id)}"><div class="physics-card-main">${physicsIcon(yearDrawing[ano.id])}<div class="physics-card-copy"><h3>${esc(ano.titulo)} do Ensino Médio</h3><p>${esc(ano.descricao)}</p></div></div><div class="card-foot"><span>${formatCount(ano.materias.length,'matéria','matérias')} · ${formatCount(yearCount(ano),'PDF','PDFs')}</span><span class="card-access">Ver matérias</span></div></a>`).join('')}</div>`;
  const year = ano => `${crumb([[ano.titulo,url(ano.id)]])}${head(ano,`${ano.titulo} do Ensino Médio`,ano.descricao,true)}${section('Matérias','Selecione uma matéria para acessar os conteúdos.')}<div class="subject-grid">${ano.materias.map(mat=>`<a href="${url(ano.id,mat.id)}" class="subject-card ${yearClass(ano)}"><div class="physics-card-main">${physicsIcon(mat.id)}<div class="physics-card-copy"><h3>${esc(mat.titulo)}</h3><p>${esc(mat.descricao)}</p></div></div><div class="card-foot"><span>${formatCount(mat.conteudos.length,'conteúdo','conteúdos')} · ${formatCount(matterCount(ano,mat),'PDF','PDFs')}</span><span class="card-access">Ver conteúdos</span></div></a>`).join('')}</div>`;
  const topicLink = (ano,mat,top,desc) => `<a class="topic ${yearClass(ano)}" href="${url(ano.id,mat.id,top[0])}">${TopicArt.svg(top[0],'topic-list-art')}<div class="topic-text"><h3>${esc(top[1])}</h3><p>${esc(desc || formatCount(topicCount(ano,mat,top),'PDF disponível','PDFs disponíveis'))}</p></div><span class="card-access topic-access">Acessar</span></a>`;
  const matter = (ano,mat) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)]])}${head(ano,mat.titulo,mat.descricao)}${section('Conteúdos','Escolha o assunto que deseja estudar.')}<div class="list">${mat.conteudos.map(t=>topicLink(ano,mat,t)).join('')}</div><a class="back-link" href="${url(ano.id)}">Voltar para o ${esc(ano.titulo)}</a>`;
  function panel(type,files){
    return `<section class="download-panel"><div class="material-heading">${TopicArt.svg('material-'+type.id,'material-icon')}<div><h2>${esc(type.title)}</h2><p class="panel-desc">${esc(type.desc)}</p></div></div>${files.length?files.map(file=>`<div class="pdf-item"><span class="pdf-badge">PDF</span><div class="pdf-details"><strong>${esc(file.titulo)}</strong><div class="pdf-actions"><a href="${esc(file.url)}" target="_blank" rel="noopener">Abrir PDF</a><a href="${esc(file.url)}" download>Baixar PDF</a></div></div></div>`).join(''):'<p class="empty">Nenhum PDF disponível neste momento.</p>'}</section>`;
  }
  const topic = (ano,mat,top) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)],[top[1],url(ano.id,mat.id,top[0])]])}${head(ano,top[1],`${ano.titulo} · ${mat.titulo}`,false,top[0])}<div class="downloads materials-grid">${MATERIAL_TYPES.map(type=>panel(type,typeFiles(ano.id,mat.id,top[0],type.id))).join('')}</div><a class="back-link" href="${url(ano.id,mat.id)}">Voltar para ${esc(mat.titulo)}</a>`;
  function search(q){
    const words=normalize(q).trim().split(/\s+/).filter(Boolean);
    const matches=[];
    for(const ano of CATALOGO)for(const mat of ano.materias)for(const top of mat.conteudos){
      const fileTitles=MATERIAL_TYPES.flatMap(type=>typeFiles(ano.id,mat.id,top[0],type.id).map(f=>f.titulo));
      const haystack=normalize([ano.titulo,mat.titulo,top[1],...fileTitles].join(' '));
      if(words.length&&words.every(w=>haystack.includes(w)))matches.push(topicLink(ano,mat,top,`${ano.titulo} · ${mat.titulo} · ${formatCount(topicCount(ano,mat,top),'PDF','PDFs')}`));
    }
    return `${crumb([['Pesquisa','#/busca']])}<div class="page-head"><div><h1>Pesquisar conteúdos</h1><p>Encontre materiais por ano, matéria, assunto ou nome do PDF.</p></div></div>${searchForm(q,true)}${q?`<p class="results-label">${formatCount(matches.length,'resultado encontrado','resultados encontrados')} para “${esc(q)}”</p><div class="list">${matches.join('')||'<p class="empty">Nenhum conteúdo corresponde à pesquisa. Tente outras palavras.</p>'}</div>`:''}`;
  }
  const notFound = () => `<section class="not-found"><h1>Página não encontrada</h1><p>Confira o endereço ou escolha um ano na página inicial.</p><a class="back-link" href="#/">Voltar ao início</a></section>`;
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


