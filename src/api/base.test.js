import { basePublica, urlGraphql, urlLibros } from './base';

describe('rutas del mock', () => {
  const anterior = process.env.PUBLIC_URL;

  afterEach(() => {
    if (anterior === undefined) delete process.env.PUBLIC_URL;
    else process.env.PUBLIC_URL = anterior;
  });

  test('usa la carpeta de GitHub Pages y le quita la barra final', () => {
    process.env.PUBLIC_URL = '/lecturas-Sebastian-Tapia-PFY2202/';
    expect(basePublica()).toBe('/lecturas-Sebastian-Tapia-PFY2202');
    expect(urlLibros()).toBe('/lecturas-Sebastian-Tapia-PFY2202/api/libros');
    expect(urlGraphql()).toBe('/lecturas-Sebastian-Tapia-PFY2202/graphql');
  });

  test('respeta una carpeta sin barra final y un sitio en la raíz', () => {
    process.env.PUBLIC_URL = '/lecturas';
    expect(basePublica()).toBe('/lecturas');
    process.env.PUBLIC_URL = '';
    expect(basePublica()).toBe('');
    expect(urlLibros()).toBe('/api/libros');
  });
});
