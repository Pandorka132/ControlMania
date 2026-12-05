import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const navItems = [
  { to: "/szolgaltatasok/felelos-muszaki-vezetes", label: "FMV" },
  { to: "/szolgaltatasok/ingatlan-ertekbecsles", label: "Ingatlan-értékbecslés" },
  { to: "/bemutatkozas", label: "Bemutatkozás" },
];

export function meta() {
  return [
    { title: "ControlMania | Építészmérnöki tapasztalat, műszaki szakértelem" },
    { name: "description", content: "Három évtized építészmérnöki tapasztalat, felelős műszaki vezetés és meglévő ingatlanok értékbecslése." },
  ];
}

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-stone-950 focus:px-4 focus:py-3 focus:text-white" href="#main-content">Ugrás a tartalomra</a>
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link className="group flex items-center gap-3" to="/" onClick={closeMenu} aria-label="ControlMania – főoldal">
            <span className="grid size-10 place-items-center border border-emerald-900/30 text-lg font-semibold text-emerald-900">C.</span>
            <span className="text-lg font-bold tracking-tight">control<span className="text-emerald-800">mania</span><small className="mt-0.5 block text-[9px] font-semibold tracking-[.22em] text-stone-500">ÉPÍTÉSZMÉRNÖKI SZAKÉRTELEM</small></span>
          </Link>
          <button className="grid size-11 place-items-center border border-stone-300 md:hidden" type="button" aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
          <nav className={menuOpen ? "absolute left-0 right-0 top-20 flex flex-col gap-1 border-b border-stone-200 bg-stone-50 p-5 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none" : "hidden md:flex md:items-center md:gap-8"} aria-label="Fő navigáció">
            {navItems.map(item => <NavLink key={item.to} to={item.to} onClick={closeMenu} className={({isActive}) => `py-3 text-sm transition hover:text-emerald-800 md:py-2 ${isActive ? "font-semibold text-emerald-900" : "text-stone-600"}`}>{item.label}</NavLink>)}
            <Link className="mt-2 inline-flex items-center justify-between gap-5 bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 md:mt-0" to="/kapcsolat" onClick={closeMenu}>Kapcsolat <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>
      <main id="main-content" key={location.pathname}><Outlet /></main>
      <footer className="bg-stone-950 text-stone-200">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link className="text-xl font-bold tracking-tight text-white" to="/">control<span className="text-emerald-400">mania</span></Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-stone-400">Három évtized építészmérnöki tapasztalat. Műszaki szemlélet, megalapozott döntések.</p>
          </div>
          <div className="flex flex-col items-start gap-3 text-sm">
            <span className="mb-2 text-xs font-semibold tracking-[.18em] text-stone-500">OLDALAK</span>
            <Link className="hover:text-white" to="/bemutatkozas">Bemutatkozás</Link>
            <Link className="hover:text-white" to="/szolgaltatasok/felelos-muszaki-vezetes">Felelős műszaki vezetés</Link>
            <Link className="hover:text-white" to="/szolgaltatasok/ingatlan-ertekbecsles">Ingatlan-értékbecslés</Link>
            <Link className="hover:text-white" to="/kapcsolat">Kapcsolat</Link>
          </div>
          <div>
            <span className="text-xs font-semibold tracking-[.18em] text-stone-500">KÖVETKEZŐ LÉPÉS</span>
            <p className="mt-4 text-lg font-medium text-white">Beszéljük át, miben segíthetek.</p>
            <Link className="mt-5 inline-flex items-center gap-4 border-b border-emerald-700 pb-2 text-sm hover:text-emerald-300" to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-stone-500 sm:px-8 md:flex-row md:justify-between">
            <span>© {new Date().getFullYear()} ControlMania</span><span>Építészmérnöki tapasztalat, emberi hozzáállással.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
