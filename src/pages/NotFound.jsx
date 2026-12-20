import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FeedbackAlert from '../components/FeedbackAlert';

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="container page-content not-found-page">
      <span className="not-found-code">404</span>
      <h1>Receita fora do cardápio</h1>
      <p>
        A rota <code>{location.pathname}</code> não existe no CafeLab.
      </p>

      <FeedbackAlert
        tipo="warning"
        titulo="Endereço não encontrado"
        mensagem="Verifique se o link foi digitado corretamente ou volte para a página inicial para escolher um método de preparo."
      />

      <div className="not-found-actions">
        <Button variant="primary" onClick={() => navigate('/')}>
          Ir para a página inicial
        </Button>
        <Button variant="outline" onClick={() => navigate(-1)}>
          Voltar à página anterior
        </Button>
      </div>
    </div>
  );
}