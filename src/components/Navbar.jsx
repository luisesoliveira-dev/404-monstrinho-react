import { useState } from "react";

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const toggleMenu = () => {
    const novoEstado = !menuAberto;
    setMenuAberto(novoEstado);
    document.body.style.overflow = novoEstado ? "hidden" : "";
  };

  return (
    <nav
      className={`navbar-completa ${menuAberto ? "menu-aberto" : ""}`}
      aria-label="Navegação Principal"
    >
      <div className="logo-nav">Pelucias & Cia</div>

      <button
        className="menu-icon"
        onClick={toggleMenu}
        aria-expanded={menuAberto}
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
      >
        {menuAberto ? "✕" : "☰"}
      </button>

      <ul className={`links-nav ${menuAberto ? "ativo" : ""}`}>
        <li>
          <a href="/" className="link-item" onClick={toggleMenu}>
            Início
          </a>
        </li>
        <li>
          <a href="/produtos" className="link-item" onClick={toggleMenu}>
            Produtos
          </a>
        </li>
        <li>
          <a href="/sobre" className="link-item" onClick={toggleMenu}>
            Sobre Nós
          </a>
        </li>
        <li>
          <a href="/contato" className="link-item" onClick={toggleMenu}>
            Contato
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
