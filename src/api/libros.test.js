import { http, HttpResponse } from 'msw';
import { getLibros } from './libros';
import { urlLibros } from './base';
import { server } from '../mocks/server';

test('el listado REST trae título, autor, ISBN, género y copias', async () => {
  const libros = await getLibros();
  const navidad = libros.find((libro) => libro.id === 'cuento-de-navidad');
  expect(libros.length).toBeGreaterThan(10);
  expect(navidad).toMatchObject({
    titulo: 'Cuento de Navidad',
    autor: 'Charles Dickens',
    isbn: '978-956-0001-01',
    genero: 'Novela',
    copias: 4,
    prestadas: 2,
  });
});

test('distingue un fallo de red, un error HTTP, un JSON inválido y un formato incorrecto', async () => {
  server.use(http.get(urlLibros(), () => HttpResponse.error()));
  await expect(getLibros()).rejects.toThrow('No pudimos conectar con el catálogo.');

  server.use(http.get(urlLibros(), () => new HttpResponse(null, { status: 500 })));
  await expect(getLibros()).rejects.toThrow('El catálogo respondió con un error.');

  server.use(http.get(urlLibros(), () => new HttpResponse('no-json', {
    headers: { 'Content-Type': 'application/json' },
  })));
  await expect(getLibros()).rejects.toThrow('El catálogo no envió JSON válido.');

  server.use(http.get(urlLibros(), () => HttpResponse.json([{ id: 'incompleto' }])));
  await expect(getLibros()).rejects.toThrow('El catálogo no tiene el formato esperado.');
});
