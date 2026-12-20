import Button from './Button';

const DIFICULDADES = ['Todas', 'Iniciante', 'Intermediário', 'Avançado'];

export default function SearchBar({
  busca,
  onBuscaChange,
  dificuldade,
  onDificuldadeChange,
  onLimpar,
}) {
  const temFiltroAtivo = busca.trim() !== '' || dificuldade !== 'Todas';

  return (
    <section className="search-bar" aria-label="Filtros de métodos de café">
      <div className="search-input-group">
        <input
          type="text"
          className="search-input"
          placeholder="Buscar por método, moagem ou perfil (ex: V60, encorpada...)"
          value={busca}
          onChange={(e) => onBuscaChange(e.target.value)}
        />
        {temFiltroAtivo && (
          <Button variant="outline" onClick={onLimpar}>
            Limpar
          </Button>
        )}
      </div>

      <div className="filter-chips">
        {DIFICULDADES.map((nivel) => (
          <button
            key={nivel}
            type="button"
            className={`chip ${dificuldade === nivel ? 'chip-active' : ''}`}
            onClick={() => onDificuldadeChange(nivel)}
          >
            {nivel}
          </button>
        ))}
      </div>
    </section>
  );
}