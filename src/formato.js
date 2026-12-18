export const GENEROS = ['Novela', 'Cuento', 'Infantil', 'Poesía', 'Ciencia ficción'];
export const LIMITE_POR_GENERO = 10;

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function textoFecha(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'Fecha desconocida';
  const [anio, mes, dia] = iso.split('-');
  return `${Number(dia)} ${MESES[Number(mes) - 1]} ${anio}`;
}

export function disponiblesDe(libro) {
  return libro.copias - libro.prestadas;
}

export function textoCopias(libro) {
  const disponibles = disponiblesDe(libro);
  const prestadas = libro.prestadas === 1 ? '1 prestada' : `${libro.prestadas} prestadas`;
  const textoDisponibles = disponibles === 1 ? '1 disponible' : `${disponibles} disponibles`;
  return `${prestadas} · ${textoDisponibles}`;
}

export function normalizarBusqueda(texto) {
  return String(texto || '')
    .trim()
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function coincideNombre(nombre, consulta) {
  const busqueda = normalizarBusqueda(consulta);
  if (!busqueda) return true;
  return normalizarBusqueda(nombre).includes(busqueda);
}

function delGenero(libros, genero, consulta) {
  return libros.filter((libro) => (
    libro.genero === genero && coincideNombre(libro.titulo, consulta)
  ));
}

export function librosVisibles(libros, genero, consulta = '') {
  if (genero && genero !== 'Todos') {
    return delGenero(libros, genero, consulta).slice(0, LIMITE_POR_GENERO);
  }
  const vistos = new Map();
  return libros.filter((libro) => {
    if (!coincideNombre(libro.titulo, consulta)) return false;
    const cuenta = vistos.get(libro.genero) || 0;
    if (cuenta >= LIMITE_POR_GENERO) return false;
    vistos.set(libro.genero, cuenta + 1);
    return true;
  });
}

export function resumenGenero(libros, genero, consulta = '') {
  const total = delGenero(libros, genero, consulta).length;
  return { total, visibles: Math.min(total, LIMITE_POR_GENERO) };
}

export function paginaGenero(libros, genero, consulta = '', pagina = 1) {
  const lista = delGenero(libros, genero, consulta);
  const total = lista.length;
  const paginas = Math.max(1, Math.ceil(total / LIMITE_POR_GENERO));
  const actual = Math.min(Math.max(Number(pagina) || 1, 1), paginas);
  const inicio = (actual - 1) * LIMITE_POR_GENERO;
  return {
    total,
    paginas,
    actual,
    visibles: lista.slice(inicio, inicio + LIMITE_POR_GENERO),
  };
}

export function lectoresVisibles(grupos, consulta) {
  return grupos.filter((grupo) => coincideNombre(grupo.usuario.nombre, consulta));
}

export function prestamosDeLibro(prestamos, libroId) {
  return prestamos.filter((prestamo) => prestamo.libro.id === libroId);
}

export function textoLectores(prestamos) {
  if (!prestamos.length) return 'Nadie tiene una copia en este momento.';
  const nombres = prestamos.map((prestamo) => prestamo.usuario.nombre);
  if (nombres.length === 1) return nombres[0];
  if (nombres.length === 2) return `${nombres[0]} y ${nombres[1]}`;
  return `${nombres.slice(0, 2).join(', ')} y ${nombres.length - 2} más`;
}

export function agruparPorUsuario(prestamos) {
  const mapa = new Map();
  prestamos.forEach((prestamo) => {
    const actual = mapa.get(prestamo.usuario.id) || {
      usuario: prestamo.usuario,
      prestamos: [],
    };
    actual.prestamos.push(prestamo);
    mapa.set(prestamo.usuario.id, actual);
  });
  return [...mapa.values()].sort((a, b) => a.usuario.nombre.localeCompare(b.usuario.nombre, 'es'));
}
