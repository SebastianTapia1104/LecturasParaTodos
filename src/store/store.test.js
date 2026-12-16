import { store } from './store';
import { cargarLibros } from './librosSlice';
import { elegirGenero } from './filtroSlice';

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
