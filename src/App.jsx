import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import MethodDetail from './pages/MethodDetail';
import GuidedBrew from './pages/GuidedBrew';
import Favorites from './pages/Favorites';
import NotFound from './pages/NotFound';

const STORAGE_KEY = 'brewlab_favoritos';

function carregarFavoritosSalvos() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    return salvo ? JSON.parse(salvo) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [favoritos, setFavoritos] = useState(carregarFavoritosSalvos);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
    } catch {
      // Ignora erro caso o navegador bloqueie o localStorage
    }
  }, [favoritos]);

  const handleToggleFavorito = (metodo) => {
    setFavoritos((listaAtual) =>
      listaAtual.includes(metodo.id)
        ? listaAtual.filter((itemId) => itemId !== metodo.id)
        : [...listaAtual, metodo.id]
    );
  };

  const handleLimparFavoritos = () => {
    setFavoritos([]);
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  favoritos={favoritos}
                  onToggleFavorito={handleToggleFavorito}
                />
              }
            />
            <Route
              path="/metodo/:id"
              element={
                <MethodDetail
                  favoritos={favoritos}
                  onToggleFavorito={handleToggleFavorito}
                />
              }
            />
            <Route path="/preparo/:id" element={<GuidedBrew />} />
            <Route
              path="/favoritos"
              element={
                <Favorites
                  favoritos={favoritos}
                  onToggleFavorito={handleToggleFavorito}
                  onLimparFavoritos={handleLimparFavoritos}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container footer-content">
            <p>CafeLab — Guia interativo de métodos de preparo de café</p>
            <span>Desenvolvido com React e React Router</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}