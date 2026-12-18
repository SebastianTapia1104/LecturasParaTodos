import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { GENEROS, paginaGenero, prestamosDeLibro, textoCopias, textoLectores } from '../formato';
import { useBiblioteca } from '../hooks/useBiblioteca';
import { cargarLibros } from '../store/librosSlice';
import { cargarPrestamos } from '../store/prestamosSlice';
import { elegirGenero, elegirPagina, escribirBusquedaLibros } from '../store/filtroSlice';
import { Busqueda } from './Busqueda';
import { Aviso, Cargando } from './Estados';
import { Portada } from './Portada';

function lectoresDe(libroId, prestamos) {
  if (prestamos.estado === 'error') return 'No pudimos consultar los préstamos.';
  if (prestamos.estado !== 'listo') return 'Cargando préstamos...';
  return textoLectores(prestamosDeLibro(prestamos.items, libroId));
}

export function Catalogo() {
  const dispatch = useDispatch();
  const { libros, prestamos, genero, busquedaLibros, paginas } = useBiblioteca();

  if (libros.estado === 'inicial' || libros.estado === 'cargando') {
    return <Cargando texto="Cargando el catálogo..." />;
  }
  if (libros.estado === 'error') {
    return (
      <Aviso
        titulo="No pudimos abrir el catálogo"
        texto={libros.error}
        accion="Reintentar"
        onAccion={() => dispatch(cargarLibros())}
      />
    );
  }

  const consulta = busquedaLibros;
  const generos = genero === 'Todos' ? GENEROS : [genero];
  const estantes = generos
    .map((nombre) => ({
      nombre,
      ...paginaGenero(libros.items, nombre, consulta, paginas[nombre]),
    }))
    .filter((estante) => estante.total > 0);
  const lectores = prestamos.estado === 'listo'
    ? new Set(prestamos.items.map((prestamo) => prestamo.usuario.id)).size
    : null;

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-baya">Biblioteca de diciembre</p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl text-pino md:text-5xl">
        Libros para leer estas fiestas
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-stone-600">
        Elige un género, mira cuántas copias quedan y quién se llevó un ejemplar.
        Cada estante muestra diez títulos por página. Si hay más, puedes pasar a la siguiente.
      </p>
      <p className="mt-4 text-sm font-semibold text-pino">
        {libros.items.length} libros en la colección
        {lectores !== null && ` · ${lectores} lectores con un préstamo activo`}
      </p>
      {prestamos.estado === 'error' && (
        <div className="mt-4">
          <Aviso
            titulo="No pudimos consultar los préstamos"
            texto={prestamos.error}
            accion="Reintentar"
            onAccion={() => dispatch(cargarPrestamos())}
          />
        </div>
      )}
      <Busqueda
        etiqueta="Buscar un libro por nombre"
        valor={busquedaLibros}
        onChange={(texto) => dispatch(escribirBusquedaLibros(texto))}
      />
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
        {['Todos', ...GENEROS].map((opcion) => (
          <button
            key={opcion}
            type="button"
            aria-pressed={genero === opcion}
            className={`rounded-full px-4 py-2 text-sm font-bold ${genero === opcion ? 'bg-baya text-white' : 'border border-stone-300 bg-white text-tinta'}`}
            onClick={() => dispatch(elegirGenero(opcion))}
          >
            {opcion}
          </button>
        ))}
      </div>
      {!estantes.length && (
        <p className="mt-10 text-lg text-stone-600">
          Ningún libro coincide con «{consulta.trim()}».
        </p>
      )}
      <div className="mt-10 space-y-12">
        {estantes.map(({ nombre, total, paginas: totalPaginas, actual, visibles }) => (
            <section key={nombre} aria-labelledby={`genero-${nombre}`}>
              <div className="mb-4 flex items-end justify-between gap-4">
                <h2 id={`genero-${nombre}`} className="font-serif text-3xl text-pino">{nombre}</h2>
                <p className="text-sm text-stone-500">{visibles.length} de {total} libros</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                {visibles.map((libro) => (
                  <li key={libro.id}>
                    <article className="h-full overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                      <Link to={`/libros/${libro.id}`} className="flex h-full flex-col">
                        <Portada libro={libro} />
                        <div className="flex flex-1 flex-col p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-baya">{libro.genero}</p>
                          <h3 className="mt-1 font-serif text-xl leading-snug text-pino">{libro.titulo}</h3>
                          <p className="text-sm text-stone-600">{libro.autor}</p>
                          <p className="mt-2 font-mono text-xs tracking-wide text-stone-500">ISBN {libro.isbn}</p>
                          <p className="mt-3 text-sm font-bold text-tinta">{textoCopias(libro)}</p>
                          {libro.copias - libro.prestadas === 0 && (
                            <p className="mt-2 w-fit rounded-full bg-baya/10 px-2 py-1 text-xs font-bold text-baya">
                              Sin copias ahora
                            </p>
                          )}
                          <p className="mt-3 text-sm text-stone-700">
                            <span className="font-bold">En préstamo: </span>
                            {lectoresDe(libro.id, prestamos)}
                          </p>
                        </div>
                      </Link>
                    </article>
                  </li>
                ))}
              </ul>
              {totalPaginas > 1 && (
                <nav className="mt-4 flex items-center justify-between gap-3" aria-label={`Páginas de ${nombre}`}>
                  <button
                    type="button"
                    aria-label={`Anterior en ${nombre}`}
                    disabled={actual === 1}
                    onClick={() => dispatch(elegirPagina({ genero: nombre, pagina: actual - 1 }))}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-tinta disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Anterior
                  </button>
                  <p className="text-sm font-semibold text-pino">Página {actual} de {totalPaginas}</p>
                  <button
                    type="button"
                    aria-label={`Siguiente en ${nombre}`}
                    disabled={actual === totalPaginas}
                    onClick={() => dispatch(elegirPagina({ genero: nombre, pagina: actual + 1 }))}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-tinta disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Siguiente
                  </button>
                </nav>
              )}
            </section>
        ))}
      </div>
    </div>
  );
}
