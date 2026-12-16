const usuarios = {
  ana: { id: 'ana', nombre: 'Ana Salazar' },
  bruno: { id: 'bruno', nombre: 'Bruno Peña' },
  camila: { id: 'camila', nombre: 'Camila Rojas' },
  diego: { id: 'diego', nombre: 'Diego Muñoz' },
  elena: { id: 'elena', nombre: 'Elena Vargas' },
  felipe: { id: 'felipe', nombre: 'Felipe Soto' },
};

function libro(id, titulo, autor, isbn, genero, copias, prestadas, navidad = false) {
  return { id, titulo, autor, isbn, genero, copias, prestadas, navidad };
}

const catalogo = [
  libro('cuento-de-navidad', 'Cuento de Navidad', 'Charles Dickens', '978-956-0001-01', 'Novela', 4, 2, true),
  libro('orgullo', 'Orgullo y prejuicio', 'Jane Austen', '978-956-0001-02', 'Novela', 3, 1),
  libro('quijote', 'Don Quijote de la Mancha', 'Miguel de Cervantes', '978-956-0001-03', 'Novela', 2, 0),
  libro('crimen', 'Crimen y castigo', 'Fiódor Dostoievski', '978-956-0001-04', 'Novela', 2, 2),
  libro('jane-eyre', 'Jane Eyre', 'Charlotte Brontë', '978-956-0001-05', 'Novela', 3, 1),
  libro('colera', 'El amor en los tiempos del cólera', 'Gabriel García Márquez', '978-956-0001-06', 'Novela', 2, 0),
  libro('miserables', 'Los miserables', 'Victor Hugo', '978-956-0001-07', 'Novela', 4, 1),
  libro('frankenstein', 'Frankenstein', 'Mary Shelley', '978-956-0001-08', 'Novela', 2, 1),
  libro('espiritus', 'La casa de los espíritus', 'Isabel Allende', '978-956-0001-09', 'Novela', 3, 0),
  libro('rayuela', 'Rayuela', 'Julio Cortázar', '978-956-0001-10', 'Novela', 2, 1),
  libro('novela-once', 'La estantería del fondo once', 'Autora de depósito', '978-956-0001-11', 'Novela', 1, 0),
  libro('novela-doce', 'La estantería del fondo doce', 'Autor de depósito', '978-956-0001-12', 'Novela', 1, 0),
  libro('cascanueces', 'El cascanueces', 'E. T. A. Hoffmann', '978-956-0002-01', 'Cuento', 3, 1, true),
  libro('principito', 'El principito', 'Antoine de Saint-Exupéry', '978-956-0002-02', 'Cuento', 5, 2),
  libro('andersen', 'Cuentos de Navidad', 'Hans Christian Andersen', '978-956-0002-03', 'Cuento', 2, 0, true),
  libro('bestiario', 'Bestiario', 'Julio Cortázar', '978-956-0002-04', 'Cuento', 2, 1),
  libro('regalo', 'El regalo bajo el árbol', 'Marta Olivares', '978-956-0003-01', 'Infantil', 4, 2, true),
  libro('matilda', 'Matilda', 'Roald Dahl', '978-956-0003-02', 'Infantil', 3, 0),
  libro('charlie', 'Charlie y la fábrica de chocolate', 'Roald Dahl', '978-956-0003-03', 'Infantil', 2, 1),
  libro('grufalo', 'El grúfalo', 'Julia Donaldson', '978-956-0003-04', 'Infantil', 3, 0),
  libro('neruda', 'Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', '978-956-0004-01', 'Poesía', 2, 1),
  libro('antologia', 'Antología de Navidad', 'Varios autores', '978-956-0004-02', 'Poesía', 2, 0, true),
  libro('whitman', 'Hojas de hierba', 'Walt Whitman', '978-956-0004-03', 'Poesía', 1, 0),
  libro('dune', 'Dune', 'Frank Herbert', '978-956-0005-01', 'Ciencia ficción', 3, 1),
  libro('fundacion', 'Fundación', 'Isaac Asimov', '978-956-0005-02', 'Ciencia ficción', 2, 0),
  libro('neuromante', 'Neuromante', 'William Gibson', '978-956-0005-03', 'Ciencia ficción', 2, 1),
];

const bases = [
  ['p1', 'ana', 'cuento-de-navidad', '2026-12-01', '2026-12-22'],
  ['p2', 'bruno', 'cuento-de-navidad', '2026-12-05', '2026-12-26'],
  ['p3', 'camila', 'orgullo', '2026-12-02', '2026-12-20'],
  ['p4', 'diego', 'crimen', '2026-12-03', '2026-12-18'],
  ['p5', 'elena', 'crimen', '2026-12-04', '2026-12-19'],
  ['p6', 'felipe', 'jane-eyre', '2026-12-06', '2026-12-27'],
  ['p7', 'ana', 'miserables', '2026-12-07', '2026-12-28'],
  ['p8', 'bruno', 'frankenstein', '2026-12-08', '2026-12-29'],
  ['p9', 'camila', 'rayuela', '2026-12-09', '2027-01-05'],
  ['p10', 'diego', 'cascanueces', '2026-12-02', '2026-12-23'],
  ['p11', 'elena', 'principito', '2026-12-01', '2026-12-21'],
  ['p12', 'felipe', 'principito', '2026-12-10', '2026-12-30'],
  ['p13', 'ana', 'bestiario', '2026-12-11', '2026-12-31'],
  ['p14', 'bruno', 'regalo', '2026-12-04', '2026-12-24'],
  ['p15', 'camila', 'regalo', '2026-12-06', '2026-12-26'],
  ['p16', 'diego', 'charlie', '2026-12-08', '2026-12-22'],
  ['p17', 'elena', 'neruda', '2026-12-03', '2026-12-17'],
  ['p18', 'felipe', 'dune', '2026-12-09', '2026-12-30'],
  ['p19', 'ana', 'neuromante', '2026-12-12', '2027-01-02'],
];

function armarPrestamo([id, usuarioId, libroId, fechaPrestamo, fechaDevolucion]) {
  const item = catalogo.find((libro) => libro.id === libroId);
  return {
    id,
    fechaPrestamo,
    fechaDevolucion,
    usuario: { ...usuarios[usuarioId] },
    libro: {
      id: item.id,
      titulo: item.titulo,
      autor: item.autor,
      isbn: item.isbn,
    },
  };
}

const prestamos = bases.map(armarPrestamo);

export function listarLibros() {
  return catalogo.map((item) => ({ ...item }));
}

export function listarPrestamos() {
  return prestamos.map((item) => ({
    ...item,
    usuario: { ...item.usuario },
    libro: { ...item.libro },
  }));
}

export function reiniciarDatos() {
  // El catálogo de la biblioteca es fijo: la página solo consulta.
}
