import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { agruparPorUsuario, lectoresVisibles, textoFecha } from '../formato';
import { useBiblioteca } from '../hooks/useBiblioteca';
import { escribirBusquedaLectores } from '../store/filtroSlice';
import { cargarPrestamos } from '../store/prestamosSlice';
import { Busqueda } from './Busqueda';
import { Aviso, Cargando } from './Estados';

function TarjetaLector({ grupo }) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="font-serif text-2xl text-pino">
        <Link to={`/lectores/${grupo.usuario.id}`}>{grupo.usuario.nombre}</Link>
      </h2>
      <p className="mt-1 text-sm text-stone-500">
        {grupo.prestamos.length === 1 ? '1 libro en préstamo' : `${grupo.prestamos.length} libros en préstamo`}
      </p>
      <ul className="mt-4 space-y-3">
        {grupo.prestamos.map((prestamo) => (
          <li key={prestamo.id} className="border-t border-stone-100 pt-3">
            <Link to={`/libros/${prestamo.libro.id}`} className="font-bold text-tinta">
              {prestamo.libro.titulo}
            </Link>
            <p className="text-sm text-stone-600">{prestamo.libro.autor}</p>
            <p className="font-mono text-xs text-stone-500">ISBN {prestamo.libro.isbn}</p>
            <p className="mt-1 text-sm text-stone-600">
              Prestado el {textoFecha(prestamo.fechaPrestamo)}
              {' · '}
              Devolución el {textoFecha(prestamo.fechaDevolucion)}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Lectores() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { prestamos, busquedaLectores } = useBiblioteca();

  if (prestamos.estado === 'inicial' || prestamos.estado === 'cargando') {
    return <Cargando texto="Cargando los lectores..." />;
  }
  if (prestamos.estado === 'error') {
    return (
      <Aviso
        titulo="No pudimos consultar los préstamos"
        texto={prestamos.error}
        accion="Reintentar"
        onAccion={() => dispatch(cargarPrestamos())}
      />
    );
  }

  const grupos = agruparPorUsuario(prestamos.items);
  const visibles = id
    ? grupos.filter((grupo) => grupo.usuario.id === id)
    : lectoresVisibles(grupos, busquedaLectores);

  if (id && !visibles.length) {
    return (
      <Aviso
        titulo="Este lector no tiene préstamos activos"
        texto="Puede que ya haya devuelto los libros, o que el enlace no corresponda."
      />
    );
  }

  return (
    <div>
      {id && <Link to="/lectores" className="text-sm font-bold text-baya">Ver todos los lectores</Link>}
      <h1 className="mt-2 font-serif text-4xl text-pino">
        {id ? visibles[0].usuario.nombre : 'Lectores y préstamos'}
      </h1>
      <p className="mt-3 max-w-2xl text-stone-600">
        Cada ficha reúne el nombre del lector y los libros que tiene ahora: título, autor, ISBN y las fechas del préstamo.
      </p>
      {!id && (
        <Busqueda
          etiqueta="Buscar un lector por nombre"
          valor={busquedaLectores}
          onChange={(texto) => dispatch(escribirBusquedaLectores(texto))}
        />
      )}
      {!id && !visibles.length && (
        <p className="mt-10 text-lg text-stone-600">
          Ningún lector coincide con «{busquedaLectores.trim()}».
        </p>
      )}
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibles.map((grupo) => <TarjetaLector key={grupo.usuario.id} grupo={grupo} />)}
      </div>
    </div>
  );
}
