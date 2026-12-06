import {isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration} from "react-router";
import type {Route} from "./+types/root";
import "./app.css";
import {IconArrowUpRight} from "./components/icons";

export const links: Route.LinksFunction = () => [
    {rel: "preconnect", href: "https://fonts.googleapis.com"},
    {rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous"},
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
    },
];

export function Layout({children}: { children: React.ReactNode }) {
    return <html lang="hu">
    <head>
        <meta charSet="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="theme-color" content="#f6f7f4"/>
        <Meta/><Links/></head>
    <body>{children}<ScrollRestoration/><Scripts/></body>
    </html>;
}

export default function App() {
    return <Outlet/>;
}

export function ErrorBoundary({error}: Route.ErrorBoundaryProps) {
    const isNotFound = isRouteErrorResponse(error) && error.status === 404;
    return <main className="error-page"><span className="eyebrow">CONTROLMANIA</span>
        <h1>{isNotFound ? "Ez az oldal nem található." : "Valami félrement."}</h1>
        <p>{isNotFound ? "A keresett oldal lehet, hogy már nem létezik." : "Kérjük, próbálja újra később."}</p><a
            className="button button-dark" href="/">Vissza a főoldalra <IconArrowUpRight className="size-4"/></a></main>;
}
