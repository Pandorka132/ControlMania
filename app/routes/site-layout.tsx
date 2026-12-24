import {useEffect, useState} from "react";
import {Link, NavLink, Outlet} from "react-router";
import {profile} from "../data/profile";
import {IconClose, IconMenu, IconMoon, IconSun} from "../components/icons";

const navItems = [
    {to: "/", label: "Kezdőlap"},
    {to: "/szolgaltatasok/felelos-muszaki-vezetes", label: "Felelős műszaki vezetés"},
    {to: "/szolgaltatasok/ingatlan-ertekbecsles", label: "Ingatlan-értékbecslés"},
];

export function meta() {
    return [{title: `ControlMania | ${profile.title}`}, {name: "description", content: "30 év építészmérnöki tapasztalat. Felelős műszaki vezetés és ingatlan-értékbecslés."}];
}

type Theme = "light" | "dark";

export default function SiteLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState<Theme>("light");
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem("controlmania-theme");
        const initialTheme: Theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        setTheme(initialTheme);
        document.documentElement.classList.toggle("dark", initialTheme === "dark");
    }, []);

    function toggleTheme() {
        const nextTheme: Theme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        window.localStorage.setItem("controlmania-theme", nextTheme);
    }

    return <div className="site-shell">
        <a className="skip-link" href="#main-content">Ugrás a tartalomra</a>
        <header className="site-header"><div className="page-width header-inner">
            <Link viewTransition className="brand" to="/" onClick={closeMenu}>Control<span>Mania</span><i aria-hidden="true">.</i></Link>
            <nav id="main-navigation" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Fő navigáció">
                {navItems.map(item => <NavLink viewTransition key={item.to} to={item.to} onClick={closeMenu} className={({isActive}) => isActive ? "nav-link is-active" : "nav-link"}>{item.label}</NavLink>)}
                <NavLink viewTransition className={({isActive}) => isActive ? "nav-contact is-active" : "nav-contact"} to="/kapcsolat" onClick={closeMenu}>Kapcsolat</NavLink>
            </nav>
            <div className="header-actions"><button className="icon-button" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Világos mód bekapcsolása" : "Sötét mód bekapcsolása"} title={theme === "dark" ? "Világos mód" : "Sötét mód"}>{theme === "dark" ? <IconSun/> : <IconMoon/>}</button>
                <button className="icon-button menu-button" type="button" aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <IconClose/> : <IconMenu/>}</button></div>
        </div></header>
        <main id="main-content" className="route-content"><Outlet/></main>
        <footer className="site-footer"><div className="page-width footer-inner"><Link className="footer-brand" to="/">ControlMania<span>.</span></Link><p>{profile.name} · {profile.title}</p><p>© {new Date().getFullYear()} ControlMania</p></div></footer>
    </div>;
}
