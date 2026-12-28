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
  const wave=(c='teal',y=32,amp=14,cycles=2)=>{
    const x0=6,dx=68/(cycles*4),k=2*Math.PI*cycles/68;
    const at=x=>y-amp*Math.sin(k*(x-x0));
    const slope=x=>-amp*k*Math.cos(k*(x-x0));
    const f=n=>n.toFixed(2);
    let d=`M${x0} ${y}`;
    for(let i=0;i<cycles*4;i++){
      const x=x0+i*dx,z=x+dx;
      d+=`C${f(x+dx/3)} ${f(at(x)+slope(x)*dx/3)} ${f(z-dx/3)} ${f(at(z)-slope(z)*dx/3)} ${f(z)} ${f(at(z))}`;
    }
    return path(d,c,2.7);
  };
  const atom=()=>ellipse(40,32,31,11,'blue')+ellipse(40,32,31,11,'rose','transform="rotate(60 40 32)"')+ellipse(40,32,31,11,'ochre','transform="rotate(-60 40 32)"')+circle(40,32,6,'ochre')+circle(71,32,3,'blue')+circle(25,5,3,'rose')+circle(25,59,3,'teal');
  const charge=(x,y,sign,c)=>circle(x,y,10,c)+path(`M${x-4} ${y}h8${sign==='+'?`M${x} ${y-4}v8`:''}`,'dark',2.4);
  const resist=(x,y)=>path(`M${x} ${y}h4l3-6 6 12 6-12 6 12 3-6h4`,'ochre',2.3);
  const circuit=()=>path('M11 52V12H34M40 12H69V52H56M24 52H11','slate',2.2)+path('M34 5V19M40 8V16','rose',2.7)+resist(24,52)+arrow(69,37,69,25,'teal');
  const magnet=()=>rect(12,24,28,16,'red',true,1)+rect(40,24,28,16,'blue',true,1)+text(26,35,'N','ink',11)+text(54,35,'S','ink',11)+path('M14 24C12 5 68 5 66 24M20 24C22 13 58 13 60 24M14 40C12 59 68 59 66 40M20 40C22 51 58 51 60 40','teal',1.8)+path('M35 12l5-2-5-2M35 56l5-2-5-2','teal',1.6);
  const thermo=()=>rect(33,5,14,41,'rose',false,7)+circle(40,49,10,'red')+path('M40 48V17','red',5)+path('M48 15h9m-9 9h6m-6 9h9','ink',1.5);
  const piston=()=>path('M20 7v48h40V7','slate')+rect(22,25,36,9,'rose',true,1)+path('M40 7v18','rose',3)+[ [29,42],[39,48],[50,40],[53,51] ].map(([x,y])=>circle(x,y,2.5,'ochre')).join('');
  const water=()=>path('M11 9v48h58V9','slate')+path('M11 28q10-5 20 0t20 0 18 0v29H11Z','blue',1.8,'fill="#87cbe6" fill-opacity=".22"');
  const lens=()=>path('M40 4Q17 32 40 60Q63 32 40 4Z','blue',2,'fill="#87cbe6" fill-opacity=".17"');
  const clock=(x,y,r,c='rose')=>circle(x,y,r,c,false)+path(`M${x} ${y-r+5}V${y}l${r*.45} ${r*.2}`,c,2);
  const spring=(x,y)=>path(`M${x} ${y}h4l3-8 6 16 6-16 6 16 6-16 3 8h4`,'teal');
  const map={
    'grandezas-e-unidades':rect(8,36,64,14,'ochre',true,2)+path('M15 36v6m9-6v9m9-9v6m9-6v9m9-9v6m9-6v9m9-9v6','ochre',1.7)+text(40,26,'SI','blue',18),
    'notacao-cientifica':text(30,30,'3 × 10','ochre',18)+text(63,18,'8','blue',12)+path('M10 44H70','slate')+circle(16,44,3,'rose')+circle(40,44,3,'teal')+circle(65,44,3,'ochre'),
    'vetores':rect(2.5,20,28,24,'blue',true,4)+text(16.5,35,'5 kg','ink',10)+dash('M33 7V57','slate')+path('M36 46H67M67 46V14','slate',1.7,'stroke-dasharray="3 2.5"')+path('M62 42.8 67 46 62 49.2M63.8 19 67 14 70.2 19','slate',1.8)+path('M36 46 67 14','blue',2.5,'stroke-dasharray="4 2.5"')+path('M61.2 15.6 67 14 65.4 19.8Z','blue',1.5,'fill="#87cbe6"')+path('M46 46A10 10 0 0 0 42.96 38.82','rose',1.5)+text(48,23,'F','blue',10)+text(53,58,'F<tspan baseline-shift="sub" font-size="6.5">x</tspan>','ink',9)+text(74,32,'F<tspan baseline-shift="sub" font-size="6.5">y</tspan>','ink',9)+text(48,43,'θ','rose',8),
    'graficos':axes()+path('M12 49 24 34 36 40 48 19 65 12','teal',2.7)+circle(24,34,2.5,'ochre')+circle(48,19,2.5,'ochre'),
    'conceitos-iniciais':dash('M7 48Q25 5 42 35T72 15','blue')+circle(8,48,4,'rose')+circle(72,15,4,'teal')+arrow(11,48,68,17,'ochre'),
    'velocidade-media':ground()+circle(13,43,4.5,'blue')+circle(27,43,4.5,'blue')+circle(51,43,4.5,'blue')+circle(72,43,4.5,'blue')+arrow(13,28,27,28,'ochre')+arrow(27,19,51,19,'teal')+clock(67,14,9,'rose'),
    'movimento-uniforme':ground()+[12,29,46,63].map(x=>circle(x,43,5,'blue')).join('')+arrow(10,22,30,22,'ochre')+arrow(31,22,51,22,'ochre')+arrow(52,22,72,22,'ochre'),
    'movimento-uniformemente-variado':axes()+path('M12 48Q35 46 63 12','teal',2.7)+arrow(20,36,34,36,'rose')+arrow(36,24,64,24,'ochre'),
    'queda-livre':dash('M40 7v49','slate')+circle(40,9,5,'rose')+circle(40,24,5,'rose')+circle(40,48,5,'rose')+arrow(54,12,54,49,'ochre')+ground(),
    'movimento-circular':circle(40,32,25,'blue',false)+circle(40,32,2.8,'rose')+circle(60,17,4.4,'ochre')+dash('M40 32 60 17','slate')+arrow(60,17,69,29,'teal')+text(69,15,'v','teal',11),
    'lancamento-obliquo':ground()+dash('M10 51Q40-13 70 51','blue')+circle(40,19,5,'rose')+arrow(10,51,25,19,'ochre')+arrow(40,19,61,19,'teal'),
    'leis-de-newton':path('M7 40H73','slate',2)+block(31,26)+circle(40,33,2.4,'ink')+arrow(40,33,40,10,'blue')+arrow(40,33,40,56,'rose')+arrow(40,33,73,33,'ochre')+text(46,12,'N','blue',9)+text(46,60,'P','rose',9),
    'forca-resultante':block(31,19,'rose')+circle(40,26,2.2,'ink')+arrow(40,26,24,26,'blue')+arrow(40,26,72,26,'ochre')+arrow(40,49,56,49,'teal')+text(31,53,'R','teal',11),
    'forcas-de-contato-e-de-campo':rect(4,23,15,15,'blue',true,1)+rect(19,23,15,15,'rose',true,1)+arrow(5,17,21,17,'ochre')+arrow(33,44,17,44,'teal')+dash('M39 8V56','slate')+circle(49,30,6,'blue')+circle(71,30,6,'rose')+arrow(55,30,64,30,'ochre')+dash('M45 20Q60 7 74 20','slate'),
    'atrito':ground()+path('M8 57l5-4m6 4 5-4m6 4 5-4m6 4 5-4m6 4 5-4m6 4 5-4','slate',1.2)+block(31,39)+arrow(31,34,9,34,'red')+arrow(49,26,72,26,'teal'),
    'tracao-e-forca-elastica':path('M6 13v44','slate',3)+spring(6,38)+block(44,31,'blue')+arrow(53,26,32,26,'rose')+arrow(53,50,74,50,'ochre'),
    'dinamica-circular':circle(40,32,24,'blue',false)+circle(40,32,3,'rose')+circle(59.2,17.6,5,'ochre')+arrow(59.2,17.6,40,32,'red')+arrow(59.2,17.6,70,32,'teal')+text(47,21,'F','red',10),
    'trabalho':ground()+block(15,39)+dash('M34 47h36','blue')+arrow(31,31,69,31,'ochre')+rect(51,39,18,14,'teal',false,2),
    'potencia':clock(22,30,15,'blue')+path('M52 7 40 33h12l-5 24 20-31H54l9-19Z','ochre',2,'fill="#f4ca80" fill-opacity=".65"'),
    'energia-mecanica':path('M7 12C30 12 25 52 50 52S64 39 74 39','blue',2.6)+circle(11,6,5,'ochre')+circle(50,46,6,'teal')+arrow(16,24,16,48,'rose'),
    'conservacao-da-energia':path('M8 15Q40 91 72 15','slate',2.6)+circle(12,18,5,'ochre')+circle(40,47,5,'rose')+circle(68,18,5,'teal')+dash('M10 18H70','blue'),
    'impulso':circle(30,32,9,'blue')+arrow(7,32,19,32,'ochre')+arrow(40,32,72,32,'teal')+path('M12 17h13M8 22h12','rose',1.7),
    'colisoes':circle(25,36,9,'blue')+circle(53,36,9,'rose')+arrow(6,16,25,16,'blue')+arrow(74,16,53,16,'rose')+path('m39 24 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z','ochre',1.6,'fill="#f4ca80"'),
    'leis-de-kepler':ellipse(40,32,33,26,'blue')+circle(19.7,32,7.1,'ochre')+circle(70,21,4.2,'rose')+dash('M19.7 32 70 21','slate')+arrow(70,21,62.9,9,'teal')+circle(60.3,32,1.9,'slate'),
    'gravitacao-universal':circle(20,28,12,'blue')+circle(62,28,8,'rose')+dash('M32 28h22','slate')+arrow(20,49,37,49,'ochre')+arrow(62,49,45,49,'ochre'),
    'campo-gravitacional':circle(40,32,12,'blue')+[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return arrow(40+29*Math.cos(r),32+29*Math.sin(r),40+15*Math.cos(r),32+15*Math.sin(r),'ochre')}).join(''),
    'densidade-e-pressao':water()+rect(28,31,24,14,'ochre',true,2)+arrow(17,36,28,36,'blue')+arrow(63,36,52,36,'blue')+arrow(40,52,40,45,'teal')+text(56,19,'ρ','rose',14),
    'teorema-de-stevin':water()+arrow(17,34,34,34,'blue')+arrow(17,44,44,44,'blue')+arrow(17,53,55,53,'blue'),
    'principio-de-pascal':path('M10 8V54H70V8M29 8V39H42V8','slate',2)+path('M10 26H29V39H42V22H70V54H10Z','blue',1.4,'fill="#87cbe6" fill-opacity=".20"')+rect(11,22,17,5,'rose',true,1)+rect(43,18,26,5,'ochre',true,1)+arrow(19.5,5,19.5,21,'rose')+arrow(56,18,56,3,'ochre'),
    'empuxo':water()+rect(29,29,22,15,'rose',true,2)+arrow(40,28,40,9,'teal')+arrow(40,44,40,57,'ochre'),
    'temperatura-e-escalas':thermo()+text(19,22,'°C','blue',12)+text(63,46,'K','ochre',14),
    'dilatacao-termica':rect(10,17,52,9,'blue',true,2)+rect(10,38,64,9,'red',true,2)+arrow(61,29,74,29,'ochre'),
    'calorimetria':path('M12 20v36h56V20','slate',2)+path('M12 35q9-4 18 0t18 0 20 0v21H12Z','blue',1.8,'fill="#87cbe6" fill-opacity=".23"')+rect(47,7,8,35,'rose',false,4)+circle(51,45,6,'red')+path('M51 45V20','red',3)+arrow(20,15,32,32,'ochre'),
    'mudancas-de-estado':rect(7,25,16,16,'blue',true,2)+path('M38 21q-11 14-8 19a9 9 0 0 0 16-4Z','teal',2,'fill="#8bd3b3" fill-opacity=".35"')+path('M56 40q-7-8 1-13t0-13M67 40q-7-8 1-13t0-13','rose',2)+arrow(24,32,30,32,'ochre')+arrow(47,32,54,32,'ochre'),
    'propagacao-do-calor':rect(9,27,61,9,'rose',true,2)+path('M15 52q-10-9 0-18 10 9 0 18Z','red',2,'fill="#f29a90" fill-opacity=".55"')+arrow(27,19,66,19,'ochre')+path('M60 42q-6 6 0 12m10-12q-6 6 0 12','blue'),
    'gases-ideais':rect(12,7,56,50,'blue',false,4)+[[23,18],[48,17],[34,30],[58,38],[22,47],[45,49]].map(([x,y],i)=>circle(x,y,3,i%2?'rose':'ochre')).join('')+arrow(23,18,31,11,'teal')+arrow(34,30,47,34,'teal')+arrow(45,49,38,54,'teal'),
    'transformacoes-gasosas':axes()+path('M18 9 20 18 22 23.7 25 29.5 30 35.4 36 39.5 44 42.6 54 45 65 46.6','teal',2.6)+dash('M18 23H58V48','rose')+text(5,10,'P','ink',9)+text(71,62,'V','ink',9),
    'primeira-lei':piston()+arrow(40,22,40,5,'ochre')+arrow(6,45,20,45,'red')+text(9,38,'Q','red',11),
    'segunda-lei':circle(20,28,13,'red')+circle(60,28,13,'blue')+arrow(33,28,47,28,'ochre')+path('M17 12v-5m8 6 4-5M57 12v-5m8 6 4-5','rose',1.5)+text(40,55,'ΔS','teal',13),
    'maquinas-termicas':rect(6,8,25,13,'red',true)+rect(6,44,25,13,'blue',true)+circle(45,32,12,'ochre',false)+path('M45 20v24m-12-12h24m-20-8 16 16m0-16-16 16','ochre',1.7)+arrow(31,15,37,22,'red')+arrow(37,42,31,50,'blue')+arrow(57,32,75,32,'teal')+text(66,25,'W','teal',10),
    'principios-da-optica':circle(13,32,8,'ochre')+arrow(22,32,73,32,'ochre')+arrow(20,25,64,10,'rose')+arrow(20,39,64,54,'blue'),
    'reflexao-e-espelhos-planos':path('M10 48h60m-56 6 5-6m7 6 5-6m7 6 5-6m7 6 5-6m7 6 5-6','slate',1.7)+dash('M40 5v43','slate')+arrow(12,11,39,47,'ochre')+arrow(41,46,67,11,'teal'),
    'espelhos-esfericos':path('M60 4Q82 32 60 60','blue',3)+dash('M7 32h63','slate')+arrow(7,14,67,14,'ochre')+arrow(67,14,36,32,'teal')+arrow(7,50,67,50,'ochre')+arrow(67,50,36,32,'teal')+circle(36,32,3,'rose'),
    'refracao':path('M5 32h70','blue',2)+path('M5 32h70v27H5Z','blue',1,'fill="#87cbe6" fill-opacity=".18"')+dash('M40 5v54','slate')+arrow(10,8,40,32,'ochre')+arrow(40,32,56,57,'teal'),
    'lentes':lens()+dash('M5 32h70','slate')+path('M5 13H40L65 32 75 39.6M5 51H40L65 32 75 24.4M5 32H75','ochre',2.1)+circle(65,32,3,'rose'),
    'instrumentos-opticos':path('M12 43 27 28M18 49 33 34','slate',2.8)+path('M24 20 62 9l10 19-38 13Z','blue',2,'fill="#87cbe6" fill-opacity=".2"')+path('M29 18 39 39M61 9l10 19','rose',3)+path('M5 13h13M5 20h13','ochre',1.8)+path('M13 48 7 55','slate',3),
    'conceitos-de-ondas':dash('M5 32H75','slate')+wave('teal',32,17)+arrow(48,7,73,7,'ochre')+path('M9 32V15M6 19l3-4 3 4M6 28l3 4 3-4','rose',1.6)+text(16,21,'A','rose',10),
    'velocidade-das-ondas':dash('M5 37H75','slate')+wave('blue',37,14)+dash('M14.5 14V23M48.5 14V23','rose')+arrow(14.5,14,48.5,14,'ochre')+path('m19 10-4.5 4 4.5 4','ochre',1.8)+text(31.5,10,'λ','ochre',12)+arrow(55,58,74,58,'teal'),
    'fenomenos-ondulatorios':path('M39 5V24M39 40V59','slate',4)+[8,18,28].map(x=>path(`M${x} 8V56`,'blue',1.8)).join('')+path('M43 24A8 8 0 0 1 43 40M43 15A17 17 0 0 1 43 49M43 6A26 26 0 0 1 43 58','teal',2.3)+arrow(9,32,34,32,'ochre'),
    'acustica':path('M9 25h10l13-12v38L19 39H9Z','ochre',2,'fill="#f4ca80" fill-opacity=".23"')+path('M39 23q12 9 0 18m9-28q24 19 0 38m10-46q35 27 0 54','blue',2.1),
    'efeito-doppler':[[30,27],[35,20],[40,13],[45,6]].map(([x,r],i)=>circle(x,32,r,i%2?'rose':'blue',false)).join('')+circle(48,32,3.5,'ochre')+arrow(50,32,74,32,'teal'),
    'cargas-e-eletrizacao':charge(19,34,'+','red')+charge(61,34,'-','blue')+arrow(30,34,50,34,'ochre')+text(40,23,'e⁻','blue',12),
    'lei-de-coulomb':charge(17,29,'+','red')+charge(63,29,'+','red')+arrow(16,49,4,49,'ochre')+arrow(64,49,76,49,'ochre')+dash('M27 29h26','slate'),
    'campo-eletrico':charge(40,32,'+','red')+[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return arrow(40+12*Math.cos(r),32+12*Math.sin(r),40+28*Math.cos(r),32+28*Math.sin(r),'ochre')}).join(''),
    'potencial-eletrico':charge(40,32,'+','red')+circle(40,32,17,'ochre',false)+circle(40,32,23,'blue',false)+circle(40,32,29,'teal',false),
    'capacitores':rect(23,10,7,44,'red',true,1)+rect(50,10,7,44,'blue',true,1)+path('M8 32h15m34 0h15','slate')+arrow(31,17,49,17,'ochre')+arrow(31,32,49,32,'ochre')+arrow(31,47,49,47,'ochre')+text(18,22,'+','red',10)+text(62,22,'−','blue',10),
    'corrente-eletrica':path('M6 21h68v22H6Z','slate',2,'fill="#a9bec9" fill-opacity=".1"')+[17,33,49,65].map(x=>circle(x,32,4,'blue')).join('')+arrow(61,13,16,13,'blue')+text(69,16,'e⁻','blue',10)+arrow(16,53,61,53,'ochre')+text(69,57,'I','ochre',11),
    'resistencia-e-leis-de-ohm':resist(21,32)+path('M6 32h15m32 0h21','slate')+text(40,14,'R','ochre',14)+text(40,55,'U = RI','teal',12),
    'associacao-de-resistores':path('M8 16H21m32 0h19M8 16v32h13m32 0h19V16','slate')+resist(21,16)+resist(21,48),
    'potencia-e-energia-eletrica':circle(28,32,17,'ochre',false)+path('m16 20 24 24m0-24L16 44','ochre',2.4)+path('M54 8 44 34h10l-5 22 19-29H57l9-19Z','teal',2,'fill="#8bd3b3" fill-opacity=".35"'),
    'geradores-e-receptores':circle(19,32,13,'rose',false)+circle(61,32,13,'blue',false)+text(19,36,'G','rose',13)+text(61,36,'M','blue',13)+path('M19 19V9H61v10M19 45v10H61V45','slate')+arrow(29,9,52,9,'ochre'),
    'circuitos-eletricos':circuit(true),
    'imas-e-campo-magnetico':magnet(),
    'campo-de-correntes':circle(40,32,26,'teal',false)+circle(40,32,17,'blue',false)+circle(40,32,7,'rose',false)+circle(40,32,2.6,'rose')+path('M46 6l-6 0 4 4M46 15l-6 0 4 4','teal',2)+path('M14 26v6l4-4M23 26v6l4-4','blue',2),
    'forca-magnetica':[15,40,65].map(x=>[13,32,51].map(y=>path(`M${x-3} ${y-3}l6 6m0-6-6 6`,'blue',1.4)).join('')).join('')+circle(40,32,6,'rose')+path('M37 32h6m-3-3v6','dark',1.8)+arrow(40,32,70,32,'teal')+arrow(40,32,40,5,'ochre')+text(73,26,'v','teal',10)+text(47,9,'F','ochre',10),
    'inducao-eletromagnetica':rect(9,24,25,16,'red',true,1)+rect(9,24,12,16,'blue',true,1)+arrow(34,32,47,32,'ochre')+[48,54,60,66].map(x=>ellipse(x,32,5,18,'teal')).join('')+path('M48 14V7H72v25M66 50v7H72V32','slate'),
    'corrente-alternada':wave('teal',15,9)+path('M37 29V61M43 29V61','slate',2)+path('M9 34H26Q16 37 26 41Q16 45 26 49Q16 53 26 57H9','rose',2.2)+path('M71 34H54Q64 37 54 41Q64 45 54 49Q64 53 54 57H71','blue',2.2),
    'relatividade':circle(23,28,15,'blue',false)+path('M23 28V15M23 28H34','blue')+circle(58,28,15,'rose',false)+path('M58 28V15M58 28l7-7','rose')+arrow(46,53,73,53,'ochre')+path('M8 53h29','slate',1.5),
    'efeito-fotoeletrico':rect(16,36,48,15,'slate',true,2)+path('M10 9l22 22m-8-2 8 2-2-8M31 6l18 24m-8-3 8 3-1-8','ochre',2.2)+circle(33,32,3,'blue')+circle(48,23,3,'blue')+arrow(48,19,63,7,'teal'),
    'dualidade-onda-particula':wave('blue',21,10)+dash('M5 34h70','slate')+[12,26,40,54,68].map((x,i)=>circle(x,i%2?53:46,4,'ochre')).join(''),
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