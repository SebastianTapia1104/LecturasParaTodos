const fs = require('fs');

// GitHub Pages no tiene el historial del enrutador.
// Copiar index.html como 404.html hace que una recarga en /lectores siga abriendo la página.
fs.copyFileSync('build/index.html', 'build/404.html');
