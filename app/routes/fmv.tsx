import {Link} from "react-router";
import type {Route} from "./+types/fmv";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "Felelős műszaki vezetés | ControlMania"},
        {
            name: "description",
            content: "Felelős műszaki vezetés, építészmérnöki tapasztalattal és szakmai odafigyeléssel."
        },
    ];
}

const points = [
    ["01", "Dokumentáció és előírások", "A kivitelezés alapjául szolgáló dokumentumok, műszaki tartalom és vonatkozó követelmények figyelembevétele."],
    ["02", "Munkafolyamatok összehangolása", "A kivitelezési folyamat szakmai követése, az egyes munkarészek megfelelő sorrendjének és összhangjának szem előtt tartása."],
    ["03", "Minőség és szakszerűség", "A szakszerű munkavégzés és a műszaki követelmények teljesülésének figyelemmel kísérése."],
    ["04", "Egyeztetés és dokumentálás", "Szakmai egyeztetés a projekt résztvevőivel és a szükséges dokumentáció kezelése."],
];

export default function FelelosMuszakiVezetes({}: Route.ComponentProps) {
    return (
        <>
            <section
                className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-stone-900 sm:min-h-[680px]">
                <img className="absolute inset-0 -z-20 h-full w-full object-cover"
                     src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
                     alt=""/>
                <div className="absolute inset-0 -z-10 bg-stone-950/65"/>
                <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 md:py-32">
                    <p className="text-xs font-bold tracking-[.2em] text-emerald-300">SZOLGÁLTATÁS / 01</p>
                    <h1 className="mt-7 max-w-3xl text-5xl leading-tight font-semibold tracking-[-.05em] text-white sm:text-6xl md:text-7xl">Felelős
                        műszaki vezetés.</h1>
                    <p className="mt-8 max-w-2xl text-base leading-8 text-stone-200">A kivitelezés során minden
                        döntésnek súlya van. A felelős műszaki vezetés célja, hogy az építési tevékenység szakszerűen, a
                        vonatkozó követelmények figyelembevételével valósuljon meg.</p>
                    <Link viewTransition className="contact-btn" to="/kapcsolat">Egyeztessünk a
                        projektről <span>↗</span></Link>
                </div>
            </section>
            <section className="border-y border-stone-200 bg-stone-100">
                <div
                    className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-24">
                    <p className="text-xs font-bold tracking-[.2em] text-emerald-900">01 / A SZOLGÁLTATÁSRÓL</p>
                    <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">A minőségi kivitelezés
                        a <span className="text-emerald-800">folyamatnál</span> kezdődik.</h2><p
                        className="mt-7 text-sm leading-8 text-stone-600">A felelős műszaki vezető a kivitelezési
                        tevékenység szakmai irányításában tölt be meghatározó szerepet. Feladata, hogy a munkavégzés a
                        dokumentációval, az előírásokkal és a szakmai követelményekkel összhangban történjen.</p></div>
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                className="text-xs font-bold tracking-[.2em] text-emerald-900">02 / AMIRE FIGYELÜNK</p><h2
                className="mt-5 text-4xl font-semibold tracking-tight">Rendszerben <span
                className="text-emerald-800">gondolkodva.</span></h2>
                <div className="mt-12 grid gap-8 sm:grid-cols-2">{points.map(([n, title, body]) => <article
                    className="flex gap-5 border-t border-stone-200 pt-6" key={n}><span
                    className="text-xs font-bold text-emerald-800">{n}</span>
                    <div><h3 className="font-semibold">{title}</h3><p
                        className="mt-3 text-sm leading-7 text-stone-600">{body}</p></div>
                </article>)}</div>
            </section>
            <section className="bg-stone-100">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                    className="text-xs font-bold tracking-[.2em] text-emerald-900">03 / EGYÜTTMŰKÖDÉS</p><h2
                    className="mt-5 text-4xl font-semibold tracking-tight">Átlátható munka, <span
                    className="text-emerald-800">az első egyeztetéstől.</span></h2>
                    <div
                        className="mt-10 grid gap-8 border-t border-stone-300 pt-7 md:grid-cols-3">{[["01", "Igényfelmérés", "A projekt és a tervezett kivitelezés megismerése."], ["02", "Feladat pontosítása", "A szükséges közreműködés és a keretek egyeztetése."], ["03", "Szakmai közreműködés", "A megállapodott feladatok ellátása a projekt során."]].map(([n, t, d]) =>
                        <article key={n}><span className="text-xs font-bold text-emerald-800">{n}</span><h3
                            className="mt-5 font-semibold">{t}</h3><p
                            className="mt-3 text-sm leading-7 text-stone-600">{d}</p></article>)}</div>
                </div>
            </section>
            <section className="bg-emerald-950 text-white">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"><p
                    className="text-xs font-bold tracking-[.2em] text-emerald-300">KAPCSOLAT</p><h2
                    className="mt-5 text-4xl font-semibold sm:text-5xl">Építkezik? Kezdjük egy egyeztetéssel.</h2><Link
                    viewTransition className="contact-btn" to="/kapcsolat">Kapcsolatfelvétel <span>↗</span></Link></div>
            </section>
        </>
    );
}
