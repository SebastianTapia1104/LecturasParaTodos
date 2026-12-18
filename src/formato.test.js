import {
  agruparPorUsuario,
  coincideNombre,
  disponiblesDe,
  lectoresVisibles,
  librosVisibles,
  paginaGenero,
  LIMITE_POR_GENERO,
  prestamosDeLibro,
  resumenGenero,
  textoCopias,
  textoFecha,
  textoLectores,
} from './formato';

const libros = [
  { id: 'a', genero: 'Novela', titulo: 'A' },
  { id: 'b', genero: 'Cuento', titulo: 'B' },
  ...Array.from({ length: 12 }, (_, indice) => ({
    id: `n${indice}`,
    genero: 'Novela',
    titulo: `Novela ${indice}`,
  })),
];

test('formatea fechas, copias y lectores', () => {
  expect(textoFecha('2026-12-01')).toBe('1 dic 2026');
  expect(textoFecha('navidad')).toBe('Fecha desconocida');
  expect(textoFecha(null)).toBe('Fecha desconocida');
  expect(disponiblesDe({ copias: 4, prestadas: 2 })).toBe(2);
  expect(textoCopias({ copias: 2, prestadas: 1 })).toBe('1 prestada · 1 disponible');
  expect(textoCopias({ copias: 2, prestadas: 2 })).toBe('2 prestadas · 0 disponibles');
  expect(textoLectores([])).toBe('Nadie tiene una copia en este momento.');
  expect(textoLectores([{ usuario: { nombre: 'Ana' } }])).toBe('Ana');
  expect(textoLectores([
    { usuario: { nombre: 'Ana' } },
    { usuario: { nombre: 'Bruno' } },
  ])).toBe('Ana y Bruno');
  expect(textoLectores([
    { usuario: { nombre: 'Ana' } },
    { usuario: { nombre: 'Bruno' } },
    { usuario: { nombre: 'Camila' } },
  ])).toBe('Ana, Bruno y 1 más');
});

test('muestra como máximo diez libros de cada género', () => {
  const todos = librosVisibles(libros, 'Todos');
  const novelas = todos.filter((libro) => libro.genero === 'Novela');
  expect(LIMITE_POR_GENERO).toBe(10);
  expect(novelas).toHaveLength(10);
  expect(todos.some((libro) => libro.genero === 'Cuento')).toBe(true);
  expect(librosVisibles(libros, 'Novela')).toHaveLength(10);
  expect(librosVisibles(libros, 'Poesía')).toEqual([]);
  expect(resumenGenero(libros, 'Novela')).toEqual({ total: 13, visibles: 10 });
});

test('la segunda página de un género muestra los libros que no caben en la primera', () => {
  const coleccion = Array.from({ length: 12 }, (_, indice) => ({
    id: `n${indice}`,
    genero: 'Novela',
    titulo: `Novela ${indice}`,
  }));
  const primera = paginaGenero(coleccion, 'Novela', '', 1);
  const segunda = paginaGenero(coleccion, 'Novela', '', 2);
  expect(primera.visibles).toHaveLength(10);
  expect(primera.paginas).toBe(2);
  expect(segunda.visibles.map((libro) => libro.id)).toEqual(['n10', 'n11']);
  expect(paginaGenero(coleccion, 'Novela', '', 9).actual).toBe(2);
});

test('la búsqueda compara el nombre sin mirar mayúsculas ni acentos', () => {
  const coleccion = [
    { id: '1', genero: 'Poesía', titulo: 'Antología de Navidad' },
    { id: '2', genero: 'Novela', titulo: 'Rayuela' },
  ];
  expect(coincideNombre('Poesía', ' poesia ')).toBe(true);
  expect(coincideNombre('Rayuela', '')).toBe(true);
  expect(librosVisibles(coleccion, 'Todos', 'NAVIDAD').map((libro) => libro.id)).toEqual(['1']);
  expect(resumenGenero(coleccion, 'Poesía', 'navidad')).toEqual({ total: 1, visibles: 1 });
  expect(lectoresVisibles([
    { usuario: { id: 'a', nombre: 'Ana Salazar' } },
    { usuario: { id: 'b', nombre: 'Bruno Peña' } },
  ], 'pena').map((grupo) => grupo.usuario.id)).toEqual(['b']);
});

test('agrupa los préstamos por lector', () => {
  const prestamos = [
    { id: '1', usuario: { id: 'bruno', nombre: 'Bruno' }, libro: { id: 'a' } },
    { id: '2', usuario: { id: 'ana', nombre: 'Ana' }, libro: { id: 'b' } },
    { id: '3', usuario: { id: 'ana', nombre: 'Ana' }, libro: { id: 'a' } },
  ];
  const grupos = agruparPorUsuario(prestamos);
  expect(grupos.map((grupo) => grupo.usuario.nombre)).toEqual(['Ana', 'Bruno']);
  expect(grupos[0].prestamos).toHaveLength(2);
  expect(prestamosDeLibro(prestamos, 'a').map((item) => item.id)).toEqual(['1', '3']);
});
