import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cargarLibros } from '../store/librosSlice';
import { cargarPrestamos } from '../store/prestamosSlice';

export function useBiblioteca() {
  const dispatch = useDispatch();
  const libros = useSelector((estado) => estado.libros);
  const prestamos = useSelector((estado) => estado.prestamos);
  const genero = useSelector((estado) => estado.filtro.genero);
  const busquedaLibros = useSelector((estado) => estado.filtro.busquedaLibros);
  const busquedaLectores = useSelector((estado) => estado.filtro.busquedaLectores);
  const paginas = useSelector((estado) => estado.filtro.paginas);

  useEffect(() => {
    if (libros.estado === 'inicial') dispatch(cargarLibros());
    if (prestamos.estado === 'inicial') dispatch(cargarPrestamos());
  }, [dispatch, libros.estado, prestamos.estado]);

  return {
    libros,
    prestamos,
    genero,
    busquedaLibros,
    busquedaLectores,
    paginas,
    dispatch,
  };
}
