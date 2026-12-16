// Create React App rellena PUBLIC_URL con la carpeta del sitio cuando
// package.json tiene homepage. En local y en GitHub Pages es la misma carpeta.

export function basePublica() {
  const publico = process.env.PUBLIC_URL || '';
  return publico.endsWith('/') ? publico.slice(0, -1) : publico;
}

export function urlLibros() {
  return `${basePublica()}/api/libros`;
}

export function urlGraphql() {
  return `${basePublica()}/graphql`;
}
