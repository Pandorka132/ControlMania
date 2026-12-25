import type {Route} from "./+types/muszaki-ellenor";
import {ServiceCta, ServiceFeatureGrid, ServiceHero, ServiceIntro, ServiceProcess} from "~/components/service-sections";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "Műszaki ellenőr | ControlMania"},
        {
            name: "description",
            content: "Felelős műszaki vezetés, építészmérnöki tapasztalattal és szakmai odafigyeléssel."
        },
    ];
}

export default function MuszakiEllenor({}: Route.ComponentProps) {
    return (
        <>
            <ServiceHero
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
                overlayClassName="bg-stone-950/65"
                title="Műszaki ellenőr."
                description="
                Fontos, hogy minden az előírásoknak megfelelően, szakszerűen legyen megvalósítva.
                "
                actionLabel="Egyeztessünk az építkezésről"
            />
            <ServiceIntro
                title="A minőségi kivitelezés"
                highlight="a folyamatnál kezdődik."
                description=""
            />
            <ServiceCta title="Építkezik? Kezdjük egy egyeztetéssel."/>
        </>
    );
}
