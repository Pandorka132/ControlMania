import type {Route} from "./+types/ertekbecsles";
import {ServiceCta, ServiceFeatureGrid, ServiceHero, ServiceIntro, ServiceProcess} from "../components/service-sections";

export function meta({}: Route.MetaArgs) {
    return [{title: "Ingatlan-értékbecslés | ControlMania"}, {name: "description", content: "Meglévő lakó- és egyéb ingatlanok értékbecslése, építészmérnöki tapasztalattal."}];
}

const points = [
    {title: "Elhelyezkedés és környezet", description: "Település, városrész, megközelíthetőség, infrastruktúra és a környék ingatlanpiaci jellemzői."},
    {title: "Műszaki állapot", description: "Az épület szerkezeti, műszaki és esztétikai állapota, valamint az esetleges felújítási igények."},
    {title: "Ingatlanjellemzők", description: "Alapterület, elrendezés, felszereltség, telek- és épületadottságok."},
    {title: "Piaci környezet", description: "Összehasonlítható ingatlanok és az értéket befolyásoló aktuális piaci tényezők."},
];
const process = [
    {title: "Egyeztetés", description: "Az ingatlan és az értékbecslés céljának megismerése."},
    {title: "Helyszíni felmérés", description: "Az ingatlan adottságainak és állapotának áttekintése."},
    {title: "Értékelés", description: "A rendelkezésre álló adatok és piaci szempontok elemzése."},
];

export default function IngatlanErtekbecsles({}: Route.ComponentProps) {
    return <>
        <ServiceHero number="02" title="Ingatlan-értékbecslés" description="Meglévő ingatlanok értékének meghatározása az ingatlan adottságai, állapota és piaci környezete alapján." actionLabel="Tájékoztatást kérek"/>
        <ServiceIntro title="Műszaki és piaci szempontok" description="Az értékbecslés az ingatlan elhelyezkedését, műszaki állapotát, jellemzőit és használhatóságát, valamint az aktuális piaci viszonyokat veszi figyelembe."/>
        <ServiceFeatureGrid eyebrow="Szempontok" title="Mit vizsgál az értékbecslés?" items={points}/>
        <ServiceProcess eyebrow="Értékbecslés" title="A munka menete" items={process}/>
        <ServiceCta title="Kérdése van az értékbecslésről?"/>
    </>;
}
