import { http, HttpResponse } from 'msw';
import { urlGraphql } from '../api/base';
import { server } from '../mocks/server';
import { fetchGraphqlValidado } from './cliente';

const prestamo = {
  id: 'p1',
  fechaPrestamo: '2026-12-01',
  fechaDevolucion: '2026-12-22',
  usuario: { id: 'ana', nombre: 'Ana Salazar' },
  libro: {
    id: 'quijote',
    titulo: 'Don Quijote de la Mancha',
    autor: 'Miguel de Cervantes',
    isbn: '978-956-0001-03',
  },
};

async function consultar(respuesta) {
  server.use(http.post(urlGraphql(), () => respuesta));
  const resultado = await fetchGraphqlValidado(urlGraphql(), { method: 'POST', body: '{}' });
  return resultado.json();
}

test('deja pasar préstamos válidos y un error GraphQL sin datos', async () => {
  const valido = await consultar(HttpResponse.json({ data: { prestamosActivos: [prestamo] } }));
  expect(valido.data.prestamosActivos[0].usuario.nombre).toBe('Ana Salazar');

  const fallo = await consultar(HttpResponse.json({ errors: [{ message: 'falló el detalle' }] }));
  expect(fallo.errors[0].message).toBe('falló el detalle');
});

test('convierte una respuesta ilegible o incompleta en un error GraphQL', async () => {
  const texto = await consultar(new HttpResponse('hola', { headers: { 'Content-Type': 'text/plain' } }));
  expect(texto.errors[0].message).toMatch(/no es JSON/);

  const roto = await consultar(new HttpResponse('no-json', { headers: { 'Content-Type': 'application/json' } }));
  expect(roto.errors[0].message).toMatch(/no contiene JSON válido/);

  const forma = await consultar(HttpResponse.json({ data: { prestamosActivos: [{ id: 'x' }] } }));
  expect(forma.errors[0].message).toMatch(/formato esperado/);
});
