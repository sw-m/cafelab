export default function FeedbackAlert({
  tipo = 'info',
  titulo,
  mensagem,
  onFechar,
  children,
}) {
  return (
    <div className={`alert alert-${tipo}`} role="alert">
      <div className="alert-body">
        {titulo && <strong className="alert-title">{titulo}</strong>}
        {mensagem && <p className="alert-message">{mensagem}</p>}
        {children}
      </div>

      {onFechar && (
        <button
          type="button"
          className="alert-close"
          onClick={onFechar}
          aria-label="Fechar aviso"
        >
          ✕
        </button>
      )}
    </div>
  );
}