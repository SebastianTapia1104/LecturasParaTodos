import { delay, graphql, http, HttpResponse } from 'msw';
import { urlLibros } from '../api/base';
import { listarLibros, listarPrestamos } from './datos';

export function esperar(ms) {
  if (process.env.NODE_ENV === 'test') return Promise.resolve();
  return delay(ms);
}

export const handlers = [
  http.get(urlLibros(), async () => {
    await esperar(320);
    return HttpResponse.json(listarLibros());
  }),

  graphql.query('PrestamosActivos', async () => {
    await esperar(420);
    const lista = listarPrestamos();
    return HttpResponse.json({
      data: {
        prestamosActivos: lista.map((prestamo) => ({
          __typename: 'Prestamo',
          ...prestamo,
          usuario: { __typename: 'Usuario', ...prestamo.usuario },
          libro: { __typename: 'LibroPrestado', ...prestamo.libro },
        })),
      },
    });
  }),
];
