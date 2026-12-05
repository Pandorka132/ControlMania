import { Link } from "react-router";
import type { Route } from "./+types/ertekbecsles";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ingatlan-értékbecslés | ControlMania" },
    { name: "description", content: "Meglévő lakó- és egyéb ingatlanok értékbecslése, átlátható szakmai szempontok alapján." },
  ];
}

export default function IngatlanErtekbecsles({}: Route.ComponentProps) {
  return (
    <>
      <section className="subhero">
        <div className="subhero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> SZOLGÁLTATÁS / 02</div>
          <h1>Ingatlan-<br /><em>értékbecslés.</em></h1>
          <p className="hero-lead">Egy meglévő ingatlan értékének meghatározása több egyszerű négyzetméterárnál. Az ingatlan adottságainak, állapotának és piaci környezetének együttes vizsgálata ad megalapozott képet.</p>
          <Link className="button button-dark" to="/kapcsolat">Kérjen tájékoztatást <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="subhero-image">
          <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85" alt="Világos, modern lakóingatlan belső tere" />
          <span className="subhero-image-label">MEGLÉVŐ INGATLANOK / ÉRTÉKMEGHATÁROZÁS</span>
        </div>
      </section>
      <section className="detail-intro section-wrap">
        <div className="section-kicker">01 <span>—</span> A SZOLGÁLTATÁSRÓL</div>
        <div className="detail-intro-copy">
          <h2>Az érték nem csak<br />egy <em>szám.</em></h2>
          <p>Az ingatlan értékét számos tényező alakítja: az elhelyezkedés, a műszaki állapot, az épület jellemzői, a használhatóság és az aktuális piaci viszonyok. Ezek együttes értékelése segít reális képet alkotni a vizsgált ingatlanról.</p>
        </div>
      </section>
      <section className="valuation-image-band">
        <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85" alt="Igényesen kialakított lakóingatlan belső tere" loading="lazy" />
        <div><span>INGATLANÉRTÉKELÉS</span><strong>Adatokból<br />megalapozott érték.</strong></div>
      </section>
      <section className="detail-band">
        <div className="section-wrap detail-band-grid">
          <div><div className="section-kicker">02 <span>—</span> MIT VESZÜNK FIGYELEMBE?</div><h2>Az ingatlan<br /><em>teljes képe.</em></h2></div>
          <div className="detail-points">
            <article><span>01</span><div><h3>Elhelyezkedés és környezet</h3><p>Település, városrész, megközelíthetőség, infrastruktúra és a környék ingatlanpiaci jellemzői.</p></div></article>
            <article><span>02</span><div><h3>Műszaki állapot</h3><p>Az épület szerkezeti, műszaki és esztétikai állapota, valamint az esetleges felújítási igények.</p></div></article>
            <article><span>03</span><div><h3>Ingatlanjellemzők</h3><p>Alapterület, elrendezés, felszereltség, telek- és épületadottságok.</p></div></article>
            <article><span>04</span><div><h3>Piaci környezet</h3><p>Összehasonlítható ingatlanok és az értéket befolyásoló aktuális piaci tényezők.</p></div></article>
          </div>
        </div>
      </section>
      <section className="process-section section-wrap">
        <div className="section-kicker">03 <span>—</span> A FOLYAMAT</div>
        <div className="section-heading"><h2>Átgondolt értékelés,<br /><em>lépésről lépésre.</em></h2><p>A pontos feladatmeghatározás segít abban, hogy az értékelés a megfelelő ingatlanra és célra készüljön.</p></div>
        <div className="process-steps">
          <div><span>01</span><h3>Egyeztetés</h3><p>Az ingatlan és az értékbecslés céljának megismerése.</p></div>
          <div><span>02</span><h3>Helyszíni felmérés</h3><p>Az ingatlan releváns adottságainak és állapotának áttekintése.</p></div>
          <div><span>03</span><h3>Értékelés</h3><p>A rendelkezésre álló adatok és piaci szempontok elemzése.</p></div>
        </div>
      </section>
      <section className="closing-cta"><div className="closing-inner"><div className="section-kicker">04 <span>—</span> KAPCSOLAT</div><h2>Szeretné tisztábban<br />látni ingatlana értékét?</h2><p>Beszéljük át az ingatlant és az értékbecslés célját.</p><Link className="button button-light" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link><span className="cta-watermark" aria-hidden="true">C.</span></div></section>
    </>
  );
}
