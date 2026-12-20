import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dadosCafe from '../dadosCafe.json';
import MethodCard from '../components/MethodCard';
import Button from '../components/Button';
import FeedbackAlert from '../components/FeedbackAlert';
import ConfirmModal from '../components/ConfirmModal';

export default function Favorites({
  favoritos,
  onToggleFavorito,
  onLimparFavoritos,
}) {
  const navigate = useNavigate();
  const [modalLimparAberto, setModalLimparAberto] = useState(false);
  const [aviso, setAviso] = useState(null);

  const metodosFavoritos = dadosCafe.filter((metodo) =>
    favoritos.includes(metodo.id)
  );

  const confirmarLimpeza = () => {
    onLimparFavoritos();
    setModalLimparAberto(false);
    setAviso({
      tipo: 'info',
      titulo: 'Lista limpa',
      mensagem: 'Todas as receitas foram removidas dos seus favoritos.',
    });
  };

  return (
    <div className="container page-content">
      <div className="section-header-row">
        <div>
          <h1>Minhas Receitas</h1>
          <p className="section-subtitle">
            Acesse rapidamente seus métodos preferidos salvos neste navegador.
          </p>
        </div>

        {metodosFavoritos.length > 0 && (
          <Button variant="danger" onClick={() => setModalLimparAberto(true)}>
            Limpar favoritos
          </Button>
        )}
      </div>

      {aviso && (
        <FeedbackAlert
          tipo={aviso.tipo}
          titulo={aviso.titulo}
          mensagem={aviso.mensagem}
          onFechar={() => setAviso(null)}
        />
      )}

      {metodosFavoritos.length === 0 ? (
        <FeedbackAlert
          tipo="info"
          titulo="Nenhuma receita salva ainda"
          mensagem="Clique na estrela (☆) em qualquer método do catálogo para guardá-lo aqui."
        >
          <div className="alert-actions">
            <Button variant="primary" onClick={() => navigate('/')}>
              Explorar métodos de café
            </Button>
          </div>
        </FeedbackAlert>
      ) : (
        <section className="methods-grid">
          {metodosFavoritos.map((metodo) => (
            <MethodCard
              key={metodo.id}
              metodo={metodo}
              isFavorito
              onToggleFavorito={onToggleFavorito}
            />
          ))}
        </section>
      )}

      <ConfirmModal
        aberto={modalLimparAberto}
        titulo="Limpar todas as receitas?"
        mensagem="Essa ação removerá todos os métodos salvos da sua lista de favoritos."
        textoConfirmar="Limpar tudo"
        textoCancelar="Cancelar"
        onConfirmar={confirmarLimpeza}
        onCancelar={() => setModalLimparAberto(false)}
      />
    </div>
  );
}