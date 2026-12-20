import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [menuAberto, setMenuAberto] = useState(false);

  const rotaAtiva = (caminho) => {
    if (caminho === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(caminho);
  };

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo" onClick={fecharMenu}>
          <span className="logo-icon" aria-hidden="true">☕</span>
          <span className="logo-text">CafeLab</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuAberto((atual) => !atual)}
          aria-label="Abrir ou fechar menu de navegação"
        >
          {menuAberto ? '✕' : '☰'}
        </button>

        <nav className={`nav ${menuAberto ? 'nav-open' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${rotaAtiva('/') ? 'active' : ''}`}
            onClick={fecharMenu}
          >
            Métodos
          </Link>
          <Link
            to="/favoritos"
            className={`nav-link ${rotaAtiva('/favoritos') ? 'active' : ''}`}
            onClick={fecharMenu}
          >
            Minhas Receitas
          </Link>
        </nav>
      </div>
    </header>
  );
}