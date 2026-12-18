import { store, reiniciarEstado } from './store';
import { cargarLibros } from './librosSlice';
import { elegirGenero, escribirBusquedaLectores, escribirBusquedaLibros } from './filtroSlice';

test('guarda el género elegido y no dispara dos cargas del catálogo a la vez', async () => {
  store.dispatch(elegirGenero('Cuento'));
  expect(store.getState().filtro.genero).toBe('Cuento');

  const primera = store.dispatch(cargarLibros());
  const segunda = store.dispatch(cargarLibros());
  await primera;
  await segunda;
  expect(store.getState().libros.estado).toBe('listo');
  expect(store.getState().libros.items.some((libro) => libro.titulo === 'El principito')).toBe(true);
});

test('guarda las búsquedas y las suelta al reiniciar', () => {
  store.dispatch(escribirBusquedaLibros('navidad'));
  store.dispatch(escribirBusquedaLectores('Ana'));
  expect(store.getState().filtro.busquedaLibros).toBe('navidad');
  expect(store.getState().filtro.busquedaLectores).toBe('Ana');
  reiniciarEstado();
  expect(store.getState().filtro).toEqual({
    genero: 'Todos',
    busquedaLibros: '',
    busquedaLectores: '',
    paginas: {},
  });
});
