import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import dadosCafe from '../dadosCafe.json';
import Button from '../components/Button';
import ConfirmModal from '../components/ConfirmModal';
import FeedbackAlert from '../components/FeedbackAlert';
import InfoTooltip from '../components/InfoTooltip';

function formatarRelogio(segundos) {
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`;
}

export default function GuidedBrew() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const metodo = dadosCafe.find((item) => item.id === id);

  const [tempoDecorrido, setTempoDecorrido] = useState(0);
  const [rodando, setRodando] = useState(false);
  const [modalCancelarAberto, setModalCancelarAberto] = useState(false);

  const duracaoTotal = metodo
    ? metodo.passos.reduce((soma, passo) => soma + passo.duracaoSegundos, 0)
    : 0;

  const concluido = metodo ? tempoDecorrido >= duracaoTotal : false;

  useEffect(() => {
    if (!rodando || concluido || !metodo) {
      return;
    }

    const intervalo = setInterval(() => {
      setTempoDecorrido((atual) => Math.min(atual + 1, duracaoTotal));
    }, 1000);

    return () => clearInterval(intervalo);
  }, [rodando, concluido, metodo, duracaoTotal]);

  if (!metodo) {
    return (
      <div className="container page-content">
        <FeedbackAlert
          tipo="error"
          titulo="Receita indisponível"
          mensagem="O método selecionado para preparo não foi encontrado."
        >
          <div className="alert-actions">
            <Button variant="primary" onClick={() => navigate('/')}>
              Voltar ao início
            </Button>
          </div>
        </FeedbackAlert>
      </div>
    );
  }

  // Lê os dados enviados pela calculadora via useLocation (ou usa o padrão se abrir a URL direto)
  const gramasCafe = location.state?.gramasCafe ?? metodo.pesoEmGramas;
  const proporcao = location.state?.proporcao ?? metodo.proporcao;
  const aguaTotalMl =
    location.state?.aguaTotalMl ?? Math.round(gramasCafe * proporcao);

  // Calcula os marcos acumulados de cada passo para descobrir a etapa atual
  let acumulado = 0;
  const passosComIntervalo = metodo.passos.map((passo) => {
    const inicio = acumulado;
    const fim = acumulado + passo.duracaoSegundos;
    acumulado = fim;
    return {
      ...passo,
      inicio,
      fim,
      aguaMl: Math.round(aguaTotalMl * passo.percentualAgua),
    };
  });

  const passoAtualIndex = concluido
    ? passosComIntervalo.length - 1
    : passosComIntervalo.findIndex(
        (passo) => tempoDecorrido >= passo.inicio && tempoDecorrido < passo.fim
      );

  const passoAtual = passosComIntervalo[passoAtualIndex] || passosComIntervalo[0];
  const segundosRestantesPasso = concluido
    ? 0
    : Math.max(0, passoAtual.fim - tempoDecorrido);

  const progressoPercentual =
    duracaoTotal > 0 ? Math.min(100, Math.round((tempoDecorrido / duracaoTotal) * 100)) : 0;

  const avancarPasso = () => {
    const proximo = passosComIntervalo[passoAtualIndex + 1];
    if (proximo) {
      setTempoDecorrido(proximo.inicio);
    } else {
      setTempoDecorrido(duracaoTotal);
      setRodando(false);
    }
  };

  const reiniciarPreparo = () => {
    setRodando(false);
    setTempoDecorrido(0);
  };

  const tentarSair = () => {
    if (tempoDecorrido > 0 && !concluido) {
      setRodando(false);
      setModalCancelarAberto(true);
    } else {
      navigate(`/metodo/${metodo.id}`);
    }
  };

  const confirmarCancelamento = () => {
    setModalCancelarAberto(false);
    navigate('/', {
      state: {
        aviso: {
          tipo: 'warning',
          titulo: 'Preparo interrompido',
          mensagem: `O cronômetro do método ${metodo.nome} foi cancelado antes do fim.`,
        },
      },
    });
  };

  return (
    <div
      className="container page-content"
      style={{ '--accent-color': metodo.cor }}
    >
      <div className="page-top-actions">
        <Button variant="outline" onClick={tentarSair}>
          ← Sair do preparo
        </Button>

        <span className="recipe-pill">
          {gramasCafe}g • {aguaTotalMl}ml (1:{proporcao}) • {metodo.temperatura}°C
          <InfoTooltip texto={metodo.glossario.bloom} />
        </span>
      </div>

      <section className="brew-panel">
        <span className="hero-kicker">Modo Preparo Guiado</span>
        <h1>{metodo.nome}</h1>

        {concluido ? (
          <FeedbackAlert
            tipo="success"
            titulo="Café pronto! Extração concluída."
            mensagem={`Você finalizou o preparo de ${metodo.nome} com ${gramasCafe}g de café e ${aguaTotalMl}ml de água.`}
          />
        ) : null}

        <div className="timer-display">
          <span className="timer-step-label">
            {concluido
              ? 'Todas as etapas concluídas'
              : `Etapa ${passoAtualIndex + 1} de ${passosComIntervalo.length}: ${passoAtual.titulo}`}
          </span>

          <div className="timer-clock">
            {concluido ? '00:00' : formatarRelogio(segundosRestantesPasso)}
          </div>

          <p className="timer-total-elapsed">
            Tempo total: {formatarRelogio(tempoDecorrido)} / {formatarRelogio(duracaoTotal)}
          </p>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progressoPercentual}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="progress-fill"
              style={{ width: `${progressoPercentual}%` }}
            />
          </div>
        </div>

        {!concluido && (
          <div className="current-step-box">
            <div className="current-step-header">
              <h2>{passoAtual.titulo}</h2>
              {passoAtual.aguaMl > 0 && (
                <span className="water-target-badge">
                  Despejar: {passoAtual.aguaMl} ml
                </span>
              )}
            </div>
            <p>{passoAtual.instrucao}</p>
          </div>
        )}

        <div className="timer-controls">
          {!concluido ? (
            <>
              <Button
                variant="primary"
                onClick={() => setRodando((atual) => !atual)}
              >
                {rodando ? 'Pausar cronômetro' : tempoDecorrido > 0 ? 'Retomar' : 'Iniciar preparo'}
              </Button>
              <Button variant="secondary" onClick={avancarPasso}>
                Próxima etapa →
              </Button>
              <Button
                variant="outline"
                onClick={reiniciarPreparo}
                disabled={tempoDecorrido === 0}
              >
                Reiniciar
              </Button>
            </>
          ) : (
            <>
              <Button variant="primary" onClick={reiniciarPreparo}>
                Preparar novamente
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  navigate('/', {
                    state: {
                      aviso: {
                        tipo: 'success',
                        titulo: 'Boa xícara!',
                        mensagem: `Preparo de ${metodo.nome} concluído com sucesso.`,
                      },
                    },
                  })
                }
              >
                Voltar ao catálogo
              </Button>
            </>
          )}
        </div>

        <ol className="timeline-steps">
          {passosComIntervalo.map((passo, index) => {
            const finalizado = concluido || tempoDecorrido >= passo.fim;
            const ativo = !concluido && index === passoAtualIndex;

            return (
              <li
                key={passo.titulo}
                className={`timeline-item ${ativo ? 'is-active' : ''} ${
                  finalizado ? 'is-done' : ''
                }`}
              >
                <div className="timeline-item-top">
                  <strong>
                    {finalizado ? '✓ ' : `${index + 1}. `}
                    {passo.titulo}
                  </strong>
                  <span>
                    {passo.duracaoSegundos}s
                    {passo.aguaMl > 0 ? ` • ${passo.aguaMl} ml` : ''}
                  </span>
                </div>
                <p>{passo.instrucao}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <ConfirmModal
        aberto={modalCancelarAberto}
        titulo="Interromper o preparo?"
        mensagem="O cronômetro ainda está em andamento. Deseja cancelar esta extração e voltar para a tela inicial?"
        textoConfirmar="Sim, interromper"
        textoCancelar="Continuar preparo"
        onConfirmar={confirmarCancelamento}
        onCancelar={() => setModalCancelarAberto(false)}
      />
    </div>
  );
}