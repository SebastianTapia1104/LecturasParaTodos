import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Aviso, Cargando, FalloMock, NoEncontrada } from './Estados';

test('muestra la carga, el aviso y la página que no existe', async () => {
  const reintentar = jest.fn();
  render(
    <MemoryRouter>
      <Cargando texto="Cargando el catálogo..." />
      <Aviso titulo="No pudimos abrir el catálogo" texto="Inténtalo otra vez." accion="Reintentar" onAccion={reintentar} />
      <NoEncontrada />
    </MemoryRouter>,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Cargando el catálogo...');
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(reintentar).toHaveBeenCalled();
  expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute('href', '/');
});

test('el fallo del mock ofrece reintentar', async () => {
  const reintentar = jest.fn();
  render(<FalloMock detalle="El servicio mock no respondió." onReintentar={reintentar} />);
  expect(screen.getByText('El servicio mock no respondió.')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(reintentar).toHaveBeenCalled();
});

test('un aviso puede no tener botón', () => {
  render(<Aviso titulo="Aviso" texto="Solo lectura." />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
