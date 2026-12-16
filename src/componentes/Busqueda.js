export function Busqueda({ etiqueta, valor, onChange }) {
  return (
    <label className="mt-6 block">
      <span className="sr-only">{etiqueta}</span>
      <input
        type="search"
        value={valor}
        placeholder={etiqueta}
        onChange={(evento) => onChange(evento.target.value)}
        className="w-full rounded-full border border-stone-300 bg-white px-5 py-3 text-base text-tinta shadow-sm outline-none placeholder:text-stone-400 focus:border-pino focus:ring-2 focus:ring-pino/30"
      />
    </label>
  );
}
