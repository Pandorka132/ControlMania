import type {Route} from "./+types/contact";
import {profile} from "../data/profile";

export function meta({}: Route.MetaArgs) {
    return [{title: "Kapcsolat | ControlMania"}, {name: "description", content: "Kapcsolatfelvétel felelős műszaki vezetés és ingatlan-értékbecslés ügyében."}];
}

const contactItems = [
    {label: "E-mail", value: profile.email},
    {label: "Telefon", value: profile.phone},
    {label: "Iroda", value: profile.address},
];
const professionalItems = [
    {label: "Végzettség", value: profile.qualification},
    {label: "Kamarai névjegyzéki szám", value: profile.registration},
];

export default function Contact({}: Route.ComponentProps) {
    return <section className="contact-page page-width"><div className="contact-heading"><p className="eyebrow"><span className="eyebrow-dot"/> Kapcsolat</p><h1>Elérhetőségek<span className="heading-dot">.</span></h1><p>Felelős műszaki vezetés vagy ingatlan-értékbecslés ügyében az alábbi elérhetőségeken kereshet.</p></div>
        <div className="contact-columns"><div><p className="eyebrow">01 / Kapcsolatfelvétel</p><h2>{profile.name}</h2><p className="contact-role">{profile.title}</p><dl className="contact-list">{contactItems.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div>
            <div><p className="eyebrow">02 / Szakmai adatok</p><h2>Szakmai háttér</h2><dl className="contact-list">{professionalItems.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div></div>
        <p className="placeholder-note">A szögletes zárójelben szereplő adatok helyőrzők, amelyeket publikálás előtt ki kell tölteni.</p>
    </section>;
}
