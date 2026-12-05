import {useEffect, useState} from "react";
import {Link, NavLink, Outlet} from "react-router";
import {profile} from "../data/profile";

const navItems = [
    {to: "/", label: "Kezdőlap"},
    {to: "/szolgaltatasok/felelos-muszaki-vezetes", label: "Felelős műszaki vezetés"},
    {to: "/szolgaltatasok/ingatlan-ertekbecsles", label: "Ingatlan-értékbecslés"},
];

export function meta() {
    return [
        {title: `ControlMania | ${profile.title}`},
        {
            name: "description",
            content: "30 év építészmérnöki tapasztalat. Felelős műszaki vezetés és ingatlan-értékbecslés."
        },
    ];
}

type Theme = "light" | "dark";

export default function SiteLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState<Theme>("light");
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem("controlmania-theme");
        const initialTheme: Theme =
            savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light";

        setTheme(initialTheme);
        document.documentElement.classList.toggle("dark", initialTheme === "dark");
    }, []);

    function toggleTheme() {
        const nextTheme: Theme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        window.localStorage.setItem("controlmania-theme", nextTheme);
    }

    return (
        <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 transition-colors">
            <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-stone-950 focus:px-4 focus:py-3 focus:text-white"
               href="#main-content">Ugrás a tartalomra</a>
            <header className="site-header sticky top-0 z-50 border-b border-stone-200 bg-white">
                <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4">
                    <Link viewTransition className="text-xl font-semibold tracking-tight" to="/"
                          onClick={closeMenu}>ControlMania</Link>
                    <div className="flex items-center gap-2">
                        <button
                            className="inline-flex h-9 w-9 items-center justify-center border border-stone-300 text-lg transition theme-surface-hover rounded-md"
                            type="button"
                            onClick={toggleTheme}
                            aria-label={theme === "dark" ? "Világos mód bekapcsolása" : "Sötét mód bekapcsolása"}
                            title={theme === "dark" ? "Világos mód" : "Sötét mód"}
                        >
              <span aria-hidden="true">{theme === "dark" ?
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                       stroke="currentColor" className="size-5">
                      <path strokeLinecap="round" strokeLinejoin="round"
                            d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>
                  </svg>
                  :
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                       stroke="currentColor" className="size-5">
                      <path strokeLinecap="round" strokeLinejoin="round"
                            d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/>
                  </svg>
              }</span>
                        </button>
                        <button className="border border-stone-300 px-3 py-2 text-sm md:hidden" type="button"
                                aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"} aria-expanded={menuOpen}
                                onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "Bezárás" : "Menü"}</button>
                    </div>
                    <nav
                        className={menuOpen ? "absolute inset-x-0 top-18 z-40 flex flex-col gap-1 border-b border-stone-200 bg-white p-4 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:p-0" : "hidden md:flex md:items-center md:gap-5"}
                        aria-label="Fő navigáció">
                        {navItems.map(item => <NavLink viewTransition key={item.to} to={item.to} onClick={closeMenu}
                                                       className={({isActive}) => `theme-nav-item rounded-md px-2.5 py-1.5 text-sm font-medium ${isActive ? "is-active" : ""}`}>{item.label}</NavLink>)}
                        <Link viewTransition
                              className="mt-1 theme-nav-button px-3 py-2 text-sm font-medium transition-colors md:mt-0 rounded-md"
                              to="/kapcsolat" onClick={closeMenu}>Kapcsolat</Link>
                    </nav>
                </div>
            </header>
            <main id="main-content" className="route-content flex-1"><Outlet/></main>
            <footer className="mt-auto border-t border-stone-200 bg-white">
                <div
                    className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-7 text-xs text-stone-500 sm:flex-row sm:justify-between">
                    <span>© {new Date().getFullYear()} ControlMania</span>
                    <span>{profile.name} · {profile.title}</span>
                </div>
            </footer>
        </div>
    );
}
