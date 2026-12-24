import {Link} from "react-router";
import type {Route} from "./+types/home";
import {profile} from "../data/profile";
import {IconArrowUpRight} from "../components/icons";

export function meta({}: Route.MetaArgs) {
    return [
        {title: `ControlMania | ${profile.title}`},
        {name: "description", content: "Építészmérnöki szolgáltatások: felelős műszaki vezetés és ingatlan-értékbecslés."},
    ];
}

const services = [
    {number: "01", title: "Felelős műszaki vezetés", description: "Építési kivitelezések szakmai irányítása és a munkafolyamatok követése.", href: "/szolgaltatasok/felelos-muszaki-vezetes"},
    {number: "02", title: "Ingatlan-értékbecslés", description: "Meglévő ingatlanok értékének meghatározása műszaki és piaci szempontok alapján.", href: "/szolgaltatasok/ingatlan-ertekbecsles"},
];

export default function Home({}: Route.ComponentProps) {
    return <>
        <section className="home-hero page-width">
            <div className="home-hero-copy">
                <p className="eyebrow"><span className="eyebrow-dot"/> Építészmérnöki szolgáltatások</p>
                <h1>Felelős műszaki vezetés <em>és</em> ingatlan-értékbecslés<span className="heading-dot">.</span></h1>
                <p className="hero-description">Építési projektek műszaki vezetése és meglévő ingatlanok értékbecslése, építészmérnöki tapasztalattal.</p>
                <Link viewTransition className="button button-primary" to="/kapcsolat">Kapcsolatfelvétel <IconArrowUpRight/></Link>
            </div>
            <aside className="profile-panel" aria-label="Szakember">
                <div className="profile-panel-top"><span>CONTROLMANIA</span></div>
                <img src={profile.portrait} alt="Helyőrző a szakember portréfotójának" width="640" height="800"/>
                <div className="profile-panel-info"><div><p>{profile.title}</p><h2>{profile.name}</h2></div><span>{profile.experience}</span></div>
            </aside>
        </section>
        <section className="services-section">
            <div className="page-width section-layout">
                <div className="section-heading"><p className="eyebrow">Szakterületek</p><h2>Szolgáltatások</h2><p>Válassza ki, melyik területről szeretne többet megtudni.</p></div>
                <div className="service-list">
                    {services.map(service => <Link viewTransition className="service-row" key={service.href} to={service.href}>
                        <span className="row-number">{service.number}</span><div><h3>{service.title}</h3><p>{service.description}</p><span className="text-link">Részletek</span></div><IconArrowUpRight className="row-arrow"/>
                    </Link>)}
                </div>
            </div>
        </section>
    </>;
}
