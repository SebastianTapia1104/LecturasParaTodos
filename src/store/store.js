import { configureStore } from '@reduxjs/toolkit';
import filtroReducer, { reiniciarFiltro } from './filtroSlice';
import librosReducer, { marcarLibrosObsoletos, reiniciarLibros } from './librosSlice';
import prestamosReducer, { marcarPrestamosObsoletos, reiniciarPrestamos } from './prestamosSlice';

export const store = configureStore({
  reducer: {
    libros: librosReducer,
    prestamos: prestamosReducer,
    filtro: filtroReducer,
  },
});

export function reiniciarEstado() {
  marcarLibrosObsoletos();
  marcarPrestamosObsoletos();
  store.dispatch(reiniciarLibros());
  store.dispatch(reiniciarPrestamos());
  store.dispatch(reiniciarFiltro());
}
