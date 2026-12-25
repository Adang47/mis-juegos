# Cambios en tus juegos (una sola vez)

## rally/index.html
1. Justo antes de `<script>` pega:
   <script src="../juegos.js"></script><script src="../comun.js"></script>
2. Busca `n.got=1;boost=4` y cámbialo por:
   n.got=1;boost=4;Juego.logro('rally','turbo')
3. Busca `const m=Math.floor(dist/10);` y pega justo después:
   Juego.record('rally','distancia',m);if(m>=500)Juego.logro('rally','m500');if(m>=2000)Juego.logro('rally','m2000');
4. Antes de `</style>` pega (celular horizontal):
   @media (orientation:landscape) and (max-height:500px){body{max-width:none}nav button{height:52px}header{padding:4px 14px}h1{font-size:1.3rem}#menu{gap:6px;padding:6px}}

## net/index.html
1. Justo antes de `<script>` pega las mismas dos etiquetas del paso 1 de arriba.
2. Busca `rot=Array(n*n).fill(0);` y pega justo antes:
   window.t0=Date.now();
3. Busca `done=s.size==n*n;` y pega justo después:
   if(done){Juego.record('net','t'+n,Math.round((Date.now()-t0)/1000),true);Juego.logro('net','g'+n)}
4. Antes de `</style>` pega (el tablero cabe en pantallas bajas):
   #tab{width:100%;max-width:max(280px,calc(100dvh - 200px));margin-inline:auto}

# Agregar un juego
1. Copia la carpeta `plantilla` con otro nombre y programa tu juego.
2. Agrega su bloque en `juegos.js`. No toques `index.html` ni `sw.js`.
