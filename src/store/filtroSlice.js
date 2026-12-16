import { createSlice } from '@reduxjs/toolkit';

const filtroSlice = createSlice({
  name: 'filtro',
  initialState: { genero: 'Todos' },
  reducers: {
    elegirGenero(estado, accion) {
      estado.genero = accion.payload;
    },
    reiniciarFiltro() {
      return { genero: 'Todos' };
    },
  },
});

export const { elegirGenero, reiniciarFiltro } = filtroSlice.actions;
export default filtroSlice.reducer;
