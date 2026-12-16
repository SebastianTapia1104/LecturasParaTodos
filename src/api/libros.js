import { urlLibros } from './base';
import { esListadoLibros } from './validacion';

export async function getLibros() {
  let response;
  try {
    response = await fetch(urlLibros(), { cache: 'no-store' });
  } catch {
    throw new Error('No pudimos conectar con el catálogo.');
  }
  if (!response.ok) {
    throw new Error('El catálogo respondió con un error.');
  }
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error('El catálogo no envió JSON válido.');
  }
  if (!esListadoLibros(body)) {
    throw new Error('El catálogo no tiene el formato esperado.');
  }
  return body;
}
