import type {Route} from "./+types/fmv";
import {ServiceCta, ServiceFeatureGrid, ServiceHero, ServiceIntro, ServiceProcess} from "../components/service-sections";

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
    {title: "Dokumentáció és előírások", description: "A kivitelezés alapjául szolgáló dokumentumok, műszaki tartalom és vonatkozó követelmények figyelembevétele."},
    {title: "Munkafolyamatok összehangolása", description: "A kivitelezési folyamat szakmai követése, az egyes munkarészek megfelelő sorrendjének és összhangjának szem előtt tartása."},
    {title: "Minőség és szakszerűség", description: "A szakszerű munkavégzés és a műszaki követelmények teljesülésének figyelemmel kísérése."},
    {title: "Egyeztetés és dokumentálás", description: "Szakmai egyeztetés a projekt résztvevőivel és a szükséges dokumentáció kezelése."},
];

const process = [
    {title: "Igényfelmérés", description: "A projekt és a tervezett kivitelezés megismerése."},
    {title: "Feladat pontosítása", description: "A szükséges közreműködés és a keretek egyeztetése."},
    {title: "Szakmai közreműködés", description: "A megállapodott feladatok ellátása a projekt során."},
];

export default function FelelosMuszakiVezetes({}: Route.ComponentProps) {
    return (
        <>
            <ServiceHero
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
                overlayClassName="bg-stone-950/65"
                title="Felelős műszaki vezetés."
                description="A kivitelezés során minden döntésnek súlya van. A felelős műszaki vezetés célja, hogy az építési tevékenység szakszerűen, a vonatkozó követelmények figyelembevételével valósuljon meg."
                actionLabel="Egyeztessünk a projektről"
            />
            <ServiceIntro
                title="A minőségi kivitelezés"
                highlight="a folyamatnál kezdődik."
                description="A felelős műszaki vezető a kivitelezési tevékenység szakmai irányításában tölt be meghatározó szerepet. Feladata, hogy a munkavégzés a dokumentációval, az előírásokkal és a szakmai követelményekkel összhangban történjen."
            />
            <ServiceFeatureGrid eyebrow="AMIRE FIGYELÜNK" title="Rendszerben" highlight="gondolkodva." items={points}/>
            <ServiceProcess eyebrow="EGYÜTTMŰKÖDÉS" title="Átlátható munka," highlight="az első egyeztetéstől." items={process}/>
            <ServiceCta title="Építkezik? Kezdjük egy egyeztetéssel."/>
        </>
    );
}
