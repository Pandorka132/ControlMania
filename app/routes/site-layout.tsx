import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const navItems = [
  { to: "/szolgaltatasok/felelos-muszaki-vezetes", label: "FMV" },
  { to: "/szolgaltatasok/ingatlan-ertekbecsles", label: "Ingatlan-értékbecslés" },
  { to: "/bemutatkozas", label: "Bemutatkozás" },
];

export function meta() {
  return [
    { title: "ControlMania | Műszaki szakértelem, biztos döntések" },
    { name: "description", content: "Felelős műszaki vezetés és ingatlan-értékbecslés – átlátható szakmai támogatás az építkezés és az ingatlanügyletek során." },
  ];
}

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Ugrás a tartalomra</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="ControlMania – főoldal">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span className="brand-word">control<span>mania</span><small>MŰSZAKI SZAKÉRTELEM</small></span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Fő navigáció">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="nav-contact" to="/kapcsolat" onClick={closeMenu}>
              Kapcsolat <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </header>
      <main id="main-content" key={location.pathname} className="page-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <Link className="brand brand-footer" to="/">
              <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
              <span className="brand-word">control<span>mania</span><small>MŰSZAKI SZAKÉRTELEM</small></span>
            </Link>
            <p className="footer-note">Átgondolt műszaki megoldások.<br />Megalapozott ingatlanügyi döntések.</p>
          </div>
          <div className="footer-links">
            <span className="footer-label">FELFEDEZÉS</span>
            <Link to="/szolgaltatasok/felelos-muszaki-vezetes">Felelős műszaki vezetés</Link>
            <Link to="/szolgaltatasok/ingatlan-ertekbecsles">Ingatlan-értékbecslés</Link>
            <Link to="/bemutatkozas">Bemutatkozás</Link>
            <Link to="/kapcsolat">Kapcsolat</Link>
          </div>
          <div className="footer-cta">
            <span className="footer-label">KÖVETKEZŐ LÉPÉS</span>
            <p>Beszéljük át, miben segíthetek.</p>
            <Link className="footer-arrow" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ControlMania</span>
          <span>Műszaki szakértelem, emberi hozzáállással.</span>
        </div>
      </footer>
    </div>
  );
}
