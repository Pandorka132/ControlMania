import { Link } from "react-router";
import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kapcsolat | ControlMania" },
    { name: "description", content: "Vegye fel a kapcsolatot felelős műszaki vezetés vagy ingatlan-értékbecslés ügyében." },
  ];
}

export default function Contact({}: Route.ComponentProps) {
  return (
    <>
      <section className="contact-hero section-wrap">
        <div className="eyebrow"><span className="eyebrow-line" /> KAPCSOLAT</div>
        <h1>Minden jó együttműködés<br /><em>egy beszélgetéssel kezdődik.</em></h1>
        <p className="hero-lead">Írja össze röviden, milyen feladatban kérne szakmai segítséget. Az első egyeztetés során tisztázhatjuk a részleteket és a lehetséges következő lépéseket.</p>
      </section>
      <section className="contact-content section-wrap">
        <div className="contact-aside">
          <div className="section-kicker">01 <span>—</span> MIBEN SEGÍTHETEK?</div>
          <h2>Keressük meg<br /><em>a megfelelő irányt.</em></h2>
          <p>Válassza ki, melyik területhez kapcsolódik a megkeresése, és készüljön fel néhány alapinformációval a projektről vagy az ingatlanról.</p>
          <div className="contact-service-links">
            <Link to="/szolgaltatasok/felelos-muszaki-vezetes"><span>01</span> Felelős műszaki vezetés <b>↗</b></Link>
            <Link to="/szolgaltatasok/ingatlan-ertekbecsles"><span>02</span> Ingatlan-értékbecslés <b>↗</b></Link>
          </div>
        </div>
        <div className="contact-details">
          <div className="contact-detail-card">
            <span className="contact-symbol">↗</span>
            <div><small>KAPCSOLATFELVÉTEL</small><h3>Az elérhetőségek feltöltésre várnak.</h3><p>A telefonszám és e-mail-cím megadása után ez az oldal közvetlen kapcsolatfelvételi pontként használható.</p></div>
          </div>
          <div className="contact-detail-note"><span>FONTOS</span><p>A pontos ajánlathoz érdemes előre összegyűjteni a projekt vagy az ingatlan alapadatait, illetve a rendelkezésre álló dokumentumokat.</p></div>
        </div>
      </section>
      <section className="closing-cta"><div className="closing-inner"><div className="section-kicker">02 <span>—</span> CONTROLMANIA</div><h2>Műszaki kérdésből<br />legyen tiszta terv.</h2><p>Felelős műszaki vezetés és ingatlan-értékbecslés.</p><Link className="button button-light" to="/">Vissza a főoldalra <span aria-hidden="true">↗</span></Link><span className="cta-watermark" aria-hidden="true">C.</span></div></section>
    </>
  );
}
