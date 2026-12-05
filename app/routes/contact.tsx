import { Link } from "react-router";
import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kapcsolat | ControlMania" },
    { name: "description", content: "Kapcsolatfelvétel felelős műszaki vezetés és ingatlan-értékbecslés ügyében." },
  ];
}

export default function Contact({}: Route.ComponentProps) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <p className="text-xs font-bold tracking-[.2em] text-emerald-900">KAPCSOLAT</p>
        <h1 className="mt-7 max-w-5xl text-4xl leading-tight font-semibold tracking-[-.05em] sm:text-6xl">Minden jó együttműködés egy <span className="text-emerald-800">beszélgetéssel</span> kezdődik.</h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-stone-600">Írja össze röviden, milyen feladatban kérne szakmai segítséget. Az első egyeztetés során tisztázhatjuk a részleteket és a lehetséges következő lépéseket.</p>
      </section>
      <section className="border-t border-stone-200 bg-stone-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-20 md:py-24">
          <div><p className="text-xs font-bold tracking-[.2em] text-emerald-900">01 / MIBEN SEGÍTHETEK?</p><h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">Keressük meg a megfelelő irányt.</h2><p className="mt-6 text-sm leading-8 text-stone-600">Válassza ki, melyik területhez kapcsolódik a megkeresése, és készüljön fel néhány alapinformációval a projektről vagy az ingatlanról.</p><div className="mt-8 border-t border-stone-300">
            <Link className="flex items-center gap-4 border-b border-stone-300 py-5 text-sm font-semibold hover:text-emerald-900" to="/szolgaltatasok/felelos-muszaki-vezetes"><span className="text-xs text-stone-500">01</span> Felelős műszaki vezetés <span className="ml-auto text-emerald-800">↗</span></Link>
            <Link className="flex items-center gap-4 border-b border-stone-300 py-5 text-sm font-semibold hover:text-emerald-900" to="/szolgaltatasok/ingatlan-ertekbecsles"><span className="text-xs text-stone-500">02</span> Ingatlan-értékbecslés <span className="ml-auto text-emerald-800">↗</span></Link>
          </div></div>
          <div className="self-start border border-stone-300 bg-white p-7 sm:p-9"><p className="text-xs font-bold tracking-[.18em] text-emerald-900">ELÉRHETŐSÉGEK</p><h2 className="mt-5 text-2xl font-semibold">A kapcsolatfelvételi adatok feltöltésre várnak.</h2><p className="mt-4 text-sm leading-7 text-stone-600">A telefonszám és e-mail-cím megadása után ez az oldal közvetlen kapcsolatfelvételi pontként használható.</p><div className="mt-8 border-t border-stone-200 pt-6"><p className="text-xs font-semibold tracking-widest text-stone-500">ELŐZETES EGYEZTETÉS</p><p className="mt-3 text-sm leading-7 text-stone-600">A pontos ajánlathoz érdemes összegyűjteni a projekt vagy az ingatlan alapadatait, illetve a rendelkezésre álló dokumentumokat.</p></div></div>
        </div>
      </section>
    </>
  );
}
