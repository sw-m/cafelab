import { useNavigate } from 'react-router-dom';
import Button from './Button';
import InfoTooltip from './InfoTooltip';

function formatarTempoCard(segundos) {
  if (segundos < 60) {
    return `${segundos} seg`;
  }
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto}s`;
}

export default function MethodCard({
  metodo,
  isFavorito = false,
  onToggleFavorito,
  compacto = false,
}) {
  const navigate = useNavigate();

  return (
    <article
      className={`method-card ${compacto ? 'method-card-compact' : ''}`}
      style={{ '--accent-color': metodo.cor }}
    >
      <div className="method-card-banner">
        <span className="badge-difficulty">{metodo.dificuldade}</span>
        {onToggleFavorito && (
          <button
            type="button"
            className={`favorite-icon-btn ${isFavorito ? 'is-favorito' : ''}`}
            onClick={() => onToggleFavorito(metodo)}
            aria-label={
              isFavorito
                ? `Remover ${metodo.nome} dos favoritos`
                : `Salvar ${metodo.nome} nos favoritos`
            }
            title={isFavorito ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          >
            {isFavorito ? '★' : '☆'}
          </button>
        )}
      </div>

      <div className="method-card-body">
        <h3 className="method-card-title">{metodo.nome}</h3>
        <p className="method-card-tagline">{metodo.tagline}</p>

        <div className="method-card-meta">
          <span>
            <strong>Tempo:</strong> {formatarTempoCard(metodo.tempoTotalSegundos)}
          </span>
          <span>
            <strong>Moagem:</strong> {metodo.moagem}
          </span>
          <span className="meta-with-tooltip">
            <strong>Intensidade:</strong> {metodo.intensidade}
            <InfoTooltip
              texto={`Proporção sugerida 1:${metodo.proporcao} com água a ${metodo.temperatura}°C.`}
            />
          </span>
        </div>

        <div className="method-card-actions">
          <Button
            variant="primary"
            onClick={() => navigate(`/metodo/${metodo.id}`)}
          >
            Ver receita e calcular
          </Button>
        </div>
      </div>
    </article>
  );
}