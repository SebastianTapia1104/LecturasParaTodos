import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { getPrestamos } from './prestamos';

test('GraphQL trae el lector, el libro, el ISBN y las fechas', async () => {
  const prestamos = await getPrestamos();
  const ana = prestamos.find((prestamo) => prestamo.id === 'p1');
  expect(ana).toMatchObject({
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-22',
    usuario: { nombre: 'Ana Salazar' },
    libro: { titulo: 'Cuento de Navidad', autor: 'Charles Dickens', isbn: '978-956-0001-01' },
  });
});

test('un error de GraphQL se cuenta como fallo de préstamos', async () => {
  server.use(graphql.query('PrestamosActivos', () => HttpResponse.json({
    errors: [{ message: 'El servicio de préstamos no responde.' }],
  })));
  await expect(getPrestamos()).rejects.toThrow(/préstamos/);
});
