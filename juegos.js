// ÚNICO archivo que editas al agregar un juego. "id" = nombre de su carpeta.
// Si el juego usa imágenes o sonidos: archivos: ['img.png']
self.JUEGOS = [
  { id: 'rally', icono: '🏎️', nombre: 'Rally de terracería', desc: 'Esquiva, recoge gasolina y usa el turbo',
    records: { distancia: ['Distancia', 'm'] },
    logros: { turbo: 'Toma un turbo', m500: 'Recorre 500 m', m2000: 'Recorre 2000 m' } },
  { id: 'net', icono: '🔌', nombre: 'Red', desc: 'Gira las piezas y conecta todo',
    records: { t5: ['Fácil', 's'], t7: ['Medio', 's'], t9: ['Difícil', 's'] },
    logros: { g5: 'Completa la red fácil', g7: 'Completa la red media', g9: 'Completa la red difícil' } },
  { id: 'minigolf', icono: '⛳', nombre: 'Mini golf', desc: 'Juega 4 hoyos o crea los tuyos',
    records: { h1: ['Hoyo 1', 'golpes'], h2: ['Hoyo 2', 'golpes'], h3: ['Hoyo 3', 'golpes'], h4: ['Hoyo 4', 'golpes'] },
    logros: { uno: 'Hoyo en uno', todos: 'Completa los 4 hoyos' } },
];
