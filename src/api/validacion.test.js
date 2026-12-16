import {
  esLibro,
  esListadoLibros,
  esListadoPrestamos,
  esPrestamo,
  esRespuestaPrestamos,
} from './validacion';

const libro = {
  id: 'quijote',
  titulo: 'Don Quijote de la Mancha',
  autor: 'Miguel de Cervantes',
  isbn: '978-956-0001-03',
  genero: 'Novela',
  copias: 2,
  prestadas: 0,
};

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

test('acepta un libro completo y rechaza copias imposibles', () => {
  expect(esLibro(libro)).toBe(true);
  expect(esLibro({ ...libro, genero: 'Cocina' })).toBe(false);
  expect(esLibro({ ...libro, prestadas: 3 })).toBe(false);
  expect(esLibro({ ...libro, titulo: '  ' })).toBe(false);
  expect(esLibro(null)).toBe(false);
  expect(esListadoLibros([libro])).toBe(true);
  expect(esListadoLibros([])).toBe(true);
  expect(esListadoLibros({ libros: [] })).toBe(false);
});

test('acepta un préstamo con lector, libro y fechas', () => {
  expect(esPrestamo(prestamo)).toBe(true);
  expect(esPrestamo({ ...prestamo, fechaDevolucion: 'mañana' })).toBe(false);
  expect(esPrestamo({ ...prestamo, usuario: { id: 'ana' } })).toBe(false);
  expect(esPrestamo({ ...prestamo, libro: { id: 'quijote' } })).toBe(false);
  expect(esListadoPrestamos({ prestamosActivos: [prestamo] })).toBe(true);
  expect(esListadoPrestamos(null)).toBe(false);
  expect(esRespuestaPrestamos({ data: { prestamosActivos: [prestamo] } })).toBe(true);
  expect(esRespuestaPrestamos({ errors: [{ message: 'falló' }] })).toBe(false);
  expect(esRespuestaPrestamos(null)).toBe(false);
});
