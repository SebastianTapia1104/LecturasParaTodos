# Lecturas para Todos

Biblioteca de diciembre hecha con React. Quien entra mira el catálogo, filtra por género y abre un libro para ver cuántas copias quedan y quién las tiene. También puede recorrer a los lectores y los préstamos activos de cada uno. No hay inicio de sesión ni formularios: la página solo muestra información. No hay un backend real. Mock Service Worker intercepta las peticiones en el navegador.

La página usa fondo crema, cabecera verde, franja bordó y tarjetas blancas, en la línea de una librería, con la temporada de Navidad en el logo, la franja y las portadas.

## Qué hace

- Lista los libros con `GET /api/libros`. Cada título trae género, autor, ISBN, copias y cuántas están prestadas. Esa parte usa REST.
- Los préstamos activos se consultan con GraphQL, en `POST /graphql`, operación `PrestamosActivos`. La respuesta trae el nombre del lector, el libro (título, autor, ISBN) y las fechas de préstamo y devolución.
- La pantalla junta las dos respuestas. En el catálogo, cada tarjeta muestra las copias prestadas y disponibles, y el nombre de quien tiene un ejemplar ahora.
- El filtro por género deja un solo estante. Cada estante muestra como máximo diez títulos por página, y en una pantalla ancha se ven cinco libros por fila. Novela tiene 12, así que la segunda página muestra los dos que faltan.
- En el catálogo hay una búsqueda por el nombre del libro, y en Lectores otra por el nombre de la persona. No distinguen mayúsculas ni acentos, y el texto escrito se conserva al cambiar de página.
- La navegación está en React Router: catálogo, ficha del libro, lectores, ficha de un lector y página no encontrada.
- El filtro elegido queda en Redux, así que sigue activo al abrir un libro y volver al catálogo.
- Muestra carga, un libro o lector que no existe, y errores de REST o GraphQL con un botón para reintentar.

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Catálogo, filtro por género y como máximo diez libros por estante |
| `/libros/cuento-de-navidad` | ISBN, copias, lectores y fechas del préstamo |
| `/libros/crimen` | Libro sin copias disponibles |
| `/lectores` | Cada lector con los libros que tiene ahora |
| `/lectores/ana` | Los cuatro préstamos de Ana Salazar |
| `/fuera` | Página no encontrada |

## Calidad del código

ESLint revisa `src` con las reglas de Create React App y la regla `no-console` en aviso. La configuración está en `eslintConfig` dentro de `package.json` (`react-app` y `react-app/jest`). El comando falla si aparece un aviso o un error:

```bash
npm run lint
```

La salida de la última ejecución está en `evidencias/npm-run-lint.txt`. Terminó sin avisos.

## Pruebas

Hay dos niveles, y los dos usan el mismo mock.

### Unitarias e integradas

Jest ejecuta las pruebas. React Testing Library recorre la pantalla como lo haría una persona: mira el catálogo, filtra, abre un libro, entra a un lector y revisa los avisos de error. MSW, en `src/mocks/server.js`, responde el listado REST y la consulta GraphQL.

Las pruebas están agrupadas por pieza:

- `src/api`, `src/apollo`, `src/formato` y `src/store` revisan las respuestas, el formato y el estado.
- `src/componentes` revisa la carga y los avisos.
- `src/App.integracion.test.js` recorre los flujos completos, incluido un catálogo que falla y un estante que no debe dibujarse vacío.
- `src/mocks` revisa que las copias prestadas coincidan con los préstamos.

```bash
npm run test:coverage
```

El umbral del proyecto exige al menos 70% en sentencias, funciones y líneas. La actividad pide ese mismo mínimo.

La salida de la última ejecución está en `evidencias/npm-test-coverage.txt`: 10 suites y 35 pruebas aprobadas.

| Aspecto | Resultado |
|---|---|
| Sentencias (Stmts) | 97.44% |
| Funciones (Funcs) | 99.16% |
| Líneas (Lines) | 99.28% |
| Ramas (Branch) | 92.79% |

### End to end

Cypress, en `cypress/e2e/lecturas.cy.js`, abre la aplicación en el navegador y hace siete recorridos. El service worker de MSW responde dentro de esa misma página:

1. El catálogo muestra ISBN, copias y un máximo de diez novelas. La página siguiente muestra las dos novelas que no caben en la primera.
2. El filtro de Cuento deja solo ese estante.
3. La ficha de Cuento de Navidad muestra autor, ISBN, lectores y fechas.
4. Crimen y castigo aparece sin copias y con las dos personas que lo tienen.
5. Lectores reúne los libros de Ana Salazar y abre su ficha.
6. Una ruta inexistente se explica, y el filtro de Poesía sigue activo al volver de una ficha.
7. La búsqueda deja solo El cascanueces en el catálogo y solo Ana Salazar entre los lectores.

Con la aplicación ya iniciada (`npm start`):

```bash
npm run e2e
```

La actividad pide más del 50% de cobertura en las pruebas end to end. Para medirla, el servidor tiene que arrancar instrumentado y, en otra terminal, correr Cypress:

```bash
npm run start:cobertura
npm run e2e
```

`start:cobertura` usa CRACO para agregar istanbul solo en ese arranque. `npm start` y `npm test` no instrumentan el código. La salida de la última ejecución está en `evidencias/npm-run-e2e.txt`: 7 pruebas aprobadas.

| Aspecto | Cobertura end to end |
|---|---|
| Sentencias (Stmts) | 78.26% |
| Funciones (Funcs) | 84.34% |
| Líneas (Lines) | 79.69% |
| Ramas (Branch) | 69.91% |

## Cómo verlo en local

```bash
npm install
npm start
```

Con el `homepage` del proyecto, la aplicación queda en http://localhost:3000/LecturasParaTodos/

La primera visita necesita la barra final de esa ruta. Si se abre sin ella, la página la agrega para que el service worker pueda interceptar el catálogo y los préstamos.

## GitHub Pages

El repositorio es [LecturasParaTodos](https://github.com/SebastianTapia1104/LecturasParaTodos). El sitio publicado queda en https://SebastianTapia1104.github.io/LecturasParaTodos/

`npm run deploy` genera la compilación, copia `index.html` como `404.html` para que las rutas sigan funcionando al recargar, y la publica en la rama `gh-pages`.
