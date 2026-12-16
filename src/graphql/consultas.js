import { gql } from '@apollo/client';

export const PRESTAMOS_ACTIVOS = gql`
  query PrestamosActivos {
    prestamosActivos {
      id
      fechaPrestamo
      fechaDevolucion
      usuario { id nombre }
      libro { id titulo autor isbn }
    }
  }
`;
