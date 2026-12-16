import { useEffect } from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { Provider, useSelector } from 'react-redux';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { basePublica } from './api/base';
import { cliente } from './apollo/cliente';
import { Catalogo } from './componentes/Catalogo';
import { DetalleLibro } from './componentes/DetalleLibro';
import { NoEncontrada } from './componentes/Estados';
import { Lectores } from './componentes/Lectores';
import { store } from './store/store';

function claseEnlace(activo) {
  return `rounded-full px-4 py-2 text-sm font-bold ${activo ? 'bg-oro text-pino' : 'text-crema hover:bg-white/10'}`;
}

function Cabecera() {
  const { pathname } = useLocation();
  const enCatalogo = pathname === '/' || pathname.startsWith('/libros');
  const enLectores = pathname.startsWith('/lectores');
  return (
    <header className="sticky top-0 z-10 bg-pino text-crema">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
        <span className="absolute left-[12%] top-2 text-lg text-white/30">❄</span>
        <span className="absolute left-[38%] top-5 text-xs text-white/25">❄</span>
        <span className="absolute right-[18%] top-3 text-lg text-white/30">❄</span>
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={`${process.env.PUBLIC_URL}/logo-machapa.jpg`}
            alt=""
            className="h-12 w-12 rounded-xl object-cover"
          />
          <span>
            <span className="block font-serif text-xl leading-none">Lecturas para Todos</span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-oro">Temporada de Navidad</span>
          </span>
        </Link>
        <nav aria-label="Secciones" className="flex gap-2">
          <NavLink to="/" end className={() => claseEnlace(enCatalogo)}>Catálogo</NavLink>
          <NavLink to="/lectores" className={() => claseEnlace(enLectores)}>Lectores</NavLink>
        </nav>
      </div>
      <div className="h-1 bg-gradient-to-r from-baya via-oro to-emerald-200" />
    </header>
  );
}

function Titulo() {
  const { pathname } = useLocation();
  const libros = useSelector((estado) => estado.libros.items);
  useEffect(() => {
    if (pathname.startsWith('/libros/')) {
      const libro = libros.find((item) => pathname.endsWith(`/${item.id}`));
      document.title = libro ? `${libro.titulo} · Lecturas para Todos` : 'Libro · Lecturas para Todos';
      return;
    }
    if (pathname.startsWith('/lectores')) {
      document.title = 'Lectores · Lecturas para Todos';
      return;
    }
    if (pathname === '/') {
      document.title = 'Lecturas para Todos';
      return;
    }
    document.title = 'Página no encontrada · Lecturas para Todos';
  }, [pathname, libros]);
  return null;
}

function Sitio() {
  return (
    <div className="flex min-h-screen flex-col bg-crema text-tinta">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-full focus:bg-oro focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <Cabecera />
      <div className="bg-baya text-center text-sm font-bold text-white">
        <p className="mx-auto max-w-6xl px-5 py-2">
          Temporada de Navidad · la sala de préstamos sigue abierta durante las fiestas
        </p>
      </div>
      <Titulo />
      <main id="contenido" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/libros/:id" element={<DetalleLibro />} />
          <Route path="/lectores" element={<Lectores />} />
          <Route path="/lectores/:id" element={<Lectores />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer className="border-t border-pino/20 bg-pino text-crema">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-lg">Lecturas para Todos</p>
          <p className="max-w-md text-sm text-crema/80">
            Biblioteca de diciembre. Elige un libro, mira quién lo tiene y la fecha en que vuelve al estante.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ApolloProvider client={cliente}>
        <BrowserRouter basename={basePublica() || undefined}>
          <Sitio />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  );
}
