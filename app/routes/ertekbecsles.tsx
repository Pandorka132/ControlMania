import {Link} from "react-router";
import type {Route} from "./+types/ertekbecsles";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "Ingatlan-értékbecslés | ControlMania"},
        {
            name: "description",
            content: "Meglévő lakó- és egyéb ingatlanok értékbecslése, építészmérnöki tapasztalattal."
        },
    ];
}

const points = [
    ["01", "Elhelyezkedés és környezet", "Település, városrész, megközelíthetőség, infrastruktúra és a környék ingatlanpiaci jellemzői."],
    ["02", "Műszaki állapot", "Az épület szerkezeti, műszaki és esztétikai állapota, valamint az esetleges felújítási igények."],
    ["03", "Ingatlanjellemzők", "Alapterület, elrendezés, felszereltség, telek- és épületadottságok."],
    ["04", "Piaci környezet", "Összehasonlítható ingatlanok és az értéket befolyásoló aktuális piaci tényezők."],
];

export default function IngatlanErtekbecsles({}: Route.ComponentProps) {
    return (
        <>
            <section
                className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-stone-900 sm:min-h-[680px]">
                <img className="absolute inset-0 -z-20 h-full w-full object-cover"
                     src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
                     alt=""/>
                <div className="absolute inset-0 -z-10 bg-stone-950/60"/>
                <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 md:py-32">
                    <p className="text-xs font-bold tracking-[.2em] text-emerald-300">SZOLGÁLTATÁS / 02</p>
                    <h1 className="mt-7 max-w-3xl text-5xl leading-tight font-semibold tracking-[-.05em] text-white sm:text-6xl md:text-7xl">Ingatlan-értékbecslés.</h1>
                    <p className="mt-8 max-w-2xl text-base leading-8 text-stone-200">Egy meglévő ingatlan értékének
                        meghatározása több egyszerű négyzetméterárnál. Az ingatlan adottságainak, állapotának és piaci
                        környezetének együttes vizsgálata ad megalapozott képet.</p>
                    <Link viewTransition className="contact-btn" to="/kapcsolat">Kérjen
                        tájékoztatást <span>↗</span></Link>
                </div>
            </section>
            <section className="border-y border-stone-200 bg-stone-100">
                <div
                    className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-24">
                    <p className="text-xs font-bold tracking-[.2em] text-emerald-900">01 / A SZOLGÁLTATÁSRÓL</p>
                    <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Az érték nem csak <span
                        className="text-emerald-800">egy szám.</span></h2><p
                        className="mt-7 text-sm leading-8 text-stone-600">Az ingatlan értékét számos tényező alakítja:
                        az elhelyezkedés, a műszaki állapot, az épület jellemzői, a használhatóság és az aktuális piaci
                        viszonyok. Ezek együttes értékelése segít reális képet alkotni a vizsgált ingatlanról.</p></div>
                </div>
            </section>
            <section className="relative h-80 overflow-hidden sm:h-[26rem]"><img className="h-full w-full object-cover"
                                                                                 src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85"
                                                                                 alt="Igényesen kialakított lakóingatlan belső tere"
                                                                                 loading="lazy"/>
                <div className="absolute inset-0 flex items-center bg-gradient-to-r from-stone-950/70 to-transparent">
                    <div className="mx-auto w-full max-w-7xl px-5 text-white sm:px-8"><p
                        className="text-xs font-semibold tracking-[.2em]">INGATLANÉRTÉKELÉS</p><p
                        className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">Adatokból<br/>megalapozott
                        érték.</p></div>
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                className="text-xs font-bold tracking-[.2em] text-emerald-900">02 / MIT VESZÜNK FIGYELEMBE?</p><h2
                className="mt-5 text-4xl font-semibold tracking-tight">Az ingatlan <span className="text-emerald-800">teljes képe.</span>
            </h2>
                <div className="mt-12 grid gap-8 sm:grid-cols-2">{points.map(([n, title, body]) => <article
                    className="flex gap-5 border-t border-stone-200 pt-6" key={n}><span
                    className="text-xs font-bold text-emerald-800">{n}</span>
                    <div><h3 className="font-semibold">{title}</h3><p
                        className="mt-3 text-sm leading-7 text-stone-600">{body}</p></div>
                </article>)}</div>
            </section>
            <section className="bg-stone-100">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                    className="text-xs font-bold tracking-[.2em] text-emerald-900">03 / A FOLYAMAT</p><h2
                    className="mt-5 text-4xl font-semibold tracking-tight">Átgondolt értékelés, <span
                    className="text-emerald-800">lépésről lépésre.</span></h2>
                    <div
                        className="mt-10 grid gap-8 border-t border-stone-300 pt-7 md:grid-cols-3">{[["01", "Egyeztetés", "Az ingatlan és az értékbecslés céljának megismerése."], ["02", "Helyszíni felmérés", "Az ingatlan releváns adottságainak és állapotának áttekintése."], ["03", "Értékelés", "A rendelkezésre álló adatok és piaci szempontok elemzése."]].map(([n, t, d]) =>
                        <article key={n}><span className="text-xs font-bold text-emerald-800">{n}</span><h3
                            className="mt-5 font-semibold">{t}</h3><p
                            className="mt-3 text-sm leading-7 text-stone-600">{d}</p></article>)}</div>
                </div>
            </section>
            <section className="bg-emerald-950 text-white">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                    className="text-xs font-bold tracking-[.2em] text-emerald-300">KAPCSOLAT</p><h2
                    className="mt-5 text-4xl font-semibold sm:text-5xl">Szeretné tisztábban látni ingatlana
                    értékét?</h2><Link viewTransition className="contact-btn"
                                       to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link></div>
            </section>
        </>
    );
}
