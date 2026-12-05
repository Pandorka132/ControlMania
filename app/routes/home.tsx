import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ControlMania | Építészmérnöki tapasztalat és műszaki szakértelem" },
    { name: "description", content: "Három évtized építészmérnöki tapasztalat, felelős műszaki vezetés és meglévő ingatlanok értékbecslése." },
  ];
}

const services = [
  { number: "01", title: "Felelős műszaki vezetés", description: "Szakmai közreműködés az építési folyamatban: a kivitelezés dokumentációjának, műszaki tartalmának és szakszerűségének figyelemmel kísérése.", href: "/szolgaltatasok/felelos-muszaki-vezetes", label: "ÉPÍTKEZÉS · KIVITELEZÉS" },
  { number: "02", title: "Ingatlan-értékbecslés", description: "Meglévő lakó- és egyéb ingatlanok értékének meghatározása az adottságok, a műszaki állapot és a piaci környezet figyelembevételével.", href: "/szolgaltatasok/ingatlan-ertekbecsles", label: "MEGLÉVŐ INGATLANOK" },
];

export default function Home({}: Route.ComponentProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:py-28">
          <div className="relative z-10">
            <p className="mb-7 flex items-center gap-3 text-xs font-bold tracking-[.2em] text-emerald-900"><span className="h-px w-9 bg-emerald-800" /> ÉPÍTÉSZMÉRNÖKI TAPASZTALAT · MŰSZAKI SZAKÉRTELEM</p>
            <h1 className="max-w-3xl text-5xl leading-[1.08] font-semibold tracking-[-.055em] text-stone-950 sm:text-6xl lg:text-7xl">Harminc év tapasztalat az <span className="text-emerald-800">építészet</span> szolgálatában.</h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-stone-600">Építészmérnökként három évtizede foglalkozom az épített környezettel. Ezt a tapasztalatot használom fel ma is, amikor egy kivitelezés műszaki kérdéseiben vagy egy meglévő ingatlan értékének megítélésében kell megalapozott döntést hozni.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link className="inline-flex items-center gap-7 bg-stone-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-900" to="/bemutatkozas">Bemutatkozás <span>↗</span></Link>
              <Link className="border-b border-stone-400 pb-2 text-sm font-semibold text-stone-800 hover:border-emerald-800 hover:text-emerald-900" to="/kapcsolat">Kapcsolatfelvétel</Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-stone-200">
              <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85" alt="Kortárs épület letisztult építészeti részletekkel" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-emerald-900 px-6 py-5 text-white shadow-xl sm:-left-8 sm:px-8 sm:py-6">
              <span className="block text-4xl font-semibold tracking-tight">30</span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[.17em]">ÉV ÉPÍTÉSZMÉRNÖKI TAPASZTALAT</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-28">
        <div><p className="text-xs font-bold tracking-[.2em] text-emerald-900">01 / BEMUTATKOZÁS</p><p className="mt-5 text-sm leading-7 text-stone-500">Szakmai háttér</p></div>
        <div>
          <h2 className="max-w-3xl text-3xl leading-tight font-semibold tracking-[-.04em] sm:text-4xl md:text-5xl">A tapasztalat nem helyettesíti a figyelmet. <span className="text-emerald-800">Alapot ad hozzá.</span></h2>
          <div className="mt-8 grid gap-8 text-sm leading-8 text-stone-600 md:grid-cols-2">
            <p>Az építészetben eltöltött harminc év alatt az ember megtanulja, hogy a jó megoldás nem egyetlen látványos részleten múlik. A tervek, a műszaki tartalom, a kivitelezés és a használhatóság összhangja adja az eredményt.</p>
            <p>Ma ezt a szemléletet viszem tovább a felelős műszaki vezetés és a meglévő ingatlanok értékbecslése során: a részletek alapos áttekintésével, érthető kommunikációval és körültekintő szakmai munkával.</p>
          </div>
          <Link className="mt-8 inline-flex items-center gap-4 border-b border-stone-400 pb-2 text-sm font-semibold hover:border-emerald-800 hover:text-emerald-900" to="/bemutatkozas">Részletes bemutatkozás <span>↗</span></Link>
        </div>
      </section>

      <section className="bg-stone-100 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <div><p className="text-xs font-bold tracking-[.2em] text-emerald-900">02 / SZOLGÁLTATÁSOK</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Két külön terület.<br /><span className="text-emerald-800">Közös szakmai alap.</span></h2></div>
            <p className="max-w-md text-sm leading-8 text-stone-600">Akár építkezés előtt vagy közben van szüksége műszaki támogatásra, akár egy már meglévő ingatlan értékét szeretné megismerni, nézze meg a kapcsolódó szolgáltatásokat.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {services.map(service => <article className="group flex min-h-80 flex-col border border-stone-200 bg-stone-50 p-7 transition hover:-translate-y-1 hover:border-emerald-800/40 hover:shadow-xl sm:p-9" key={service.number}>
              <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-stone-500"><span>{service.number}</span><span>{service.label}</span></div>
              <h3 className="mt-16 text-2xl font-semibold tracking-tight sm:text-3xl">{service.title}</h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600">{service.description}</p>
              <Link className="mt-auto inline-flex items-center gap-4 pt-8 text-sm font-semibold text-emerald-900" to={service.href}>A szolgáltatás részletei <span className="transition group-hover:translate-x-1">↗</span></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center md:gap-20 md:py-28">
        <div className="aspect-[5/4] overflow-hidden bg-stone-200"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85" alt="Építészeti tervrajzok és műszaki dokumentáció" loading="lazy" /></div>
        <div><p className="text-xs font-bold tracking-[.2em] text-emerald-900">03 / SZEMLÉLET</p><h2 className="mt-5 text-4xl leading-tight font-semibold tracking-[-.045em] sm:text-5xl">A jó döntéshez <span className="text-emerald-800">érteni kell</span> a részleteket.</h2><p className="mt-6 text-sm leading-8 text-stone-600">A műszaki kérdések sokszor összetettek, de a válaszoknak nem kell annak lenniük. Fontosnak tartom, hogy a szempontok, a lehetőségek és a következő lépések minden érintett számára világosak legyenek.</p><ul className="mt-8 space-y-4 border-t border-stone-200 pt-6 text-sm text-stone-700"><li className="flex gap-4"><span className="font-semibold text-emerald-800">01</span> Körültekintő műszaki szemlélet</li><li className="flex gap-4"><span className="font-semibold text-emerald-800">02</span> Átlátható, követhető folyamatok</li><li className="flex gap-4"><span className="font-semibold text-emerald-800">03</span> Érthető szakmai kommunikáció</li></ul></div>
      </section>

      <section className="bg-emerald-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between md:py-24">
          <div><p className="text-xs font-semibold tracking-[.2em] text-emerald-300">04 / KAPCSOLAT</p><h2 className="mt-5 text-4xl leading-tight font-semibold tracking-[-.04em] sm:text-5xl">Beszéljük át,<br />miben segíthetek.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-emerald-100/75">Röviden ismertesse a feladatot, és egyeztessünk a lehetséges következő lépésekről.</p></div>
          <Link className="inline-flex shrink-0 items-center gap-8 self-start bg-stone-50 px-6 py-4 text-sm font-semibold text-stone-950 transition hover:bg-emerald-100 md:self-auto" to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link>
        </div>
      </section>
    </>
  );
}
