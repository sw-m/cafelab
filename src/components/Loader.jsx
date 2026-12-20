export default function Loader({ mensagem = 'Carregando métodos de preparo...' }) {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="spinner" />
      <p className="loader-text">{mensagem}</p>
    </div>
  );
}