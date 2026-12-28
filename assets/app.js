(() => {
  'use strict';
  const page = document.getElementById('page');
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/\b([123])\s*[º°⁰ªaAo.]?\s*(?:ano|serie)\b/g,'$1º ano')
    .replace(/[-_–—./(),;:]+/g,' ').replace(/\s+/g,' ').trim();
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const formatCount = (n,one,many) => `${n} ${n === 1 ? one : many}`;
  const url = (...ids) => '#/' + ids.map(encodeURIComponent).join('/');
  const fileIndex = typeof ARQUIVOS !== 'undefined' && ARQUIVOS && typeof ARQUIVOS === 'object' ? ARQUIVOS : null;
  const typeFiles = (ano,mat,top,tipo) => {
    const files=fileIndex?.[`${ano}/${mat}/${top}/${tipo}`];
    return Array.isArray(files)?files.filter(file=>file&&typeof file.url==='string'&&typeof file.titulo==='string'&&['PDF','DOCX','DOC'].includes(fileFormat(file))):[];
  };
  const countFilesLabel = (n,one='arquivo',many='arquivos') => fileIndex ? formatCount(n,one,many) : 'Arquivos indisponíveis';
  const MATERIAL_TYPES = [
    {id:'conteudo',title:'Conteúdos teóricos',desc:'Apostilas, resumos e materiais de estudo.'},
    {id:'planos-de-aula',title:'Planos de aula',desc:'Roteiros, objetivos e propostas de atividades.'},
    {id:'exercicios',title:'Listas de exercícios',desc:'Questões para praticar e consolidar os conceitos.'},
    {id:'testes',title:'Testes',desc:'Testes de aprendizagem e revisão.'},
    {id:'avaliacoes',title:'Avaliações',desc:'Instrumentos de avaliação e verificação da aprendizagem.'}
  ];
  const topicCount = (ano,mat,top) => MATERIAL_TYPES.reduce((n,type)=>n+typeFiles(ano.id,mat.id,top[0],type.id).length,0);
  const matterCount = (ano, mat) => mat.conteudos.reduce((n,t)=>n+topicCount(ano,mat,t),0);
  const yearCount = ano => ano.materias.reduce((n,m)=>n+matterCount(ano,m),0);
  const yearClass = ano => `year-${ano.id[0]}`;
  // Ilustrações autorais: esquemas físicos específicos para cada ano e matéria.
  const physicsDrawings = {
    'mechanics':'<path d="M6 12H96M6 71H96" opacity=".75"/><path d="M20 12V47M34 12V47M48 12V47M62 12 86 37"/><circle cx="20" cy="54" r="7" fill="var(--sphere-fill)"/><circle cx="34" cy="54" r="7" fill="var(--sphere-fill)"/><circle cx="48" cy="54" r="7" fill="var(--sphere-fill)"/><circle cx="91" cy="42.4" r="7" fill="var(--sphere-fill)"/><path d="M84 48Q76 54 62 54" stroke-dasharray="3 4"/><path d="m68 50-6 4 6 3"/>',
    'heatLight':'<path d="M38 9 10 65h60Z" fill="var(--glass-fill)"/><path d="M3 39H23.4" stroke="#fff0de" stroke-width="2.8"/><path d="M23.4 39 60.3 48 96 52" stroke="#f29a90" stroke-width="2.3"/><path d="M23.4 39 61.4 50 96 57" stroke="#f4ca80" stroke-width="2.3"/><path d="M23.4 39 62.6 52 96 62" stroke="#8bd3b3" stroke-width="2.3"/><path d="M23.4 39 63.7 54 96 67" stroke="#87cbe6" stroke-width="2.3"/>',
    electricity: '<path d="M24 35V13h52v13M76 54v13H24V44M15 35h18m-14 9h10"/><circle cx="76" cy="40" r="14" fill="url(#physics-electricity-glass)"/><path d="m67 31 18 18m0-18L67 49M76 22v-6m17 11 5-4m-5 30 5 4M11 40H5m4-5-4 5 4 5"/><path d="m44 9 6 4-6 4" opacity=".8"/>',
    'introducao-a-fisica':'<path d="M10 62H89V50H10Z" fill="var(--glass-fill)"/><path d="M20 50v8m10-8v5m10-5v8m10-8v5m10-5v8m10-8v5m10-5v8M16 42V11h32M16 42h32M16 42 70 17m-11 0h11v10" /><circle cx="16" cy="42" r="2.8" fill="var(--sphere-fill)"/>',
    'cinematica':'<path d="M11 65V12m0 53h80m-84-45 4-8 4 8m68 41 8 4-8 4" opacity=".8"/><path d="M20 57Q51-5 82 57" stroke="#8dc9e5" stroke-dasharray="4 4"/><circle cx="51" cy="26" r="6.5" fill="var(--sphere-fill)"/><path d="M51 26H74m-6-4 6 4-6 4M20 57l12-24m-8 6 8-6 0 9" stroke="#f4ca80"/>',
    'dinamica':'<path d="M8 65H92M15 65 80 28V65Z" fill="var(--glass-fill)"/><rect x="30" y="31" width="22" height="18" rx="2" fill="var(--sphere-fill)" transform="rotate(-29 41 40)"/><circle cx="41" cy="40" r="2.6" fill="#fff4eb" stroke="none"/><path d="M41 40 30 20m-1 7 1-7 6 4" stroke="#8dc9e5"/><path d="M41 40V68m-4-6 4 6 4-6" stroke="#f29a90"/><path d="M41 40 66 26m-7 0 7 0-3 6" stroke="#f4ca80"/>',
    'trabalho-e-energia':'<path d="M20 10H80M50 10 26 46M50 10 74 46" opacity=".8"/><path d="M26 46Q50 61 74 46" stroke-dasharray="4 4"/><circle cx="26" cy="46" r="7" fill="var(--sphere-fill)"/><circle cx="74" cy="46" r="7" fill="var(--sphere-fill)"/><path d="M41 56h18m-5-4 5 4-5 4" stroke="#8bd3b3"/><path d="M12 69H88" opacity=".65"/>',
    'gravitacao':'<ellipse cx="50" cy="40" rx="38" ry="27" stroke="#8dc9e5"/><circle cx="23.3" cy="40" r="8" fill="var(--sphere-fill)" stroke="#f4ca80"/><circle cx="85.5" cy="30.3" r="5.2" fill="#87cbe6" stroke="#cceaf3"/><path d="M23.3 40 85.5 30.3" stroke-dasharray="4 4" opacity=".66"/><circle cx="76.7" cy="40" r="1.7" fill="#cceaf3" stroke="none"/>',
    hidrostatica:'<path d="M19 15v49h62V15M19 34q10-5 20 0t20 0 22 0"/><path d="M19 34q10-5 20 0t20 0 22 0v30H19Z" fill="var(--glass-fill)" stroke="none"/><rect x="39" y="37" width="22" height="18" rx="2" fill="var(--sphere-fill)"/><path d="M50 37V14m-5 7 5-7 5 7M50 55v14m-4-5 4 5 4-5M25 44h6m-6 9h9m31-9h6m-9 9h9"/>',
    termologia:'<path d="M35 45V15a8 8 0 0 1 16 0v30a13 13 0 1 1-16 0Z" fill="var(--glass-fill)"/><circle cx="43" cy="56" r="7.5" fill="var(--sphere-fill)"/><path d="M43 55V24" stroke-width="4"/><path d="M52 17h8m-8 10h5m-5 10h8M67 18q-7 5 0 10t0 10m11-23q-7 5 0 10t0 10m8 7q-7 5 0 10"/>',
    termodinamica:'<path d="M25 14v52h50V14M25 42h50v24H25Z" fill="var(--glass-fill)"/><rect x="27" y="31" width="46" height="11" rx="1" fill="var(--sphere-fill)"/><path d="M50 8v23m-5-17 5-6 5 6M13 57h10m-5-4 5 4-5 4M87 53H77m5-4-5 4 5 4"/><g fill="var(--sphere-fill)" stroke-width=".8"><circle cx="36" cy="49" r="2.8"/><circle cx="48" cy="59" r="2.8"/><circle cx="63" cy="50" r="2.8"/><circle cx="68" cy="60" r="2.8"/></g>',
    'optica':'<path d="M50 8Q29 40 50 72 71 40 50 8Z" fill="var(--glass-fill)"/><path d="M5 40H95" stroke-dasharray="3 4" opacity=".6"/><path d="M7 20H50L82 40 94 47.5M7 60H50L82 40 94 32.5M7 40H94" stroke="#f4ca80" stroke-width="2.1"/><circle cx="82" cy="40" r="3.2" fill="#f4ca80"/>',
    'ondulatoria':'<path d="M5 43H95" stroke="#a9bec9" stroke-dasharray="4 4" stroke-width="1.5" opacity=".8"/><path d="M6 43C9 30 12 23 17 23S25 30 28 43 34 63 39 63 47 56 50 43 56 23 61 23 69 30 72 43 78 63 83 63 91 56 94 43" stroke="#8bd3b3" stroke-width="3.4"/><path d="M17 14H61m-39-4-5 4 5 4m34-8 5 4-5 4" stroke="#f4ca80" stroke-width="1.8"/><path d="M17 14V23M61 14V23" stroke="#a9bec9" stroke-dasharray="2 3" stroke-width="1.3"/><text x="39" y="10" fill="#f4ca80" stroke="none" font-size="12" font-family="Georgia,serif" text-anchor="middle">λ</text>',
    eletrostatica:'<g fill="var(--glass-fill)"><circle cx="20" cy="40" r="13"/><circle cx="80" cy="40" r="13"/></g><path d="M14 40h12m-6-6v12m54-6h12"/><path d="M33 40h34m-6-4 6 4-6 4M28 29Q50 4 72 29m-9-3 9 3-1-8M28 51q22 25 44 0m-9 3 9-3-1 8"/>',
    'eletrodinamica':'<path d="M14 65V15H42M49 15H86V65H73M39 65H14" stroke="#a9bec9"/><path d="M42 6V24M49 10V20" stroke="#e7ae9d" stroke-width="2.7"/><path d="M39 65l4-7 7 14 7-14 7 14 5-7h4" stroke="#f4ca80" stroke-width="2.7"/><path d="M86 46V29m-4 6 4-6 4 6" stroke="#8bd3b3"/>',
    'eletromagnetismo':'<rect x="12" y="28" width="38" height="22" rx="2" fill="#f29a90" fill-opacity=".65" stroke="#f29a90"/><rect x="50" y="28" width="38" height="22" rx="2" fill="#87cbe6" fill-opacity=".65" stroke="#87cbe6"/><text x="31" y="43" fill="#171313" stroke="none" font-family="system-ui,sans-serif" font-weight="700" font-size="14" text-anchor="middle">N</text><text x="69" y="43" fill="#171313" stroke="none" font-family="system-ui,sans-serif" font-weight="700" font-size="14" text-anchor="middle">S</text><path d="M14 28C8 7 92 7 86 28M22 28C24 17 76 17 78 28M14 50C8 71 92 71 86 50M22 50C24 61 76 61 78 50" stroke="#8bd3b3" stroke-width="1.9"/><path d="M43 15l6-3-6-3M43 69l6-3-6-3" stroke="#8bd3b3" stroke-width="1.7"/>',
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
  const head = (ano,title,desc,yearBadge=false,topicKey='',subjectKey='') => `<div class="page-head ${yearClass(ano)}">${yearBadge?physicsIcon(yearDrawing[ano.id]):topicKey?TopicArt.svg(topicKey,'topic-head-art'):subjectKey?physicsIcon(subjectKey):''}<div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></div>`;
  const home = () => `<section class="hero psiah-hero" aria-labelledby="hero-title">
      <div class="hero-ornaments" aria-hidden="true"><img class="top-left" src="assets/ornamento-estrelas.svg?v=1" alt="" width="144" height="120"><img class="top-right" src="assets/ornamento-atomo.svg?v=3" alt="" width="144" height="120"><img class="bottom-left" src="assets/ornamento-atomo.svg?v=3" alt="" width="144" height="120"><img class="bottom-right" src="assets/ornamento-estrelas.svg?v=1" alt="" width="144" height="120"></div>
      <div class="hero-copy">
        <h1 id="hero-title">Desvende o universo da Física <span class="hero-signature">com a <img class="hero-wordmark" src="assets/psiah-logo-oficial.webp" alt="Psiah" width="1050" height="591"></span></h1>
        <p>Estude a teoria, aplique os conceitos e aprofunde seus conhecimentos. Acesse nossos planos de aula, materiais didáticos, listas de exercícios, testes e avaliações.</p>
        ${searchForm()}
      </div>
      <div class="mascot-wrap"><div class="mascot-art"><img class="mascot" src="assets/psiah-mascote-original.webp" alt="Mascote da Psiah, com um livro de Física e um átomo na mão" width="1224" height="1285" fetchpriority="high"></div></div>
    </section>
    ${section('Escolha seu ano','Materiais organizados por matéria e conteúdo.')}
    <div class="year-grid">${CATALOGO.map(ano=>`<a class="year-card ${yearClass(ano)}" href="${url(ano.id)}"><div class="physics-card-main">${physicsIcon(yearDrawing[ano.id])}<div class="physics-card-copy"><h3>${esc(ano.titulo)} do Ensino Médio</h3><p>${esc(ano.descricao)}</p></div></div><div class="card-foot"><span>${formatCount(ano.materias.length,'matéria','matérias')} · ${countFilesLabel(yearCount(ano))}</span><span class="card-access">Ver matérias</span></div></a>`).join('')}</div>`;
  const year = ano => `${crumb([[ano.titulo,url(ano.id)]])}${head(ano,`${ano.titulo} do Ensino Médio`,ano.descricao,true)}${section('Matérias','Selecione uma matéria para acessar os conteúdos.')}<div class="subject-grid">${ano.materias.map(mat=>`<a href="${url(ano.id,mat.id)}" class="subject-card ${yearClass(ano)}"><div class="physics-card-main">${physicsIcon(mat.id)}<div class="physics-card-copy"><h3>${esc(mat.titulo)}</h3><p>${esc(mat.descricao)}</p></div></div><div class="card-foot"><span>${formatCount(mat.conteudos.length,'conteúdo','conteúdos')} · ${countFilesLabel(matterCount(ano,mat))}</span><span class="card-access">Ver conteúdos</span></div></a>`).join('')}</div>`;
  const topicLink = (ano,mat,top,desc) => `<a class="topic ${yearClass(ano)}" href="${url(ano.id,mat.id,top[0])}">${TopicArt.svg(top[0],'topic-list-art')}<div class="topic-text"><h3>${esc(top[1])}</h3><p>${esc(desc || countFilesLabel(topicCount(ano,mat,top),'arquivo disponível','arquivos disponíveis'))}</p></div><span class="card-access topic-access">Acessar</span></a>`;
  const matter = (ano,mat) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)]])}${head(ano,mat.titulo,mat.descricao,false,'',mat.id)}${section('Conteúdos','Escolha o assunto que deseja estudar.')}<div class="list">${mat.conteudos.map(t=>topicLink(ano,mat,t)).join('')}</div><a class="back-link" href="${url(ano.id)}">Voltar para o ${esc(ano.titulo)}</a>`;
  const fileFormat = file => String(file.formato || file.url.split(/[?#]/)[0].split('.').pop()).toUpperCase();
  function formatPanel(label,extensions,files,pdf){
    const rows=files.map(file=>`<li class="format-file"><div class="format-file-title"><strong>${esc(file.titulo)}</strong>${pdf?'':`<span class="format-file-ext">.${esc(fileFormat(file).toLowerCase())}</span>`}</div><div class="pdf-actions">${pdf?`<a href="${esc(file.url)}" target="_blank" rel="noopener" aria-label="Abrir PDF: ${esc(file.titulo)}">Abrir PDF</a>`:''}<a href="${esc(file.url)}" download aria-label="Baixar ${label}: ${esc(file.titulo)}${pdf?'':' (.'+esc(fileFormat(file).toLowerCase())+')'}">Baixar ${label}</a></div></li>`).join('');
    return `<section class="format-panel ${pdf?'format-pdf':'format-word'}"><div class="format-heading"><h3>${label}</h3><span class="format-extensions">${extensions}</span></div>${rows?`<ul class="format-files">${rows}</ul>`:`<p class="format-empty">${fileIndex?'Nenhum arquivo disponível.':'Não foi possível carregar os arquivos. Atualize a página.'}</p>`}</section>`;
  }
  function panel(type,files){
    const pdfFiles=files.filter(file=>fileFormat(file)==='PDF');
    const wordFiles=files.filter(file=>['DOCX','DOC'].includes(fileFormat(file)));
    return `<section class="download-panel"><div class="material-heading">${TopicArt.svg('material-'+type.id,'material-icon')}<div><h2>${esc(type.title)}</h2><p class="panel-desc">${esc(type.desc)}</p></div></div><div class="format-grid">${formatPanel('PDF','.pdf',pdfFiles,true)}${formatPanel('Word','.docx / .doc',wordFiles,false)}</div></section>`;
  }
  const topic = (ano,mat,top) => `${crumb([[ano.titulo,url(ano.id)],[mat.titulo,url(ano.id,mat.id)],[top[1],url(ano.id,mat.id,top[0])]])}${head(ano,top[1],`${ano.titulo} · ${mat.titulo}`,false,top[0])}<div class="downloads materials-grid">${MATERIAL_TYPES.map(type=>panel(type,typeFiles(ano.id,mat.id,top[0],type.id))).join('')}</div><a class="back-link" href="${url(ano.id,mat.id)}">Voltar para ${esc(mat.titulo)}</a>`;
  const searchAliases = {
    'movimento-uniforme':'MU MRU movimento retilíneo uniforme',
    'movimento-uniformemente-variado':'MUV MRUV movimento retilíneo uniformemente variado'
  };
  function search(q){
    const words=normalize(q).trim().split(/\s+/).filter(Boolean);
    const matches=[];
    for(const ano of CATALOGO)for(const mat of ano.materias)for(const top of mat.conteudos){
      const fileTitles=MATERIAL_TYPES.flatMap(type=>typeFiles(ano.id,mat.id,top[0],type.id).map(f=>[f.titulo,type.title,fileFormat(f),fileFormat(f)==='PDF'?'PDF':'Word'].join(' ')));
      const haystack=normalize([ano.titulo,mat.titulo,top[1],searchAliases[top[0]]||'',...fileTitles].join(' '));
      const terms=haystack.split(' ');
      if(words.length&&words.every(w=>['mu','muv','mru','mruv','pdf','doc','docx','word'].includes(w)?terms.includes(w):haystack.includes(w)))matches.push(topicLink(ano,mat,top,`${ano.titulo} · ${mat.titulo} · ${countFilesLabel(topicCount(ano,mat,top))}`));
    }
    return `${crumb([['Pesquisa','#/busca']])}<div class="page-head"><div><h1>Pesquisar conteúdos</h1><p>Encontre materiais por ano, matéria, assunto ou nome do arquivo.</p></div></div>${searchForm(q,true)}${q?`<p class="results-label">${formatCount(matches.length,'resultado encontrado','resultados encontrados')} para “${esc(q)}”</p><div class="list">${matches.join('')||'<p class="empty">Nenhum conteúdo corresponde à pesquisa. Tente outras palavras.</p>'}</div>`:''}`;
  }
  const notFound = () => `<section class="not-found"><h1>Página não encontrada</h1><p>Confira o endereço ou escolha um ano na página inicial.</p><a class="back-link" href="#/">Voltar ao início</a></section>`;
  let focusSearch=false;
  function render(focusHeading=false){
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
    else if(anoId==='busca'&&parts.length===1){content=search(new URLSearchParams(rawQuery).get('q')||'');title='Pesquisar';nav='';}
    else if(ano&&!matId){content=year(ano);title=ano.titulo;}
    else if(mat&&!topicId){content=matter(ano,mat);title=mat.titulo;}
    else if(top&&parts.length===3){content=topic(ano,mat,top);title=top[1];}
    else{content=notFound();title='Página não encontrada';nav='';}
    page.innerHTML=content;
    document.title=`${title} | Psiah Física`;
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    page.querySelectorAll('form[role="search"]').forEach(f=>f.addEventListener('submit',event=>{event.preventDefault();const value=new FormData(f).get('busca').trim();if(value)location.hash=`#/busca?q=${encodeURIComponent(value)}`;}));
    window.scrollTo(0,0);
    if(focusSearch){focusSearch=false;page.querySelector('input[type="search"]')?.focus();}
    else if(focusHeading){const heading=page.querySelector('h1');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});}
  }
  document.getElementById('search-toggle').addEventListener('click',()=>{const input=page.querySelector('input[type="search"]');if(input)input.focus();else{focusSearch=true;location.hash='#/busca';}});
  document.getElementById('skip-link')?.addEventListener('click',event=>{event.preventDefault();document.getElementById('principal').focus();});
  window.addEventListener('hashchange',()=>render(true));render();
})();


