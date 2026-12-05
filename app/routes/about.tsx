import { Link } from "react-router";
import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bemutatkozás | ControlMania" },
    { name: "description", content: "Szemlélet és szakmai hozzáállás a felelős műszaki vezetés és az ingatlan-értékbecslés területén." },
  ];
}

export default function About({}: Route.ComponentProps) {
  return (
    <>
      <section className="subhero about-hero">
        <div className="subhero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> BEMUTATKOZÁS</div>
          <h1>Szakmai tudás.<br /><em>Emberi hang.</em></h1>
          <p className="hero-lead">A műszaki területen a pontosság alapkövetelmény. A közös munka során ugyanilyen fontos az érthető kommunikáció, a figyelem és a korrekt együttműködés.</p>
          <Link className="button button-dark" to="/kapcsolat">Vegye fel a kapcsolatot <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="subhero-image">
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Világos, rendezett szakmai munkakörnyezet" />
          <span className="subhero-image-label">CONTROL MANIA / SZAKMAI SZEMLÉLET</span>
        </div>
      </section>
      <section className="detail-intro section-wrap">
        <div className="section-kicker">01 <span>—</span> A SZEMLÉLET</div>
        <div className="detail-intro-copy">
          <h2>A szakértelem akkor<br />ér valamit, ha <em>érthető.</em></h2>
          <p>A felelős műszaki vezetés és az ingatlan-értékbecslés különböző szakterületek, mégis közös bennük a körültekintő mérlegelés és a megbízható szakmai alap. A cél minden esetben az, hogy a megbízó tisztán lássa a helyzetet és a lehetőségeit.</p>
        </div>
      </section>
      <section className="about-values">
        <div className="section-wrap">
          <div className="section-kicker">02 <span>—</span> ALAPELVEK</div>
          <div className="values-grid">
            <article><span>01</span><h3>Pontosság</h3><p>A részletek nem mellékesek. A megalapozott szakmai munkához alapos vizsgálat és következetesség szükséges.</p></article>
            <article><span>02</span><h3>Átláthatóság</h3><p>A folyamat, a szempontok és a következtetések legyenek követhetők és érthetők.</p></article>
            <article><span>03</span><h3>Felelősség</h3><p>A műszaki döntéseknek következményeik vannak. Ezért fontos a körültekintő, szabályos munkavégzés.</p></article>
          </div>
        </div>
      </section>
      <section className="closing-cta"><div className="closing-inner"><div className="section-kicker">03 <span>—</span> KÖZÖS MUNKA</div><h2>Ismerjük meg<br />a feladatot.</h2><p>Egy rövid egyeztetés jó kiindulópont lehet.</p><Link className="button button-light" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link><span className="cta-watermark" aria-hidden="true">C.</span></div></section>
    </>
  );
}
