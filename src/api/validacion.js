import { GENEROS } from '../formato';

function textoPresente(valor) {
  return typeof valor === 'string' && valor.trim() !== '';
}

export function esLibro(valor) {
  return Boolean(valor)
    && textoPresente(valor.id)
    && textoPresente(valor.titulo)
    && textoPresente(valor.autor)
    && textoPresente(valor.isbn)
    && GENEROS.includes(valor.genero)
    && Number.isInteger(valor.copias)
    && valor.copias >= 1
    && Number.isInteger(valor.prestadas)
    && valor.prestadas >= 0
    && valor.prestadas <= valor.copias;
}

export function esListadoLibros(valor) {
  return Array.isArray(valor) && valor.every(esLibro);
}

function esPersona(valor) {
  return Boolean(valor) && textoPresente(valor.id) && textoPresente(valor.nombre);
}

function esLibroPrestado(valor) {
  return Boolean(valor)
    && textoPresente(valor.id)
    && textoPresente(valor.titulo)
    && textoPresente(valor.autor)
    && textoPresente(valor.isbn);
}

export function esPrestamo(valor) {
  return Boolean(valor)
    && textoPresente(valor.id)
    && /^\d{4}-\d{2}-\d{2}$/.test(valor.fechaPrestamo || '')
    && /^\d{4}-\d{2}-\d{2}$/.test(valor.fechaDevolucion || '')
    && esPersona(valor.usuario)
    && esLibroPrestado(valor.libro);
}

export function esListadoPrestamos(data) {
  return Boolean(data)
    && Array.isArray(data.prestamosActivos)
    && data.prestamosActivos.every(esPrestamo);
}

export function esRespuestaPrestamos(body) {
  return Boolean(body && body.data && esListadoPrestamos(body.data));
}
