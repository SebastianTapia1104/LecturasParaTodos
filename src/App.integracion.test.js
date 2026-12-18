import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, http, HttpResponse } from 'msw';
import App from './App';
import { urlLibros } from './api/base';
import { listarLibros } from './mocks/datos';
import { server } from './mocks/server';
import { reiniciarEstado } from './store/store';

function mostrar(path = '/') {
  window.history.pushState({}, 'prueba', path);
  return render(<App />);
}

test('el catálogo muestra copias, ISBN y quién tiene el libro, con un máximo de diez por género', async () => {
  mostrar();
  expect(await screen.findByRole('heading', { name: 'Cuento de Navidad' })).toBeInTheDocument();
  expect(screen.getByText('ISBN 978-956-0001-01')).toBeInTheDocument();
  expect(screen.getAllByText('2 prestadas · 2 disponibles').length).toBeGreaterThan(0);
  expect(screen.getByText(/Ana Salazar y Bruno Peña/)).toBeInTheDocument();
  expect(screen.getByText('10 de 12 libros')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'La estantería del fondo once' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'La estantería del fondo doce' })).not.toBeInTheDocument();
});

test('la página siguiente de Novela muestra los libros que faltaban', async () => {
  mostrar();
  expect(await screen.findByText('10 de 12 libros')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'La estantería del fondo once' })).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Siguiente en Novela' }));
  expect(screen.getByRole('heading', { name: 'La estantería del fondo once' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'La estantería del fondo doce' })).toBeInTheDocument();
  expect(screen.getByText('Página 2 de 2')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Cuento de Navidad' })).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Anterior en Novela' }));
  expect(screen.getByRole('heading', { name: 'Cuento de Navidad' })).toBeInTheDocument();
});

test('el filtro de género deja solo ese estante', async () => {
  mostrar();
  await screen.findByRole('heading', { name: 'Cuento de Navidad' });
  await userEvent.click(screen.getByRole('button', { name: 'Cuento' }));
  expect(screen.getByRole('button', { name: 'Cuento' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('4 de 4 libros')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'El cascanueces' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Don Quijote de la Mancha' })).not.toBeInTheDocument();
  expect(screen.queryByText('10 de 12 libros')).not.toBeInTheDocument();
});

test('la ficha de un libro muestra las fechas y lleva al lector', async () => {
  mostrar();
  await userEvent.click(await screen.findByRole('heading', { name: 'Cuento de Navidad' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Cuento de Navidad' })).toBeInTheDocument();
  expect(screen.getByText('ISBN 978-956-0001-01')).toBeInTheDocument();
  expect(await screen.findByText(/Prestado el 1 dic 2026/)).toBeInTheDocument();
  expect(screen.getByText(/Devolución el 22 dic 2026/)).toBeInTheDocument();
  await userEvent.click(screen.getByRole('link', { name: 'Ana Salazar' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Ana Salazar' })).toBeInTheDocument();
  expect(screen.getByText('4 libros en préstamo')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Neuromante' })).toBeInTheDocument();
});

test('los lectores reúnen los libros prestados y el filtro del catálogo se conserva', async () => {
  mostrar();
  await screen.findByRole('heading', { name: 'Cuento de Navidad' });
  await userEvent.click(screen.getByRole('button', { name: 'Poesía' }));
  await userEvent.click(screen.getByRole('heading', { name: 'Hojas de hierba' }));
  await userEvent.click(await screen.findByRole('link', { name: 'Volver al catálogo' }));
  expect(screen.getByRole('button', { name: 'Poesía' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByRole('heading', { name: 'Cuento de Navidad' })).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole('link', { name: 'Lectores' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Lectores y préstamos' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Bruno Peña' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Frankenstein' })).toBeInTheDocument();
});

test('un libro agotado, uno desconocido y una ruta inválida se explican', async () => {
  const { unmount } = mostrar('/libros/crimen');
  expect(await screen.findByText('Sin copias ahora')).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: 'Diego Muñoz' })).toBeInTheDocument();
  expect(screen.getByText(/Elena Vargas/)).toBeInTheDocument();
  unmount();

  const view = mostrar('/libros/no-existe');
  expect(await screen.findByRole('heading', { name: 'Este libro no está en el catálogo' })).toBeInTheDocument();
  view.unmount();

  mostrar('/fuera-de-la-biblioteca');
  expect(await screen.findByRole('heading', { name: 'Esta página no está en la biblioteca' })).toBeInTheDocument();
});

test('un lector sin préstamos activos se explica', async () => {
  mostrar('/lectores/nadie');
  expect(await screen.findByRole('heading', { name: 'Este lector no tiene préstamos activos' })).toBeInTheDocument();
});

test('si el catálogo REST falla, reintentar lo recupera', async () => {
  server.use(http.get(urlLibros(), () => new HttpResponse(null, { status: 500 })));
  mostrar();
  expect(await screen.findByRole('heading', { name: 'No pudimos abrir el catálogo' })).toBeInTheDocument();
  server.resetHandlers();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: 'Cuento de Navidad' })).toBeInTheDocument();
});

test('si GraphQL falla, el catálogo sigue y el aviso se puede reintentar', async () => {
  server.use(graphql.query('PrestamosActivos', () => HttpResponse.json({
    errors: [{ message: 'El servicio de préstamos no responde.' }],
  })));
  mostrar();
  expect(await screen.findByRole('heading', { name: 'Cuento de Navidad' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'No pudimos consultar los préstamos' })).toBeInTheDocument();
  server.resetHandlers();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByText(/Ana Salazar y Bruno Peña/)).toBeInTheDocument();
});

test('la ficha avisa si el catálogo o los préstamos fallan', async () => {
  server.use(http.get(urlLibros(), () => new HttpResponse(null, { status: 500 })));
  const { unmount } = mostrar('/libros/cuento-de-navidad');
  expect(await screen.findByRole('heading', { name: 'No pudimos abrir el catálogo' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: 'No pudimos abrir el catálogo' })).toBeInTheDocument();
  unmount();

  act(() => {
    reiniciarEstado();
  });
  server.resetHandlers();
  server.use(graphql.query('PrestamosActivos', () => HttpResponse.json({
    errors: [{ message: 'El servicio de préstamos no responde.' }],
  })));
  mostrar('/libros/cuento-de-navidad');
  expect(await screen.findByRole('heading', { level: 1, name: 'Cuento de Navidad' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'No pudimos consultar los préstamos' })).toBeInTheDocument();
  server.resetHandlers();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByText(/Prestado el 1 dic 2026/)).toBeInTheDocument();
});

test('la página de lectores avisa si los préstamos fallan y reintentar los recupera', async () => {
  server.use(graphql.query('PrestamosActivos', () => HttpResponse.json({
    errors: [{ message: 'El servicio de préstamos no responde.' }],
  })));
  mostrar('/lectores');
  expect(await screen.findByRole('heading', { name: 'No pudimos consultar los préstamos' })).toBeInTheDocument();
  server.resetHandlers();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Lectores y préstamos' })).toBeInTheDocument();
});

test('la búsqueda por nombre filtra libros y lectores, y se conserva al volver', async () => {
  mostrar();
  const libros = await screen.findByRole('searchbox', { name: 'Buscar un libro por nombre' });
  await userEvent.type(libros, 'cascanueces');
  expect(screen.getByRole('heading', { name: 'El cascanueces' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Cuento de Navidad' })).not.toBeInTheDocument();
  expect(screen.getByText('1 de 1 libros')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('heading', { name: 'El cascanueces' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'El cascanueces' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('link', { name: 'Volver al catálogo' }));
  expect(screen.getByRole('searchbox', { name: 'Buscar un libro por nombre' })).toHaveValue('cascanueces');

  const caja = screen.getByRole('searchbox', { name: 'Buscar un libro por nombre' });
  await userEvent.clear(caja);
  await userEvent.type(caja, 'zzzz');
  expect(screen.getByText('Ningún libro coincide con «zzzz».')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('link', { name: 'Lectores' }));
  const lectores = await screen.findByRole('searchbox', { name: 'Buscar un lector por nombre' });
  await userEvent.type(lectores, 'ana');
  expect(screen.getByRole('heading', { name: 'Ana Salazar' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Bruno Peña' })).not.toBeInTheDocument();
  await userEvent.clear(lectores);
  await userEvent.type(lectores, 'nadie');
  expect(screen.getByText('Ningún lector coincide con «nadie».')).toBeInTheDocument();
});

test('un catálogo parcial no dibuja estantes vacíos', async () => {
  server.use(http.get(urlLibros(), () => HttpResponse.json(
    listarLibros().filter((libro) => libro.genero === 'Cuento'),
  )));
  mostrar();
  expect(await screen.findByRole('heading', { name: 'El principito' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Poesía' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Novela' })).not.toBeInTheDocument();
});
