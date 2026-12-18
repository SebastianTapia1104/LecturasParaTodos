import { createSlice } from '@reduxjs/toolkit';

const filtroSlice = createSlice({
  name: 'filtro',
  initialState: {
    genero: 'Todos',
    busquedaLibros: '',
    busquedaLectores: '',
    paginas: {},
  },
  reducers: {
    elegirGenero(estado, accion) {
      estado.genero = accion.payload;
      estado.paginas = {};
    },
    escribirBusquedaLibros(estado, accion) {
      estado.busquedaLibros = accion.payload;
      estado.paginas = {};
    },
    elegirPagina(estado, accion) {
      estado.paginas[accion.payload.genero] = accion.payload.pagina;
    },
    escribirBusquedaLectores(estado, accion) {
      estado.busquedaLectores = accion.payload;
    },
    reiniciarFiltro() {
      return {
        genero: 'Todos',
        busquedaLibros: '',
        busquedaLectores: '',
        paginas: {},
      };
    },
  },
});

export const {
  elegirGenero,
  elegirPagina,
  escribirBusquedaLibros,
  escribirBusquedaLectores,
  reiniciarFiltro,
} = filtroSlice.actions;
export default filtroSlice.reducer;
