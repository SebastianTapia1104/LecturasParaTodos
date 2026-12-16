import { cliente } from '../apollo/cliente';
import { esListadoPrestamos } from './validacion';
import { PRESTAMOS_ACTIVOS } from '../graphql/consultas';

export async function getPrestamos() {
  try {
    const resultado = await cliente.query({
      query: PRESTAMOS_ACTIVOS,
      fetchPolicy: 'no-cache',
    });
    if (!esListadoPrestamos(resultado.data)) {
      throw new Error('Los préstamos no tienen el formato esperado.');
    }
    return resultado.data.prestamosActivos;
  } catch (error) {
    if (error instanceof Error && error.message === 'Los préstamos no tienen el formato esperado.') {
      throw error;
    }
    const mensaje = error instanceof Error && error.message
      ? error.message
      : 'No pudimos consultar los préstamos.';
    throw new Error(mensaje);
  }
}
