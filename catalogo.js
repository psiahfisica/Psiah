// Estrutura editável: série > matéria > conteúdo. Os IDs também são nomes de pastas.
const CATALOGO = [
  { id: '1-ano', titulo: '1ª série', numero: '1ª', descricao: 'Movimento, forças, energia e fluidos.', materias: [
    { id: 'introducao-a-fisica', titulo: 'Introdução à Física', descricao: 'Grandezas, unidades, medidas e representação de dados.', conteudos: [
      ['grandezas-e-unidades', 'Grandezas físicas e Sistema Internacional'], ['notacao-cientifica', 'Notação científica e ordem de grandeza'], ['vetores', 'Grandezas escalares e vetoriais'], ['graficos', 'Leitura e interpretação de gráficos'] ] },
    { id: 'cinematica', titulo: 'Cinemática', descricao: 'Estudo dos movimentos e suas representações.', conteudos: [
      ['conceitos-iniciais', 'Referencial, posição, trajetória e deslocamento'], ['velocidade-media', 'Velocidade média e aceleração'], ['movimento-uniforme', 'Movimento uniforme (MU)'], ['movimento-uniformemente-variado', 'Movimento uniformemente variado (MUV)'], ['queda-livre', 'Queda livre e lançamento vertical'], ['movimento-circular', 'Movimento circular'], ['lancamento-obliquo', 'Lançamento horizontal e oblíquo'] ] },
    { id: 'dinamica', titulo: 'Dinâmica', descricao: 'Forças, interações e leis de Newton.', conteudos: [
      ['leis-de-newton', 'Leis de Newton'], ['forca-resultante', 'Força resultante'], ['forcas-de-contato-e-de-campo', 'Forças de contato e de campo'], ['atrito', 'Força de atrito'], ['tracao-e-forca-elastica', 'Tração e força elástica'], ['dinamica-circular', 'Dinâmica do movimento circular'] ] },
    { id: 'trabalho-e-energia', titulo: 'Trabalho e Energia', descricao: 'Transformações, conservação e quantidade de movimento.', conteudos: [
      ['trabalho', 'Trabalho de uma força'], ['potencia', 'Potência e rendimento'], ['energia-mecanica', 'Energia cinética, potencial e mecânica'], ['conservacao-da-energia', 'Conservação da energia mecânica'], ['impulso', 'Impulso e quantidade de movimento'], ['colisoes', 'Colisões'] ] },
    { id: 'gravitacao', titulo: 'Gravitação', descricao: 'A atração gravitacional e o movimento dos astros.', conteudos: [
      ['leis-de-kepler', 'Leis de Kepler'], ['gravitacao-universal', 'Lei da gravitação universal'], ['campo-gravitacional', 'Campo gravitacional e satélites'] ] },
    { id: 'hidrostatica', titulo: 'Hidrostática', descricao: 'Propriedades e equilíbrio dos fluidos.', conteudos: [
      ['densidade-e-pressao', 'Densidade (ρ) e pressão'], ['teorema-de-stevin', 'Teorema de Stevin'], ['principio-de-pascal', 'Princípio de Pascal'], ['empuxo', 'Empuxo e princípio de Arquimedes'] ] },
  ] },
  { id: '2-ano', titulo: '2ª série', numero: '2ª', descricao: 'Temperatura, calor, luz, ondas e fenômenos acústicos.', materias: [
    { id: 'termologia', titulo: 'Termologia', descricao: 'Temperatura, expansão térmica e transferência de calor.', conteudos: [
      ['temperatura-e-escalas', 'Temperatura e escalas termométricas'], ['dilatacao-termica', 'Dilatação térmica'], ['calorimetria', 'Calorimetria'], ['mudancas-de-estado', 'Mudanças de estado físico'], ['propagacao-do-calor', 'Propagação do calor'] ] },
    { id: 'termodinamica', titulo: 'Termodinâmica', descricao: 'Comportamento dos gases e trocas de energia.', conteudos: [
      ['gases-ideais', 'Gases ideais e equação de estado'], ['transformacoes-gasosas', 'Transformações gasosas'], ['primeira-lei', 'Primeira lei da termodinâmica'], ['segunda-lei', 'Segunda lei da termodinâmica'], ['maquinas-termicas', 'Máquinas térmicas e rendimento'] ] },
    { id: 'optica', titulo: 'Óptica', descricao: 'Propagação da luz, espelhos, lentes e instrumentos.', conteudos: [
      ['principios-da-optica', 'Princípios da óptica geométrica'], ['reflexao-e-espelhos-planos', 'Reflexão e espelhos planos'], ['espelhos-esfericos', 'Espelhos esféricos'], ['refracao', 'Refração da luz'], ['lentes', 'Lentes esféricas'], ['instrumentos-opticos', 'Instrumentos ópticos e visão'] ] },
    { id: 'ondulatoria', titulo: 'Ondulatória', descricao: 'Ondas, suas propriedades e o som.', conteudos: [
      ['conceitos-de-ondas', 'Conceitos e classificação das ondas'], ['velocidade-das-ondas', 'Velocidade, frequência e comprimento de onda'], ['fenomenos-ondulatorios', 'Fenômenos ondulatórios'], ['acustica', 'Acústica'], ['efeito-doppler', 'Efeito Doppler'] ] },
  ] },
  { id: '3-ano', titulo: '3ª série', numero: '3ª', descricao: 'Eletricidade, magnetismo e física moderna.', materias: [
    { id: 'eletrostatica', titulo: 'Eletrostática', descricao: 'Cargas elétricas, forças, campos e potenciais.', conteudos: [
      ['cargas-e-eletrizacao', 'Cargas elétricas e processos de eletrização'], ['lei-de-coulomb', 'Lei de Coulomb'], ['campo-eletrico', 'Campo elétrico'], ['potencial-eletrico', 'Potencial elétrico e diferença de potencial'], ['capacitores', 'Capacitores'] ] },
    { id: 'eletrodinamica', titulo: 'Eletrodinâmica', descricao: 'Corrente, resistência e circuitos elétricos.', conteudos: [
      ['corrente-eletrica', 'Corrente elétrica'], ['resistencia-e-leis-de-ohm', 'Resistência elétrica e leis de Ohm'], ['associacao-de-resistores', 'Associação de resistores'], ['potencia-e-energia-eletrica', 'Potência e energia elétrica'], ['geradores-e-receptores', 'Geradores e receptores'], ['circuitos-eletricos', 'Circuitos elétricos'] ] },
    { id: 'eletromagnetismo', titulo: 'Eletromagnetismo', descricao: 'Campos magnéticos, forças e indução.', conteudos: [
      ['imas-e-campo-magnetico', 'Ímãs e campo magnético'], ['campo-de-correntes', 'Campo magnético de correntes elétricas'], ['forca-magnetica', 'Força magnética'], ['inducao-eletromagnetica', 'Indução eletromagnética'], ['corrente-alternada', 'Corrente alternada e transformadores'] ] },
    { id: 'fisica-moderna', titulo: 'Física Moderna', descricao: 'Introdução às ideias da física do século XX.', conteudos: [
      ['relatividade', 'Introdução à relatividade'], ['efeito-fotoeletrico', 'Efeito fotoelétrico'], ['dualidade-onda-particula', 'Dualidade onda-partícula'], ['fisica-nuclear', 'Física nuclear e radioatividade'] ] },
  ] },
];
