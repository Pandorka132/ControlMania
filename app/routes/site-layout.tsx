import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

const navItems = [
    { to: "/", label: "Home"},
    { to: "/szolgaltatasok/felelos-muszaki-vezetes", label: "Felelős műszaki vezetés" },
    { to: "/szolgaltatasok/ingatlan-ertekbecsles", label: "Ingatlan-értékbecslés" },
];

export function meta() {
    return [
      { title: "ControlMania | Építészmérnök" },
      { name: "description", content: "30 év építészmérnöki tapasztalat. Felelős műszaki vezetés és ingatlan-értékbecslés." },
    ];
}

export default function SiteLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-stone-950 focus:px-4 focus:py-3 focus:text-white" href="#main-content">Ugrás a tartalomra</a>
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between px-6">
          <Link className="text-xl font-semibold tracking-tight" to="/" onClick={closeMenu}>ControlMania</Link>
          <button className="border border-stone-300 px-3 py-2 text-sm md:hidden" type="button" aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "Bezárás" : "Menü"}</button>
          <nav className={menuOpen ? "absolute inset-x-0 top-18 z-40 flex flex-col gap-1 border-b border-stone-200 bg-white p-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0" : "hidden md:flex md:items-center md:gap-8"} aria-label="Fő navigáció">
            {navItems.map(item => <NavLink key={item.to} to={item.to} onClick={closeMenu} className={({isActive}) => `py-2 text-sm hover:text-stone-950 ${isActive ? "font-semibold text-stone-950" : "text-stone-600"}`}>{item.label}</NavLink>)}
            <Link className="mt-2 bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 md:mt-0" to="/kapcsolat" onClick={closeMenu}>Kapcsolat</Link>
          </nav>
        </div>
      </header>
      <main id="main-content"><Outlet /></main>
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-7 text-xs text-stone-500 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} ControlMania</span>
          <span>Építészmérnök · 30 év szakmai tapasztalat</span>
        </div>
      </footer>
    </div>
  );
}
