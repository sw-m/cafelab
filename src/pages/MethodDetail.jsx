import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import dadosCafe from '../dadosCafe.json';
import Button from '../components/Button';
import InfoTooltip from '../components/InfoTooltip';
import FeedbackAlert from '../components/FeedbackAlert';
import Loader from '../components/Loader';
import MethodCard from '../components/MethodCard';

export default function MethodDetail({ favoritos, onToggleFavorito }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [metodo, setMetodo] = useState(null);
  const [idCarregado, setIdCarregado] = useState(null);
  const [gramasCafe, setGramasCafe] = useState(20);
  const [proporcao, setProporcao] = useState(15);
  const [aviso, setAviso] = useState(null);

  const carregando = idCarregado !== id;

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setTimeout(() => {
      const encontrado = dadosCafe.find((item) => item.id === id) || null;
      setMetodo(encontrado);
      if (encontrado) {
        setGramasCafe(encontrado.pesoEmGramas);
        setProporcao(encontrado.proporcao);
      }
      setAviso(null);
      setIdCarregado(id);
    }, 250);

    return () => clearTimeout(timer);
  }, [id]);

  if (carregando) {
    return (
      <div className="container page-content">
        <Loader mensagem="Carregando detalhes do método..." />
      </div>
    );
  }

  if (!metodo) {
    return (
      <div className="container page-content">
        <FeedbackAlert
          tipo="error"
          titulo="Método não encontrado"
          mensagem={`Não localizamos nenhuma receita com o identificador "${id}".`}
        >
          <div className="alert-actions">
            <Button variant="primary" onClick={() => navigate('/')}>
              Voltar para o catálogo
            </Button>
          </div>
        </FeedbackAlert>
      </div>
    );
  }

  const aguaTotalMl = Math.round(gramasCafe * proporcao);
  const isFavorito = favoritos.includes(metodo.id);
  const outrosMetodos = dadosCafe
    .filter((item) => item.id !== metodo.id)
    .slice(0, 3);

  const restaurarPadrao = () => {
    setGramasCafe(metodo.pesoEmGramas);
    setProporcao(metodo.proporcao);
    setAviso({
      tipo: 'info',
      titulo: 'Receita restaurada',
      mensagem: `Valores redefinidos para ${metodo.pesoEmGramas}g na proporção 1:${metodo.proporcao}.`,
    });
  };

  const handleFavoritar = () => {
    onToggleFavorito(metodo);
    setAviso({
      tipo: isFavorito ? 'info' : 'success',
      titulo: isFavorito ? 'Removido dos favoritos' : 'Receita favoritada!',
      mensagem: isFavorito
        ? `${metodo.nome} foi removido de Minhas Receitas.`
        : `${metodo.nome} foi salvo em Minhas Receitas.`,
    });
  };

  const iniciarPreparo = () => {
    navigate(`/preparo/${metodo.id}`, {
      state: {
        gramasCafe,
        proporcao,
        aguaTotalMl,
      },
    });
  };

  return (
    <div
      className="container page-content"
      style={{ '--accent-color': metodo.cor }}
    >
      <div className="page-top-actions">
        <Button variant="outline" onClick={() => navigate('/')}>
          ← Voltar aos métodos
        </Button>

        <Button
          variant={isFavorito ? 'secondary' : 'outline'}
          onClick={handleFavoritar}
        >
          {isFavorito ? '★ Salvo nas receitas' : '☆ Favoritar método'}
        </Button>
      </div>

      {aviso && (
        <FeedbackAlert
          tipo={aviso.tipo}
          titulo={aviso.titulo}
          mensagem={aviso.mensagem}
          onFechar={() => setAviso(null)}
        />
      )}

      <section className="detail-header-card">
        <span className="badge-difficulty">{metodo.dificuldade}</span>
        <h1>{metodo.nome}</h1>
        <p className="detail-tagline">{metodo.tagline}</p>
        <p className="detail-description">{metodo.descricao}</p>

        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-label">Moagem</span>
            <strong>{metodo.moagem}</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">Intensidade</span>
            <strong>{metodo.intensidade}</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">
              Temperatura
              <InfoTooltip texto="Água muito fervente pode extrair amargor excessivo; respeite a faixa sugerida." />
            </span>
            <strong>{metodo.temperatura}°C</strong>
          </div>
          <div className="spec-item">
            <span className="spec-label">
              Pré-infusão (Bloom)
              <InfoTooltip texto={metodo.glossario.bloom} />
            </span>
            <strong>{metodo.passos[0].duracaoSegundos}s</strong>
          </div>
        </div>
      </section>

      <section className="calculator-card">
        <div className="calculator-header">
          <div>
            <h2>Calculadora de Extração</h2>
            <p>Ajuste a quantidade de pó ou a proporção para recalcular automaticamente.</p>
          </div>
          <Button variant="outline" onClick={restaurarPadrao}>
            Restaurar padrão
          </Button>
        </div>

        <div className="calculator-controls">
          <div className="control-group">
            <label htmlFor="coffee-grams">
              Café moído: <strong>{gramasCafe} g</strong>
            </label>
            <input
              id="coffee-grams"
              type="range"
              min="8"
              max="50"
              step="1"
              value={gramasCafe}
              onChange={(e) => setGramasCafe(Number(e.target.value))}
            />
            <div className="range-bounds">
              <span>8 g</span>
              <span>50 g</span>
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="coffee-ratio" className="label-with-tooltip">
              <span>
                Proporção: <strong>1:{proporcao}</strong>
              </span>
              <InfoTooltip texto={metodo.glossario.proporcao} />
            </label>
            <input
              id="coffee-ratio"
              type="range"
              min={metodo.id === 'espresso' ? 1 : 8}
              max={metodo.id === 'espresso' ? 4 : 18}
              step="1"
              value={proporcao}
              onChange={(e) => setProporcao(Number(e.target.value))}
            />
            <div className="range-bounds">
              <span>{metodo.id === 'espresso' ? '1:1 (Ristretto)' : '1:8 (Forte)'}</span>
              <span>{metodo.id === 'espresso' ? '1:4 (Lungo)' : '1:18 (Suave)'}</span>
            </div>
          </div>
        </div>

        <div className="calculator-summary">
          <div className="summary-pill">
            <span>Café</span>
            <strong>{gramasCafe} g</strong>
          </div>
          <div className="summary-pill">
            <span>{metodo.id === 'espresso' ? 'Rendimento alvo' : 'Água total'}</span>
            <strong>{aguaTotalMl} ml</strong>
          </div>
          <div className="summary-pill">
            <span>Tempo estimado</span>
            <strong>
              {metodo.tempoTotalSegundos < 60
                ? `${metodo.tempoTotalSegundos}s`
                : `${Math.floor(metodo.tempoTotalSegundos / 60)}m ${
                    metodo.tempoTotalSegundos % 60
                  }s`}
            </strong>
          </div>
        </div>

        <div className="steps-preview">
          <h3>Etapas calculadas para esta receita</h3>
          <ol className="steps-list">
            {metodo.passos.map((passo, index) => {
              const mlPasso = Math.round(aguaTotalMl * passo.percentualAgua);
              return (
                <li key={passo.titulo} className="step-preview-item">
                  <div className="step-preview-top">
                    <strong>
                      {index + 1}. {passo.titulo}
                    </strong>
                    <span className="step-badge">
                      {passo.duracaoSegundos}s
                      {mlPasso > 0 ? ` • ${mlPasso} ml` : ''}
                    </span>
                  </div>
                  <p>{passo.instrucao}</p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="calculator-cta">
          <Button variant="primary" onClick={iniciarPreparo}>
            Iniciar preparo guiado com cronômetro →
          </Button>
        </div>
      </section>

      <section className="related-section">
        <h2>Explore outros métodos</h2>
        <div className="methods-grid">
          {outrosMetodos.map((outro) => (
            <MethodCard
              key={outro.id}
              metodo={outro}
              isFavorito={favoritos.includes(outro.id)}
              onToggleFavorito={onToggleFavorito}
              compacto
            />
          ))}
        </div>
      </section>
    </div>
  );
}