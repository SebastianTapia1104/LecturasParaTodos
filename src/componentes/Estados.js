import { Link } from 'react-router-dom';

export function Cargando({ texto }) {
  return <p className="text-lg text-stone-600" role="status">{texto}</p>;
}

export function Aviso({ titulo, texto, accion, onAccion }) {
  return (
    <div className="rounded-2xl border border-baya/30 bg-white p-6" role="alert">
      <h2 className="font-serif text-2xl text-baya">{titulo}</h2>
      <p className="mt-2 text-stone-700">{texto}</p>
      {accion && (
        <button
          type="button"
          className="mt-4 rounded-full bg-pino px-5 py-2 font-bold text-crema"
          onClick={onAccion}
        >
          {accion}
        </button>
      )}
    </div>
  );
}

export function NoEncontrada() {
  return (
    <div className="rounded-2xl bg-white p-8">
      <h1 className="font-serif text-4xl text-pino">Esta página no está en la biblioteca</h1>
      <p className="mt-3 text-stone-600">El enlace no corresponde a un estante ni a un lector.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-baya px-5 py-2 font-bold text-white">
        Volver al catálogo
      </Link>
    </div>
  );
}

export function FalloMock({ detalle, onReintentar }) {
  return (
    <main className="grid min-h-screen place-items-center bg-crema px-6">
      <section className="w-full max-w-lg rounded-3xl bg-white p-8">
        <h1 className="font-serif text-3xl text-pino">No pudimos abrir la biblioteca</h1>
        <p className="mt-3 text-stone-600">
          Sin el servicio simulado no hay catálogo ni préstamos para mostrar.
        </p>
        {detalle && <p className="mt-3 text-tinta">{detalle}</p>}
        <button
          type="button"
          className="mt-6 rounded-full bg-pino px-5 py-2 font-bold text-crema"
          onClick={onReintentar}
        >
          Reintentar
        </button>
      </section>
    </main>
  );
}
