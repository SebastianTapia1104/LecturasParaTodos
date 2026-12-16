import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getPrestamos } from '../api/prestamos';

const inicial = { estado: 'inicial', items: [], error: '' };
let serie = 0;

export function marcarPrestamosObsoletos() {
  serie += 1;
}

export const cargarPrestamos = createAsyncThunk('prestamos/cargar', async (_, api) => {
  const actual = serie;
  try {
    const prestamos = await getPrestamos();
    if (actual !== serie) return api.rejectWithValue('cancelado');
    return prestamos;
  } catch (error) {
    if (actual !== serie) return api.rejectWithValue('cancelado');
    throw error;
  }
}, {
  condition: (_, api) => api.getState().prestamos.estado !== 'cargando',
});

const prestamosSlice = createSlice({
  name: 'prestamos',
  initialState: inicial,
  reducers: {
    reiniciarPrestamos() {
      return inicial;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(cargarPrestamos.pending, (estado) => {
        estado.estado = 'cargando';
        estado.error = '';
      })
      .addCase(cargarPrestamos.fulfilled, (estado, accion) => {
        estado.estado = 'listo';
        estado.items = accion.payload;
        estado.error = '';
      })
      .addCase(cargarPrestamos.rejected, (estado, accion) => {
        if (accion.meta.condition || accion.payload === 'cancelado') return;
        estado.estado = 'error';
        estado.error = accion.error.message || 'No pudimos consultar los préstamos.';
      });
  },
});

export const { reiniciarPrestamos } = prestamosSlice.actions;
export default prestamosSlice.reducer;
