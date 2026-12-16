import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getLibros } from '../api/libros';

const inicial = { estado: 'inicial', items: [], error: '' };
let serie = 0;

export function marcarLibrosObsoletos() {
  serie += 1;
}

export const cargarLibros = createAsyncThunk('libros/cargar', async (_, api) => {
  const actual = serie;
  try {
    const libros = await getLibros();
    if (actual !== serie) return api.rejectWithValue('cancelado');
    return libros;
  } catch (error) {
    if (actual !== serie) return api.rejectWithValue('cancelado');
    throw error;
  }
}, {
  condition: (_, api) => api.getState().libros.estado !== 'cargando',
});

const librosSlice = createSlice({
  name: 'libros',
  initialState: inicial,
  reducers: {
    reiniciarLibros() {
      return inicial;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(cargarLibros.pending, (estado) => {
        estado.estado = 'cargando';
        estado.error = '';
      })
      .addCase(cargarLibros.fulfilled, (estado, accion) => {
        estado.estado = 'listo';
        estado.items = accion.payload;
        estado.error = '';
      })
      .addCase(cargarLibros.rejected, (estado, accion) => {
        if (accion.meta.condition || accion.payload === 'cancelado') return;
        estado.estado = 'error';
        estado.error = accion.error.message || 'No pudimos cargar el catálogo.';
      });
  },
});

export const { reiniciarLibros } = librosSlice.actions;
export default librosSlice.reducer;
