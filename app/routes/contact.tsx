import type {Route} from "./+types/contact";
import {profile} from "../data/profile";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "Kapcsolat | ControlMania"},
        {name: "description", content: "Kapcsolatfelvétel felelős műszaki vezetés és ingatlan-értékbecslés ügyében."},
    ];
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
    return (
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <p className="text-sm font-medium text-stone-500">KAPCSOLAT</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">Elérhetőségek</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600">
                A szögletes zárójelben szereplő adatok kitöltendő helyőrzők. A végleges elérhetőségeket és szakmai
                adatokat publikálás előtt cserélni kell.
            </p>

            <div className="mt-10 grid gap-10 md:grid-cols-[1fr_280px]">
                <div className="border border-stone-200 bg-white p-6 sm:p-8">
                    <h2 className="text-xl font-semibold text-stone-950">Kapcsolatfelvétel</h2>
                    <dl className="mt-6 divide-y divide-stone-200">
                        {contactItems.map((item) => (
                            <div className="grid gap-1 py-4 sm:grid-cols-[150px_1fr]" key={item.label}>
                                <dt className="text-sm text-stone-500">{item.label}</dt>
                                <dd className="text-sm font-medium text-stone-900">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="border border-stone-200 p-6 sm:p-8">
                    <h2 className="text-xl font-semibold text-stone-950">Szakmai adatok</h2>
                    <dl className="mt-4 divide-y divide-stone-200">
                        {professionalItems.map((item) => (
                            <div className="py-4" key={item.label}>
                                <dt className="text-xs text-stone-500">{item.label}</dt>
                                <dd className="mt-1 text-sm font-medium text-stone-900">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
