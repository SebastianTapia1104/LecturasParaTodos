const FONDO = {
  Novela: 'bg-[#6e2432]',
  Cuento: 'bg-[#1f4d3a]',
  Infantil: 'bg-[#8c3a2f]',
  Poesía: 'bg-[#3f4a28]',
  'Ciencia ficción': 'bg-[#1e3a5f]',
};

export function Portada({ libro, compacta = false }) {
  return (
    <div className={`relative flex ${compacta ? 'aspect-[4/5]' : 'aspect-[3/4]'} flex-col justify-end overflow-hidden p-4 text-crema ${FONDO[libro.genero]}`}>
      <span aria-hidden="true" className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/10" />
      {libro.navidad && (
        <span className="absolute left-3 top-3 rounded-full bg-oro px-2 py-1 text-xs font-bold text-pino">
          Navidad
        </span>
      )}
      <p className="relative font-serif text-2xl leading-tight">{libro.titulo}</p>
      <p className="relative mt-1 text-sm text-crema/80">{libro.autor}</p>
    </div>
  );
}
