import { createSlice } from '@reduxjs/toolkit';

const filtroSlice = createSlice({
  name: 'filtro',
  initialState: { genero: 'Todos', busquedaLibros: '', busquedaLectores: '' },
  reducers: {
    elegirGenero(estado, accion) {
      estado.genero = accion.payload;
    },
    escribirBusquedaLibros(estado, accion) {
      estado.busquedaLibros = accion.payload;
    },
    escribirBusquedaLectores(estado, accion) {
      estado.busquedaLectores = accion.payload;
    },
    reiniciarFiltro() {
      return { genero: 'Todos', busquedaLibros: '', busquedaLectores: '' };
    },
  },
});

export const {
  elegirGenero,
  escribirBusquedaLibros,
  escribirBusquedaLectores,
  reiniciarFiltro,
} = filtroSlice.actions;
export default filtroSlice.reducer;
