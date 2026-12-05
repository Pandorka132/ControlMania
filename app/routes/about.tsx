import { Link } from "react-router";
import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bemutatkozás | ControlMania" },
    { name: "description", content: "Három évtized építészmérnöki tapasztalat és szakmai szemlélet." },
  ];
}

export default function About({}: Route.ComponentProps) {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <div><p className="text-xs font-bold tracking-[.2em] text-emerald-900">BEMUTATKOZÁS</p><h1 className="mt-7 text-5xl leading-[1.08] font-semibold tracking-[-.055em] sm:text-6xl">Harminc év az <span className="text-emerald-800">építészetben.</span></h1><p className="mt-8 max-w-xl text-base leading-8 text-stone-600">Építészmérnökként három évtizede dolgozom az épített környezethez kapcsolódó feladatokon. Az évek során szerzett tapasztalatot a műszaki kérdések átlátásában, a részletek értékelésében és a megalapozott döntések támogatásában hasznosítom.</p><Link className="mt-8 inline-flex items-center gap-6 bg-stone-950 px-6 py-4 text-sm font-semibold text-white hover:bg-emerald-900" to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link></div>
        <div className="aspect-[5/4] overflow-hidden bg-stone-200"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Világos, rendezett szakmai munkakörnyezet" /></div>
      </section>
      <section className="border-y border-stone-200 bg-stone-100">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-24">
          <p className="text-xs font-bold tracking-[.2em] text-emerald-900">01 / SZAKMAI HÁTTÉR</p>
          <div><h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">A tapasztalat értéke a <span className="text-emerald-800">gyakorlatban</span> mutatkozik meg.</h2><p className="mt-7 text-sm leading-8 text-stone-600">Harminc év építészmérnöki munka során számos különböző műszaki helyzettel, épülettel és szemponttal találkoztam. Ez a háttér adja azt a szemléletet, amellyel ma a felelős műszaki vezetési és ingatlan-értékbecslési feladatokhoz közelítek.</p><p className="mt-5 text-sm leading-8 text-stone-600">A cél nem a bonyolult szakmai kifejezések halmozása, hanem a lényeg felismerése, a körültekintő mérlegelés és az érthető tájékoztatás.</p></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <p className="text-xs font-bold tracking-[.2em] text-emerald-900">02 / ALAPELVEK</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ["01", "Pontosság", "A részletek alapos áttekintése és a következetes szakmai munka."],
            ["02", "Átláthatóság", "Világos szempontok, követhető folyamatok és érthető következtetések."],
            ["03", "Felelősség", "A műszaki döntések következményeinek szem előtt tartása."],
          ].map(([n, title, body]) => <article className="border-t border-stone-300 pt-5" key={n}><span className="text-xs font-bold text-emerald-800">{n}</span><h3 className="mt-7 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-stone-600">{body}</p></article>)}
        </div>
      </section>
      <section className="bg-emerald-950 text-white"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p className="text-xs font-bold tracking-[.2em] text-emerald-300">KÖZÖS MUNKA</p><h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Ismerjük meg a feladatot.</h2><p className="mt-5 text-sm text-emerald-100/75">Egy rövid egyeztetés jó kiindulópont lehet.</p><Link className="mt-8 inline-flex items-center gap-6 bg-white px-6 py-4 text-sm font-semibold text-stone-950 hover:bg-emerald-100" to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link></div></section>
    </>
  );
}
