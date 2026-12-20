import Button from './Button';

export default function ConfirmModal({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  onConfirmar,
  onCancelar,
}) {
  if (!aberto) {
    return null;
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-box">
        <h3 id="modal-title" className="modal-title">
          {titulo}
        </h3>
        <p className="modal-message">{mensagem}</p>

        <div className="modal-actions">
          <Button variant="outline" onClick={onCancelar}>
            {textoCancelar}
          </Button>
          <Button variant="danger" onClick={onConfirmar}>
            {textoConfirmar}
          </Button>
        </div>
      </div>
    </div>
  );
}