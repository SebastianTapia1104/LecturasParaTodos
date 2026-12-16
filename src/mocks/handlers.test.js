import { listarLibros, listarPrestamos } from './datos';
import { esperar } from './handlers';

test('las copias prestadas coinciden con los préstamos activos', () => {
  const prestamos = listarPrestamos();
  listarLibros().forEach((libro) => {
    const activos = prestamos.filter((prestamo) => prestamo.libro.id === libro.id);
    expect(activos).toHaveLength(libro.prestadas);
  });
  expect(prestamos[0]).toMatchObject({
    usuario: { nombre: 'Ana Salazar' },
    libro: { titulo: 'Cuento de Navidad', isbn: '978-956-0001-01' },
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-22',
  });
});

test('fuera de las pruebas la respuesta espera un momento', async () => {
  const anterior = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  const inicio = Date.now();
  await esperar(40);
  process.env.NODE_ENV = anterior;
  expect(Date.now() - inicio).toBeGreaterThanOrEqual(30);
});
