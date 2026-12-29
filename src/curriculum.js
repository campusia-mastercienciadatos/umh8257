/* ══ Currículo de la 8257 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8257', modulos: [{id: 'A', c: '#A1222B'}, {id: 'B', c: '#1F5673'}, {id: 'C', c: '#0E7C66'}]};
const RA = raDe([
  ['Os estudantes conhecerão ferramentas para a análise visual de dados.', _('Usar histogramas, cajas y nubes de puntos para descubrir qué hay en los datos.', 'Use histograms, box plots and scatter plots to find out what is in the data.', 'Usar histogramas, caixas e nuvens de pontos para descobrir o que há nos dados.')],
  ['Os estudantes sintetizarão a informação através de representações gráficas.', _('Elegir el gráfico que responde a una pregunta y dejar solo lo necesario.', 'Choose the chart that answers a question and keep only what is needed.', 'Escolher o gráfico que responde a uma pergunta e deixar só o necessário.')],
  ['Os estudantes conhecerão gráficos básicos e avançados.', _('Distinguir para qué sirve y qué esconde cada tipo de gráfico.', 'Tell what each type of chart is for and what it hides.', 'Distinguir para que serve e o que esconde cada tipo de gráfico.')],
  ['Os estudantes representarão gráficos básicos e avançados, e formatá-los-ão no software R.', _('Leer y completar el código de ggplot2 de cada gráfico.', 'Read and complete the ggplot2 code of each chart.', 'Ler e completar o código de ggplot2 de cada gráfico.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA3', 'RA4'], t: _('Gráficos por capas', 'Layered charts', 'Gráficos por camadas')},
  {id: 'A2', mod: 'A', ra: ['RA1', 'RA3'], t: _('Histogramas', 'Histograms', 'Histogramas')},
  {id: 'A3', mod: 'A', ra: ['RA1', 'RA3'], t: _('Diagramas de caja', 'Box plots', 'Diagramas de caixa')},
  {id: 'B1', mod: 'B', ra: ['RA2'], t: _('Percepción', 'Perception', 'Perceção')},
  {id: 'B2', mod: 'B', ra: ['RA2', 'RA4'], t: _('Color', 'Colour', 'Cor')},
  {id: 'B3', mod: 'B', ra: ['RA2', 'RA4'], t: _('Formato y mensaje', 'Formatting and message', 'Formato e mensagem')},
  {id: 'C1', mod: 'C', ra: ['RA1', 'RA4'], t: _('Escalas logarítmicas', 'Logarithmic scales', 'Escalas logarítmicas')},
  {id: 'C2', mod: 'C', ra: ['RA1', 'RA3', 'RA4'], t: _('Muchos datos y facetas', 'Large data and facets', 'Muitos dados e facetas')}
];
const MISIONES = [
  {id: 'capas', hub: _('Capas', 'Layers', 'Camadas'), ico: 'layers', c: '#A1222B', temas: ['A1'], t: _('Monta tu gráfico', 'Build your chart', 'Monte o seu gráfico'), d: _('Elige variables y geometría, y mira el código que sale.', 'Choose variables and geometry, and see the resulting code.', 'Escolha variáveis e geometria, e veja o código que sai.')},
  {id: 'histo', hub: _('Histograma', 'Histogram', 'Histograma'), ico: 'chart', c: '#B5452B', temas: ['A2'], t: _('Una montaña o dos', 'One mountain or two', 'Uma montanha ou duas'), d: _('Cambia la anchura de las barras y cambia la historia.', 'Change the bar width and the story changes.', 'Mude a largura das barras e muda a história.')},
  {id: 'caja', hub: _('Cajas', 'Boxes', 'Caixas'), ico: 'archive', c: '#8A5A00', temas: ['A3'], t: _('Lo que la caja se calla', 'What the box keeps quiet', 'O que a caixa cala'), d: _('Mueve nueve datos y mira qué nota la caja y qué no.', 'Move nine data points and see what the box notices and what it does not.', 'Mova nove dados e veja o que a caixa nota e o que não.')},
  {id: 'ojo', hub: _('Ojo', 'Eye', 'Olho'), ico: 'eye', c: '#1F5673', temas: ['B1'], t: _('Mide tu ojo', 'Measure your eye', 'Meça o seu olho'), d: _('Estima proporciones con barras, sectores y círculos.', 'Estimate proportions with bars, slices and circles.', 'Estime proporções com barras, setores e círculos.')},
  {id: 'color', hub: _('Color', 'Colour', 'Cor'), ico: 'sun', c: '#6A4C93', temas: ['B2'], t: _('Colores que todos vean', 'Colours everyone can see', 'Cores que todos vejam'), d: _('Prueba paletas y míralas como las vería otra persona.', 'Try palettes and look at them as another person would.', 'Teste paletas e olhe para elas como as veria outra pessoa.')},
  {id: 'foco', hub: _('Mensaje', 'Message', 'Mensagem'), ico: 'target', c: '#454A5C', temas: ['B3'], t: _('Quita hasta que se entienda', 'Remove until it is clear', 'Tire até que se entenda'), d: _('Limpia un gráfico recargado y dirige la mirada.', 'Clean an overloaded chart and guide the eye.', 'Limpe um gráfico sobrecarregado e dirija o olhar.')},
  {id: 'logar', hub: _('Escalas', 'Scales', 'Escalas'), ico: 'scale', c: '#0E7C66', temas: ['C1'], t: _('Sumar o multiplicar', 'Adding or multiplying', 'Somar ou multiplicar'), d: _('Compara dos crecimientos en escala normal y logarítmica.', 'Compare two kinds of growth on a normal and a logarithmic scale.', 'Compare dois crescimentos em escala normal e logarítmica.')},
  {id: 'tapado', hub: _('Nubes', 'Clouds', 'Nuvens'), ico: 'grid', c: '#A1572B', temas: ['C2'], t: _('Hay un grupo escondido', 'There is a hidden group', 'Há um grupo escondido'), d: _('Encuentra lo que tapan miles de puntos.', 'Find what thousands of points cover up.', 'Encontre o que tapam milhares de pontos.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Cleveland, W. S. & McGill, R. (1984). Graphical perception. Journal of the American Statistical Association, 79(387), 531–554.', doi: '10.1080/01621459.1984.10478080'},
  {txt: 'Wickham, H. (2010). A layered grammar of graphics. Journal of Computational and Graphical Statistics, 19(1), 3–28.', doi: '10.1198/jcgs.2009.07098'},
  {txt: 'Crameri, F., Shephard, G. E. & Heron, P. J. (2020). The misuse of colour in science communication. Nature Communications, 11, 5444.', doi: '10.1038/s41467-020-19160-7'},
  {txt: 'Machado, G. M., Oliveira, M. M. & Fernandes, L. A. F. (2009). A physiologically-based model for simulation of color vision deficiency. IEEE TVCG, 15(6), 1291–1298.', doi: '10.1109/TVCG.2009.113'},
  {txt: 'Rougier, N. P., Droettboom, M. & Bourne, P. E. (2014). Ten simple rules for better figures. PLOS Computational Biology, 10(9), e1003833.', doi: '10.1371/journal.pcbi.1003833'},
  {txt: 'Matejka, J. & Fitzmaurice, G. (2017). Same stats, different graphs. Proceedings of CHI 2017, 1290–1294.', doi: '10.1145/3025453.3025912'}];
