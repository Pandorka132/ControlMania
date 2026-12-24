import type {Route} from "./+types/fmv";
import {ServiceCta, ServiceFeatureGrid, ServiceHero, ServiceIntro, ServiceProcess} from "../components/service-sections";

export function meta({}: Route.MetaArgs) {
    return [{title: "Felelős műszaki vezetés | ControlMania"}, {name: "description", content: "Felelős műszaki vezetés építési kivitelezésekhez, építészmérnöki tapasztalattal."}];
}

const points = [
    {title: "Dokumentáció és előírások", description: "A kivitelezés alapjául szolgáló tervek, műszaki tartalom és vonatkozó követelmények áttekintése."},
    {title: "Munkafolyamatok", description: "A kivitelezés szakmai követése, a munkarészek sorrendjének és összhangjának figyelemmel kísérése."},
    {title: "Minőség és szakszerűség", description: "A munkavégzés és a műszaki követelmények teljesülésének figyelemmel kísérése."},
    {title: "Egyeztetés és dokumentálás", description: "Egyeztetés a projekt résztvevőivel és a szükséges dokumentáció kezelése."},
];
const process = [
    {title: "Igényfelmérés", description: "A projekt és a tervezett kivitelezés megismerése."},
    {title: "Feladat pontosítása", description: "A szükséges közreműködés és a keretek egyeztetése."},
    {title: "Szakmai közreműködés", description: "A megállapodott feladatok ellátása a projekt során."},
];

export default function FelelosMuszakiVezetes({}: Route.ComponentProps) {
    return <>
        <ServiceHero number="01" title="Felelős műszaki vezetés" description="Építési kivitelezések szakmai irányítása, a tervek, előírások és műszaki követelmények figyelembevételével." actionLabel="Egyeztetés a projektről"/>
        <ServiceIntro title="A kivitelezés szakmai irányítása" description="A felelős műszaki vezető a kivitelezési tevékenység szakmai irányításában vesz részt. Figyelemmel kíséri, hogy a munkavégzés a dokumentációval, az előírásokkal és a szakmai követelményekkel összhangban történjen."/>
        <ServiceFeatureGrid eyebrow="Feladatok" title="A munka területei" items={points}/>
        <ServiceProcess eyebrow="Együttműködés" title="A munka menete" items={process}/>
        <ServiceCta title="Beszéljük meg a projektet."/>
    </>;
}
