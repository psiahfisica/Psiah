/* Ícones científicos originais, com cores semânticas e desenho específico por conteúdo. */
const TopicArt = (() => {
  const C={ink:'#f5dfd7',rose:'#e7ae9d',ochre:'#f4ca80',blue:'#87cbe6',teal:'#8bd3b3',red:'#f29a90',slate:'#a9bec9',dark:'#171313'};
  const color=k=>C[k]||k;
  const path=(d,c='ink',w=2.2,extra='')=>`<path d="${d}" stroke="${color(c)}" stroke-width="${w}" ${extra}/>`;
  const circle=(x,y,r,c='rose',fill=true)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${color(c)}" stroke-width="1.8" fill="${fill?color(c):'none'}" ${fill?'fill-opacity=".82"':''}/>`;
  const rect=(x,y,w,h,c='rose',fill=true,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${color(c)}" stroke-width="1.8" fill="${fill?color(c):'none'}" ${fill?'fill-opacity=".23"':''}/>`;
  const ellipse=(x,y,rx,ry,c='rose',extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${color(c)}" stroke-width="1.9" ${extra}/>`;
  const dash=(d,c='slate')=>path(d,c,1.7,'stroke-dasharray="3 4"');
  const arrow=(x,y,u,v,c='ochre')=>{
    const a=Math.atan2(v-y,u-x),len=5.5;
    return path(`M${x} ${y}L${u} ${v}M${(u-len*Math.cos(a-.52)).toFixed(1)} ${(v-len*Math.sin(a-.52)).toFixed(1)}L${u} ${v}L${(u-len*Math.cos(a+.52)).toFixed(1)} ${(v-len*Math.sin(a+.52)).toFixed(1)}`,c,2.1);
  };
  const text=(x,y,t,c='ink',size=12)=>`<text x="${x}" y="${y}" fill="${color(c)}" stroke="none" font-family="system-ui,sans-serif" font-weight="650" font-size="${size}" text-anchor="middle">${t}</text>`;
  const block=(x,y,c='rose')=>rect(x,y,18,14,c,true,2);
  const axes=()=>arrow(10,53,68,53,'slate')+arrow(10,53,10,7,'slate');
  const ground=()=>path('M7 53H73','slate',2);
  const wave=(c='teal',y=32)=>path(`M5 ${y}Q14 ${y-25}23 ${y}T41 ${y}T59 ${y}T77 ${y}`,c,2.7);
  const atom=()=>ellipse(40,32,31,11,'blue')+ellipse(40,32,31,11,'rose','transform="rotate(60 40 32)"')+ellipse(40,32,31,11,'ochre','transform="rotate(-60 40 32)"')+circle(40,32,6,'ochre')+circle(71,32,3,'blue')+circle(25,5,3,'rose')+circle(25,59,3,'teal');
  const charge=(x,y,sign,c)=>circle(x,y,10,c)+path(`M${x-4} ${y}h8${sign==='+'?`M${x} ${y-4}v8`:''}`,'dark',2.4);
  const resist=(x,y)=>path(`M${x} ${y}h4l3-6 6 12 6-12 6 12 3-6h4`,'ochre',2.3);
  const circuit=(res=true)=>path('M11 29V12h23m12 0h23v40H11V40','slate')+path('M34 5v14M40 8v8M46 12h3','rose',2.4)+(res?resist(24,52):circle(40,52,9,'ochre',false)+path('m34 46 12 12m0-12-12 12','ochre'))+path('M11 52h13m32 0h13','slate');
  const magnet=()=>path('M17 12v25a23 23 0 0 0 46 0V12','rose',12)+path('M17 12v14','red',12)+path('M63 12v14','blue',12)+dash('M23 13Q40-4 57 13','ochre')+dash('M12 10Q40-13 68 10','slate');
  const thermo=()=>rect(33,5,14,41,'rose',false,7)+circle(40,49,10,'red')+path('M40 48V17','red',5)+path('M48 15h9m-9 9h6m-6 9h9','ink',1.5);
  const piston=()=>path('M20 7v48h40V7','slate')+rect(22,25,36,9,'rose',true,1)+path('M40 7v18','rose',3)+[ [29,42],[39,48],[50,40],[53,51] ].map(([x,y])=>circle(x,y,2.5,'ochre')).join('');
  const water=()=>path('M11 9v48h58V9','slate')+path('M11 28q10-5 20 0t20 0 18 0v29H11Z','blue',1.8,'fill="#87cbe6" fill-opacity=".22"');
  const lens=()=>path('M40 4Q17 32 40 60Q63 32 40 4Z','blue',2,'fill="#87cbe6" fill-opacity=".17"');
  const clock=(x,y,r,c='rose')=>circle(x,y,r,c,false)+path(`M${x} ${y-r+5}V${y}l${r*.45} ${r*.2}`,c,2);
  const spring=(x,y)=>path(`M${x} ${y}h4l3-8 6 16 6-16 6 16 6-16 3 8h4`,'teal');
  const map={
    'grandezas-e-unidades':rect(8,36,64,14,'ochre',true,2)+path('M15 36v6m9-6v9m9-9v6m9-6v9m9-9v6m9-6v9m9-9v6','ochre',1.7)+text(40,26,'SI','blue',18),
    'notacao-cientifica':text(38,31,'× 10','ochre',21)+text(64,16,'n','blue',12)+path('M11 45h58','slate')+circle(15,45,3,'rose')+circle(40,45,3,'teal')+circle(66,45,3,'ochre'),
    'vetores':axes()+arrow(10,53,58,17,'ochre')+dash('M58 17V53H10','blue')+arrow(10,53,58,53,'blue')+arrow(58,53,58,17,'teal'),
    'graficos':axes()+path('M12 49 24 34 36 40 48 19 65 12','teal',2.7)+circle(24,34,2.5,'ochre')+circle(48,19,2.5,'ochre'),
    'conceitos-iniciais':dash('M7 48Q25 5 42 35T72 15','blue')+circle(8,48,4,'rose')+circle(72,15,4,'teal')+arrow(11,48,68,17,'ochre'),
    'velocidade-media':ground()+circle(15,44,5,'blue')+circle(35,44,5,'blue')+circle(62,44,5,'blue')+arrow(14,31,33,31,'ochre')+arrow(36,19,66,19,'teal')+clock(58,11,8,'rose'),
    'movimento-uniforme':ground()+[12,29,46,63].map(x=>circle(x,43,5,'blue')).join('')+arrow(10,22,30,22,'ochre')+arrow(31,22,51,22,'ochre')+arrow(52,22,72,22,'ochre'),
    'movimento-uniformemente-variado':axes()+path('M12 48Q35 46 63 12','teal',2.7)+arrow(20,36,34,36,'rose')+arrow(36,24,64,24,'ochre'),
    'queda-livre':dash('M40 7v49','slate')+circle(40,9,5,'rose')+circle(40,24,5,'rose')+circle(40,48,5,'rose')+arrow(54,12,54,49,'ochre')+ground(),
    'movimento-circular':circle(40,32,25,'blue',false)+circle(40,32,3,'rose')+circle(60,17,5,'ochre')+arrow(60,17,46,4,'teal')+arrow(58,19,41,32,'rose'),
    'lancamento-obliquo':ground()+dash('M10 51Q40-13 70 51','blue')+circle(40,19,5,'rose')+arrow(10,51,27,20,'ochre')+arrow(40,19,61,19,'teal'),
    'leis-de-newton':ground()+block(29,39)+arrow(38,38,38,12,'blue')+arrow(38,53,38,61,'rose')+arrow(47,46,72,46,'ochre'),
    'forca-resultante':block(31,25)+arrow(31,32,8,32,'blue')+arrow(49,32,74,32,'rose')+arrow(31,48,57,48,'ochre'),
    'forcas-de-contato-e-de-campo':block(8,29,'blue')+block(26,29,'rose')+arrow(10,19,42,19,'ochre')+circle(63,36,8,'teal')+dash('M50 35Q59 12 69 35','blue')+arrow(56,49,70,49,'rose'),
    'atrito':ground()+path('M8 57l5-4m6 4 5-4m6 4 5-4m6 4 5-4m6 4 5-4m6 4 5-4','slate',1.2)+block(31,39)+arrow(31,34,9,34,'red')+arrow(49,26,72,26,'teal'),
    'tracao-e-forca-elastica':path('M6 13v44','slate',3)+spring(6,38)+block(44,31,'blue')+arrow(63,38,76,38,'ochre'),
    'dinamica-circular':circle(40,32,24,'blue',false)+circle(40,32,3,'rose')+circle(61,21,6,'ochre')+arrow(59,24,42,32,'red')+arrow(61,21,51,5,'teal'),
    'trabalho':ground()+block(15,39)+dash('M34 47h36','blue')+arrow(31,31,69,31,'ochre')+rect(51,39,18,14,'teal',false,2),
    'potencia':clock(22,30,15,'blue')+path('M52 7 40 33h12l-5 24 20-31H54l9-19Z','ochre',2,'fill="#f4ca80" fill-opacity=".65"'),
    'energia-mecanica':path('M7 11Q32 7 34 42T73 46','blue',2.6)+circle(15,12,6,'ochre')+circle(61,44,6,'teal')+arrow(17,24,17,48,'rose'),
    'conservacao-da-energia':path('M8 52Q18 8 40 52T72 12','slate',2.6)+circle(19,29,5,'ochre')+circle(42,52,5,'rose')+circle(69,20,5,'teal')+dash('M10 10H73','blue'),
    'impulso':circle(30,32,9,'blue')+arrow(7,32,19,32,'ochre')+arrow(40,32,72,32,'teal')+path('M12 17h13M8 22h12','rose',1.7),
    'colisoes':circle(25,36,9,'blue')+circle(53,36,9,'rose')+arrow(6,16,25,16,'blue')+arrow(74,16,53,16,'rose')+path('m39 24 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z','ochre',1.6,'fill="#f4ca80"'),
    'leis-de-kepler':ellipse(40,32,33,19,'blue')+circle(28,32,9,'ochre')+circle(67,22,4,'rose')+dash('M28 32 67 22','slate')+arrow(62,18,48,11,'teal'),
    'gravitacao-universal':circle(20,32,12,'blue')+circle(62,32,8,'rose')+arrow(33,32,47,32,'ochre')+arrow(53,48,35,48,'ochre'),
    'campo-gravitacional':circle(40,32,12,'blue')+[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return arrow(40+29*Math.cos(r),32+29*Math.sin(r),40+15*Math.cos(r),32+15*Math.sin(r),'ochre')}).join(''),
    'densidade-e-pressao':water()+rect(27,20,25,17,'ochre',true,2)+arrow(39,38,39,53,'blue')+text(55,21,'ρ','rose',13),
    'teorema-de-stevin':water()+arrow(17,34,34,34,'blue')+arrow(17,44,44,44,'blue')+arrow(17,53,55,53,'blue'),
    'principio-de-pascal':path('M13 17v38h54V17M13 38h54','blue',2,'fill="#87cbe6" fill-opacity=".13"')+rect(15,29,16,7,'rose',true,1)+rect(43,23,22,8,'ochre',true,1)+arrow(23,7,23,28,'rose')+arrow(54,23,54,7,'ochre'),
    'empuxo':water()+rect(29,29,22,15,'rose',true,2)+arrow(40,28,40,9,'teal')+arrow(40,44,40,57,'ochre'),
    'temperatura-e-escalas':thermo()+text(19,22,'°C','blue',12)+text(63,46,'K','ochre',14),
    'dilatacao-termica':rect(10,17,52,9,'blue',true,2)+rect(10,38,64,9,'red',true,2)+arrow(61,29,74,29,'ochre'),
    'calorimetria':path('M12 20v36h56V20','slate',2)+path('M12 35q9-4 18 0t18 0 20 0v21H12Z','blue',1.8,'fill="#87cbe6" fill-opacity=".23"')+rect(47,7,8,35,'rose',false,4)+circle(51,45,6,'red')+path('M51 45V20','red',3)+arrow(20,15,32,32,'ochre'),
    'mudancas-de-estado':rect(7,25,16,16,'blue',true,2)+path('M38 21q-11 14-8 19a9 9 0 0 0 16-4Z','teal',2,'fill="#8bd3b3" fill-opacity=".35"')+path('M56 40q-7-8 1-13t0-13M67 40q-7-8 1-13t0-13','rose',2)+arrow(24,32,30,32,'ochre')+arrow(47,32,54,32,'ochre'),
    'propagacao-do-calor':rect(9,27,61,9,'rose',true,2)+path('M15 52q-10-9 0-18 10 9 0 18Z','red',2,'fill="#f29a90" fill-opacity=".55"')+arrow(27,19,66,19,'ochre')+path('M60 42q-6 6 0 12m10-12q-6 6 0 12','blue'),
    'gases-ideais':rect(12,7,56,50,'blue',false,4)+[[23,18],[48,17],[34,30],[58,38],[22,47],[45,49]].map(([x,y],i)=>circle(x,y,3,i%2?'rose':'ochre')).join('')+arrow(23,18,31,11,'teal')+arrow(34,30,47,34,'teal')+arrow(45,49,38,54,'teal'),
    'transformacoes-gasosas':axes()+path('M16 12Q21 43 65 47','teal',2.8)+path('M18 23H58V48','rose',1.8,'stroke-dasharray="4 3"')+text(5,11,'P','ink',10)+text(70,63,'V','ink',10),
    'primeira-lei':piston()+arrow(40,22,40,5,'ochre')+arrow(6,45,20,45,'red')+text(9,38,'Q','red',11),
    'segunda-lei':circle(20,28,13,'red')+circle(60,28,13,'blue')+arrow(33,28,47,28,'ochre')+path('M17 12v-5m8 6 4-5M57 12v-5m8 6 4-5','rose',1.5)+text(40,55,'ΔS','teal',13),
    'maquinas-termicas':rect(5,11,20,13,'red',true)+rect(55,40,20,13,'blue',true)+circle(40,32,12,'ochre',false)+path('M40 20v24m-12-12h24m-20-8 16 16m0-16-16 16','ochre',1.8)+arrow(25,18,33,24,'red')+arrow(48,40,55,46,'blue'),
    'principios-da-optica':circle(13,32,8,'ochre')+arrow(22,32,73,32,'ochre')+arrow(20,25,64,10,'rose')+arrow(20,39,64,54,'blue'),
    'reflexao-e-espelhos-planos':path('M10 48h60m-56 6 5-6m7 6 5-6m7 6 5-6m7 6 5-6m7 6 5-6','slate',1.7)+dash('M40 5v43','slate')+arrow(12,11,39,47,'ochre')+arrow(41,46,67,11,'teal'),
    'espelhos-esfericos':path('M60 4Q82 32 60 60','blue',3)+dash('M8 32h62','slate')+arrow(8,14,68,14,'ochre')+arrow(68,14,36,32,'teal')+circle(36,32,3,'rose'),
    'refracao':path('M5 32h70','blue',2)+path('M5 32h70v27H5Z','blue',1,'fill="#87cbe6" fill-opacity=".18"')+dash('M40 5v54','slate')+arrow(10,8,40,32,'ochre')+arrow(40,32,56,57,'teal'),
    'lentes':lens()+dash('M5 32h70','slate')+path('M5 14H31L65 32 75 39M5 50h26L65 32l10-7','ochre',2.1)+circle(65,32,3,'rose'),
    'instrumentos-opticos':path('m11 46 16-16m-9 22 16-16','slate',3)+rect(25,18,43,20,'blue',true,3)+path('M32 19v18m29-18v18','rose',3)+arrow(5,28,25,28,'ochre'),
    'conceitos-de-ondas':dash('M5 32h70','slate')+wave('teal')+arrow(8,12,27,12,'ochre')+circle(23,32,2.5,'rose'),
    'velocidade-das-ondas':wave('blue',36)+path('M14 11v5m36-5v5','rose',1.8)+arrow(14,13,50,13,'ochre')+arrow(50,13,14,13,'ochre')+arrow(55,53,74,53,'teal'),
    'fenomenos-ondulatorios':path('M40 5v20m0 14v20','slate',4)+[8,17,26].map(x=>path(`M${x} 9v46`,'blue',1.7)).join('')+path('M44 32q16-22 23-20M44 32q22-10 30-9M44 32q22 10 30 9M44 32q16 22 23 20','teal',1.8),
    'acustica':path('M9 25h10l13-12v38L19 39H9Z','ochre',2,'fill="#f4ca80" fill-opacity=".23"')+path('M39 23q12 9 0 18m9-28q24 19 0 38m10-46q35 27 0 54','blue',2.1),
    'efeito-doppler':circle(40,32,5,'ochre')+ellipse(36,32,11,14,'rose')+ellipse(31,32,19,22,'blue')+ellipse(23,32,28,29,'blue')+arrow(47,32,73,32,'teal'),
    'cargas-e-eletrizacao':charge(20,30,'+','red')+charge(60,30,'-','blue')+arrow(30,30,50,30,'ochre')+circle(37,49,3.5,'blue')+circle(46,49,3.5,'blue'),
    'lei-de-coulomb':charge(17,29,'+','red')+charge(63,29,'+','red')+arrow(16,49,4,49,'ochre')+arrow(64,49,76,49,'ochre')+dash('M27 29h26','slate'),
    'campo-eletrico':charge(40,32,'+','red')+[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return arrow(40+12*Math.cos(r),32+12*Math.sin(r),40+28*Math.cos(r),32+28*Math.sin(r),'ochre')}).join(''),
    'potencial-eletrico':charge(40,32,'+','red')+circle(40,32,17,'ochre',false)+circle(40,32,23,'blue',false)+circle(40,32,29,'teal',false),
    'capacitores':rect(23,10,7,44,'red',true,1)+rect(50,10,7,44,'blue',true,1)+path('M8 32h15m34 0h15','slate')+arrow(31,17,49,17,'ochre')+arrow(31,32,49,32,'ochre')+arrow(31,47,49,47,'ochre')+text(18,22,'+','red',10)+text(62,22,'−','blue',10),
    'corrente-eletrica':path('M6 20h68v24H6Z','slate',2,'fill="#a9bec9" fill-opacity=".1"')+[17,33,49,65].map(x=>circle(x,32,4,'blue')).join('')+arrow(61,13,16,13,'blue')+arrow(16,53,61,53,'ochre'),
    'resistencia-e-leis-de-ohm':resist(21,32)+path('M6 32h15m32 0h21','slate')+text(40,14,'R','ochre',14)+text(40,55,'U = RI','teal',12),
    'associacao-de-resistores':path('M8 16H21m32 0h19M8 16v32h13m32 0h19V16','slate')+resist(21,16)+resist(21,48),
    'potencia-e-energia-eletrica':circle(28,32,17,'ochre',false)+path('m16 20 24 24m0-24L16 44','ochre',2.4)+path('M54 8 44 34h10l-5 22 19-29H57l9-19Z','teal',2,'fill="#8bd3b3" fill-opacity=".35"'),
    'geradores-e-receptores':circle(19,32,13,'rose',false)+circle(61,32,13,'blue',false)+text(19,36,'G','rose',13)+text(61,36,'M','blue',13)+path('M19 19V9H61v10M19 45v10H61V45','slate')+arrow(29,9,52,9,'ochre'),
    'circuitos-eletricos':circuit(true),
    'imas-e-campo-magnetico':magnet(),
    'campo-de-correntes':path('M40 3v58','rose',4)+ellipse(40,20,27,9,'blue')+ellipse(40,42,27,9,'teal')+arrow(14,20,20,16,'blue')+arrow(60,42,66,46,'teal')+arrow(40,51,40,9,'ochre'),
    'forca-magnetica':circle(40,32,4,'rose')+arrow(40,32,68,32,'blue')+arrow(40,32,40,6,'ochre')+arrow(40,32,18,53,'teal')+text(72,26,'v','blue',11)+text(47,8,'F','ochre',11)+text(13,61,'B','teal',11),
    'inducao-eletromagnetica':rect(9,24,25,16,'red',true,1)+rect(9,24,12,16,'blue',true,1)+arrow(34,32,47,32,'ochre')+[48,54,60,66].map(x=>ellipse(x,32,5,18,'teal')).join('')+path('M48 14V7H72v25M66 50v7H72V32','slate'),
    'corrente-alternada':wave('teal',17)+path('M8 44h9m46 0h9M37 30v30m6-30v30','slate',2)+[22,28,34,49,55,61].map(x=>ellipse(x,44,4,13,x<40?'rose':'blue')).join(''),
    'relatividade':clock(22,33,15,'blue')+clock(58,33,15,'rose')+path('M7 9h29m-19-5 9 5-9 5M43 56h29m-19-5 9 5-9 5','ochre',1.8),
    'efeito-fotoeletrico':rect(16,36,48,15,'slate',true,2)+path('M10 9l22 22m-8-2 8 2-2-8M31 6l18 24m-8-3 8 3-1-8','ochre',2.2)+circle(33,32,3,'blue')+circle(48,23,3,'blue')+arrow(48,19,63,7,'teal'),
    'dualidade-onda-particula':wave('blue',21)+dash('M5 34h70','slate')+[12,26,40,54,68].map((x,i)=>circle(x,i%2?53:46,4,'ochre')).join(''),
    'fisica-nuclear':circle(40,32,18,'rose',false)+[[34,26,'red'],[46,26,'blue'],[40,36,'ochre'],[30,39,'blue'],[49,39,'red']].map(([x,y,c])=>circle(x,y,6,c)).join('')+arrow(56,19,72,8,'ochre')+arrow(22,39,7,52,'teal'),
    'material-conteudo':path('M40 15Q24 7 9 13v39q16-5 31 3 15-8 31-3V13q-15-6-31 2ZM40 15v40','rose',2.4)+path('M16 25h17m-17 8h17m14-8h17m-17 8h17','ochre',1.8),
    'material-exercicios':rect(17,6,46,51,'rose',false,4)+[18,31,44].map(y=>rect(24,y,6,6,'teal',false,1)+path(`M36 ${y+3}h18`,'ink',1.8)).join(''),
    'material-planos-de-aula':rect(12,13,56,43,'rose',false,4)+path('M12 25h56M24 7v12M56 7v12','rose',2.6)+[33,44].map(y=>[23,36,49].map(x=>rect(x,y,7,6,'blue',true,1)).join('')).join(''),
    'material-testes':rect(20,6,40,51,'rose',false,4)+path('M28 25l4 4 8-10M28 42l4 4 8-10M45 26h7M45 43h7','teal',2.4),
    'material-avaliacoes':rect(20,6,40,51,'rose',false,4)+path('M29 17h22M29 24h15','ink',1.8)+path('m38 42 6 6 13-16','ochre',3)+circle(49,42,12,'ochre',false)
  };
  const svg=(key,extra='')=>`<svg class="topic-art ${extra}" viewBox="0 0 80 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${map[key]||atom()}</g></svg>`;
  return {svg,has:key=>Object.hasOwn(map,key)};
})();