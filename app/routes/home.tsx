import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ControlMania | Felelős műszaki vezetés és ingatlan-értékbecslés" },
    { name: "description", content: "Szakmai támogatás építkezéshez és ingatlanügyekhez. Felelős műszaki vezetés és ingatlan-értékbecslés." },
  ];
}

const services = [
  { number: "01", title: "Felelős műszaki vezetés", description: "Szakszerű műszaki irányítás és ellenőrzés az építési folyamat során. Hogy a kivitelezés ne csak elkészüljön, hanem megfelelően készüljön el.", href: "/szolgaltatasok/felelos-muszaki-vezetes", tag: "ÉPÍTKEZÉS · KIVITELEZÉS" },
  { number: "02", title: "Ingatlan-értékbecslés", description: "Meglévő lakó- és egyéb ingatlanok értékének szakmai meghatározása, átlátható szempontok és megalapozott piaci megközelítés alapján.", href: "/szolgaltatasok/ingatlan-ertekbecsles", tag: "MEGLÉVŐ INGATLANOK" },
];

export default function Home({}: Route.ComponentProps) {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> MŰSZAKI SZAKÉRTELEM · INGATLANÜGYEK</div>
        <h1>Biztos alapok.<br /><em>Jó döntések.</em></h1>
        <p className="hero-lead">Az építkezés minden részlete számít. Egy ingatlan értékének megítélése pedig valódi szakértelmet kíván. Ebben nyújtok átlátható, megbízható szakmai támogatást.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/szolgaltatasok/felelos-muszaki-vezetes">Felelős műszaki vezetés <span aria-hidden="true">↗</span></Link><Link className="text-link" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link></div>
        <div className="hero-footnote"><span className="footnote-dot" /> SZAKMAI FIGYELEM, A TERVEZÉSTŐL A MEGVALÓSULÁSIG</div>
      </div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=85" alt="Letisztult, modern családi ház építészeti részlete" /><div className="image-caption"><span>01 / 02</span><span>ÉRTÉK · MINŐSÉG · BIZTONSÁG</span></div><div className="hero-stamp"><span className="stamp-top">CONTROL</span><span className="stamp-symbol">C<span>↗</span></span><span className="stamp-bottom">MANIA · ENGINEERING</span></div></div>
      <div className="hero-index">01 — SZAKMAI TÁMOGATÁS</div>
    </section>
    <section className="intro-section section-wrap"><div className="section-kicker">01 <span>—</span> AMIBEN SEGÍTHETEK</div><div className="intro-content"><h2>Az épített környezet<br />értéke a <em>részletekben</em> rejlik.</h2><p>A jó műszaki döntésekhez nem elég a szabályokat ismerni. Fontos a folyamatok átlátása, a körültekintő ellenőrzés és az, hogy minden kérdésre érthető válasz szülessen.</p></div></section>
    <section className="services-section"><div className="section-wrap"><div className="section-heading"><div><div className="section-kicker">02 <span>—</span> SZOLGÁLTATÁSOK</div><h2>Két terület.<br /><em>Közös alap: szakértelem.</em></h2></div><p>Más-más élethelyzet, eltérő feladat – a cél mindkét esetben ugyanaz: megalapozott döntést hozni.</p></div><div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><span className="service-tag">{service.tag}</span></div><div className="service-icon" aria-hidden="true">{service.number === "01" ? "⌁" : "◇"}</div><h3>{service.title}</h3><p>{service.description}</p><Link className="card-link" to={service.href}>A szolgáltatás részletei <span aria-hidden="true">↗</span></Link></article>)}</div></div></section>
    <section className="approach-section section-wrap"><div className="approach-image"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85" alt="Építészeti tervrajzok és műszaki dokumentáció egy asztalon" loading="lazy" /><div className="vertical-note">PRECIZITÁS MINDEN LÉPÉSBEN</div></div><div className="approach-copy"><div className="section-kicker">03 <span>—</span> A MEGKÖZELÍTÉS</div><h2>Nem csak a végeredmény.<br /><em>Az odavezető út is számít.</em></h2><p>Egy építési projekt vagy ingatlanügylet sok kérdést vet fel. A feladatom, hogy a műszaki szempontokat rendszerezetten, érthetően és a konkrét helyzethez igazítva kezeljük.</p><ul className="principle-list"><li><span>01</span><div><strong>Átlátható folyamat</strong><small>Világos szempontok és követhető lépések.</small></div></li><li><span>02</span><div><strong>Körültekintő szakmai munka</strong><small>A részletek ellenőrzése és a lényeg kiemelése.</small></div></li><li><span>03</span><div><strong>Érthető kommunikáció</strong><small>Közérthető válaszok, felesleges körök nélkül.</small></div></li></ul><Link className="text-link" to="/bemutatkozas">Ismerjen meg <span aria-hidden="true">↗</span></Link></div></section>
    <section className="closing-cta"><div className="closing-inner"><div className="section-kicker">04 <span>—</span> KÖVETKEZŐ LÉPÉS</div><h2>Van egy megoldandó<br />műszaki kérdése?</h2><p>Vegyük át a feladatot és nézzük meg, hogyan tudok segíteni.</p><Link className="button button-light" to="/kapcsolat">Beszéljünk róla <span aria-hidden="true">↗</span></Link><span className="cta-watermark" aria-hidden="true">C.</span></div></section>
  </>;
}
