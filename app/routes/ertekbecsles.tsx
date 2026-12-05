import type {Route} from "./+types/ertekbecsles";
import {ServiceCta, ServiceFeatureGrid, ServiceHero, ServiceIntro, ServiceProcess} from "../components/service-sections";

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
    {title: "Elhelyezkedés és környezet", description: "Település, városrész, megközelíthetőség, infrastruktúra és a környék ingatlanpiaci jellemzői."},
    {title: "Műszaki állapot", description: "Az épület szerkezeti, műszaki és esztétikai állapota, valamint az esetleges felújítási igények."},
    {title: "Ingatlanjellemzők", description: "Alapterület, elrendezés, felszereltség, telek- és épületadottságok."},
    {title: "Piaci környezet", description: "Összehasonlítható ingatlanok és az értéket befolyásoló aktuális piaci tényezők."},
];

const process = [
    {title: "Egyeztetés", description: "Az ingatlan és az értékbecslés céljának megismerése."},
    {title: "Helyszíni felmérés", description: "Az ingatlan releváns adottságainak és állapotának áttekintése."},
    {title: "Értékelés", description: "A rendelkezésre álló adatok és piaci szempontok elemzése."},
];

export default function IngatlanErtekbecsles({}: Route.ComponentProps) {
    return (
        <>
            <ServiceHero
                image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
                overlayClassName="bg-stone-950/60"
                title="Ingatlan-értékbecslés."
                description="Egy meglévő ingatlan értékének meghatározása több egyszerű négyzetméterárnál. Az ingatlan adottságainak, állapotának és piaci környezetének együttes vizsgálata ad megalapozott képet."
                actionLabel="Kérjen tájékoztatást"
            />
            <ServiceIntro
                title="Az érték nem csak"
                highlight="egy szám."
                description="Az ingatlan értékét számos tényező alakítja: az elhelyezkedés, a műszaki állapot, az épület jellemzői, a használhatóság és az aktuális piaci viszonyok. Ezek együttes értékelése segít reális képet alkotni a vizsgált ingatlanról."
            />
            <section className="relative h-80 overflow-hidden sm:h-[26rem]">
                <img
                    className="h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85"
                    alt="Igényesen kialakított lakóingatlan belső tere"
                    loading="lazy"
                />
                <div className="absolute inset-0 flex items-center bg-gradient-to-r from-stone-950/70 to-transparent">
                    <div className="mx-auto w-full max-w-7xl px-5 text-white sm:px-8">
                        <p className="text-xs font-semibold tracking-[.2em]">INGATLANÉRTÉKELÉS</p>
                        <p className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">Adatokból<br/>megalapozott érték.</p>
                    </div>
                </div>
            </section>
            <ServiceFeatureGrid eyebrow="MIT VESZÜNK FIGYELEMBE?" title="Az ingatlan" highlight="teljes képe." items={points}/>
            <ServiceProcess eyebrow="A FOLYAMAT" title="Átgondolt értékelés," highlight="lépésről lépésre." items={process}/>
            <ServiceCta title="Szeretné tisztábban látni ingatlana értékét?"/>
        </>
    );
}
