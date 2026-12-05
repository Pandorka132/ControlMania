import { Link } from "react-router";
import type { Route } from "./+types/fmv";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Felelős műszaki vezetés | ControlMania" },
    { name: "description", content: "Felelős műszaki vezetés – szakmai támogatás, műszaki ellenőrzés és átlátható kivitelezési folyamat." },
  ];
}

export default function FelelosMuszakiVezetes({}: Route.ComponentProps) {
  return (
    <>
      <section className="subhero">
        <div className="subhero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> SZOLGÁLTATÁS / 01</div>
          <h1>Felelős műszaki<br /><em>vezetés.</em></h1>
          <p className="hero-lead">A kivitelezés során minden döntésnek súlya van. A felelős műszaki vezetés célja, hogy az építési tevékenység szakszerűen, a vonatkozó követelmények figyelembevételével valósuljon meg.</p>
          <Link className="button button-dark" to="/kapcsolat">Egyeztessünk a projektről <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="subhero-image">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85" alt="Modern épület homlokzata alulnézetből" />
          <span className="subhero-image-label">MŰSZAKI IRÁNYÍTÁS / KIVITELEZÉS</span>
        </div>
      </section>
      <section className="detail-intro section-wrap">
        <div className="section-kicker">01 <span>—</span> A SZOLGÁLTATÁSRÓL</div>
        <div className="detail-intro-copy">
          <h2>A minőségi kivitelezés<br />a <em>folyamatnál</em> kezdődik.</h2>
          <p>A felelős műszaki vezető a kivitelezési tevékenység szakmai irányításában tölt be meghatározó szerepet. Feladata, hogy a munkavégzés a dokumentációval, az előírásokkal és a szakmai követelményekkel összhangban történjen.</p>
        </div>
      </section>
      <section className="detail-band">
        <div className="section-wrap detail-band-grid">
          <div><div className="section-kicker">02 <span>—</span> AMIRE FIGYELÜNK</div><h2>Rendszerben<br /><em>gondolkodva.</em></h2></div>
          <div className="detail-points">
            <article><span>01</span><div><h3>Dokumentáció és előírások</h3><p>A kivitelezés alapjául szolgáló dokumentumok, műszaki tartalom és vonatkozó követelmények figyelembevétele.</p></div></article>
            <article><span>02</span><div><h3>Munkafolyamatok összehangolása</h3><p>A kivitelezési folyamat szakmai követése, az egyes munkarészek megfelelő sorrendjének és összhangjának szem előtt tartása.</p></div></article>
            <article><span>03</span><div><h3>Minőség és szakszerűség</h3><p>A szakszerű munkavégzés és a műszaki követelmények teljesülésének figyelemmel kísérése.</p></div></article>
            <article><span>04</span><div><h3>Egyeztetés és dokumentálás</h3><p>A projekt résztvevőivel történő szakmai egyeztetés és a szükséges dokumentáció kezelése.</p></div></article>
          </div>
        </div>
      </section>
      <section className="process-section section-wrap">
        <div className="section-kicker">03 <span>—</span> EGYÜTTMŰKÖDÉS</div>
        <div className="section-heading"><h2>Átlátható munka,<br /><em>az első egyeztetéstől.</em></h2><p>Minden építési projekt más. A közös munka a feladat, a körülmények és a szükséges jogosultsági keretek tisztázásával indul.</p></div>
        <div className="process-steps">
          <div><span>01</span><h3>Igényfelmérés</h3><p>A projekt és a tervezett kivitelezés megismerése.</p></div>
          <div><span>02</span><h3>Feladat pontosítása</h3><p>A szükséges közreműködés és a keretek egyeztetése.</p></div>
          <div><span>03</span><h3>Szakmai közreműködés</h3><p>A megállapodott feladatok ellátása a projekt során.</p></div>
        </div>
      </section>
      <section className="closing-cta"><div className="closing-inner"><div className="section-kicker">04 <span>—</span> KAPCSOLAT</div><h2>Építkezik?<br />Kezdjük egy egyeztetéssel.</h2><p>Ismerjük meg a projektet, és beszéljük át a következő lépéseket.</p><Link className="button button-light" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link><span className="cta-watermark" aria-hidden="true">C.</span></div></section>
    </>
  );
}
