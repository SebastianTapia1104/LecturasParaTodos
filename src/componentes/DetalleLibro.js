import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { prestamosDeLibro, textoCopias, textoFecha } from '../formato';
import { useBiblioteca } from '../hooks/useBiblioteca';
import { cargarLibros } from '../store/librosSlice';
import { cargarPrestamos } from '../store/prestamosSlice';
import { Aviso, Cargando } from './Estados';
import { Portada } from './Portada';

export function DetalleLibro() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { libros, prestamos } = useBiblioteca();
  const libro = libros.items.find((item) => item.id === id);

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
  if (!libro) {
    return (
      <Aviso
        titulo="Este libro no está en el catálogo"
        texto="Revisa el enlace o vuelve al estante."
      />
    );
  }

  const activos = prestamos.estado === 'listo' ? prestamosDeLibro(prestamos.items, libro.id) : [];

  return (
    <article>
      <Link to="/" className="text-sm font-bold text-baya">Volver al catálogo</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-[240px_1fr]">
        <Portada libro={libro} compacta />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-baya">{libro.genero}</p>
          <h1 className="mt-2 font-serif text-4xl text-pino">{libro.titulo}</h1>
          <p className="mt-2 text-lg text-stone-600">{libro.autor}</p>
          <p className="mt-3 font-mono text-sm text-stone-500">ISBN {libro.isbn}</p>
          <p className="mt-4 text-lg font-bold">{textoCopias(libro)}</p>
          {libro.copias - libro.prestadas === 0 && (
            <p className="mt-2 w-fit rounded-full bg-baya/10 px-3 py-1 text-sm font-bold text-baya">
              Sin copias ahora
            </p>
          )}
        </div>
      </div>
      <section className="mt-10" aria-labelledby="prestamos-libro">
        <h2 id="prestamos-libro" className="font-serif text-2xl text-pino">Copias en préstamo</h2>
        {prestamos.estado === 'cargando' || prestamos.estado === 'inicial' ? (
          <Cargando texto="Cargando préstamos..." />
        ) : null}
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
        {prestamos.estado === 'listo' && activos.length === 0 && (
          <p className="mt-3 text-stone-600">Nadie tiene una copia en este momento.</p>
        )}
        {prestamos.estado === 'listo' && activos.length > 0 && (
          <ul className="mt-4 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
            {activos.map((prestamo) => (
              <li key={prestamo.id} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <Link to={`/lectores/${prestamo.usuario.id}`} className="font-bold text-pino">
                  {prestamo.usuario.nombre}
                </Link>
                <p className="text-sm text-stone-600">
                  Prestado el {textoFecha(prestamo.fechaPrestamo)}
                  {' · '}
                  Devolución el {textoFecha(prestamo.fechaDevolucion)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
