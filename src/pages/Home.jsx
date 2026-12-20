import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import dadosCafe from '../dadosCafe.json';
import SearchBar from '../components/SearchBar';
import MethodCard from '../components/MethodCard';
import Loader from '../components/Loader';
import FeedbackAlert from '../components/FeedbackAlert';
import Button from '../components/Button';

export default function Home({ favoritos, onToggleFavorito }) {
  const location = useLocation();
  const [metodos, setMetodos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');
  const [dificuldade, setDificuldade] = useState('Todas');
  const [aviso, setAviso] = useState(() => location.state?.aviso || null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMetodos(dadosCafe);
      setCarregando(false);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  const handleToggleFavorito = (metodo) => {
    const jaExiste = favoritos.includes(metodo.id);
    onToggleFavorito(metodo);
    setAviso({
      tipo: jaExiste ? 'info' : 'success',
      titulo: jaExiste ? 'Removido das suas receitas' : 'Salvo em Minhas Receitas',
      mensagem: jaExiste
        ? `${metodo.nome} foi retirado da sua lista de favoritos.`
        : `${metodo.nome} agora está salvo para acesso rápido.`,
    });
  };

  const limparFiltros = () => {
    setBusca('');
    setDificuldade('Todas');
  };

  const termoNormalizado = busca.trim().toLowerCase();

  const metodosFiltrados = metodos.filter((metodo) => {
    const bateBusca =
      termoNormalizado === '' ||
      metodo.nome.toLowerCase().includes(termoNormalizado) ||
      metodo.tagline.toLowerCase().includes(termoNormalizado) ||
      metodo.moagem.toLowerCase().includes(termoNormalizado) ||
      metodo.descricao.toLowerCase().includes(termoNormalizado);

    const bateDificuldade =
      dificuldade === 'Todas' || metodo.dificuldade === dificuldade;

    return bateBusca && bateDificuldade;
  });

  return (
    <div className="container page-content">
      <section className="hero">
        <span className="hero-kicker">Laboratório de Extração</span>
        <h1>Escolha seu método e prepare o café na medida certa</h1>
        <p>
          Explore perfis sensoriais, calcule a proporção ideal entre pó e água e
          acompanhe cada etapa com cronômetro guiado.
        </p>
      </section>

      {aviso && (
        <FeedbackAlert
          tipo={aviso.tipo}
          titulo={aviso.titulo}
          mensagem={aviso.mensagem}
          onFechar={() => setAviso(null)}
        />
      )}

      <SearchBar
        busca={busca}
        onBuscaChange={setBusca}
        dificuldade={dificuldade}
        onDificuldadeChange={setDificuldade}
        onLimpar={limparFiltros}
      />

      {carregando ? (
        <Loader mensagem="Carregando catálogo de métodos..." />
      ) : metodosFiltrados.length === 0 ? (
        <FeedbackAlert
          tipo="warning"
          titulo="Nenhum método encontrado"
          mensagem="Não encontramos nenhum preparo com os filtros informados. Tente outro termo ou limpe a busca."
        >
          <div className="alert-actions">
            <Button variant="secondary" onClick={limparFiltros}>
              Mostrar todos os métodos
            </Button>
          </div>
        </FeedbackAlert>
      ) : (
        <>
          <p className="results-count">
            Exibindo <strong>{metodosFiltrados.length}</strong> de{' '}
            <strong>{metodos.length}</strong> métodos
          </p>

          <section className="methods-grid">
            {metodosFiltrados.map((metodo) => (
              <MethodCard
                key={metodo.id}
                metodo={metodo}
                isFavorito={favoritos.includes(metodo.id)}
                onToggleFavorito={handleToggleFavorito}
              />
            ))}
          </section>
        </>
      )}
    </div>
  );
}