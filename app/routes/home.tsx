import {Link} from "react-router";
import type {Route} from "./+types/home";
import {profile} from "../data/profile";
import {IconArrowUpRight} from "../components/icons";

export function meta({}: Route.MetaArgs) {
    return [
        {title: `ControlMania | ${profile.title}`},
        {
            name: "description",
            content: "Építészmérnöki szolgáltatások: felelős műszaki vezetés és ingatlan-értékbecslés."
        },
    ];
}

const services = [
    {
        title: "Felelős műszaki vezetés",
        description: "Építési kivitelezések műszaki vezetése.",
        href: "/szolgaltatasok/felelos-muszaki-vezetes",
    },
    {
        title: "Ingatlan-értékbecslés",
        description: "Meglévő ingatlanok értékének meghatározása.",
        href: "/szolgaltatasok/ingatlan-ertekbecsles",
    },
];

export default function Home({}: Route.ComponentProps) {
    // @ts-ignore
    return (
        <div>
            <section
                className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-stone-900 sm:min-h-[680px]">
                <img
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85"
                    alt=""
                    fetchPriority="high"
                />
                <div
                    className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/85 via-stone-950/65 to-stone-950/25"/>
                <div
                    className="mx-auto grid w-full max-w-7xl items-center gap-y-0 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[1fr_260px] md:gap-x-16 md:py-32">
                    <p className="text-center text-xs font-bold tracking-[.2em] text-emerald-300 md:text-left">{profile.title.toLocaleUpperCase("hu-HU")}</p>
                    <h1 className="mt-4 max-w-3xl text-center text-4xl leading-tight font-semibold tracking-[-.045em] text-white sm:text-6xl md:text-left md:text-7xl">
                        {profile.name}
                    </h1>
                    <div className="mx-auto w-full max-w-56 md:col-start-2 md:row-start-1 md:row-span-6 md:mx-0 md:flex md:items-center md:justify-self-end md:max-w-64">
                        <img
                            className="aspect-4/5 w-full rounded-lg object-cover"
                            src={profile.portrait}
                            alt="Helyőrző a szakember portréfotójának"
                            width="640"
                            height="800"
                        />
                    </div>
                    <p className="mt-5 text-center text-xl text-stone-200 md:text-left">{profile.experience}</p>
                    <p className="mt-4 max-w-xl text-center text-base leading-8 text-stone-200 md:text-left">
                        Felelős műszaki vezetés és meglévő ingatlanok értékbecslése.
                    </p>
                    <div className="mt-6 flex justify-center md:justify-start">
                        <Link viewTransition className="contact-btn" to="/kapcsolat">
                            Kapcsolatfelvétel <IconArrowUpRight className="size-4"/>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-y border-stone-200 bg-stone-100">
                <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                    <div className="flex items-end justify-between gap-6">
                        <div>
                            <p className="text-xs font-bold tracking-[.2em] text-emerald-900">SZAKMAI TERÜLETEK</p>
                            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">Szolgáltatások</h2>
                        </div>
                    </div>
                    <div className="mt-9 grid gap-4 md:grid-cols-2">
                        {services.map((service) => (
                            <Link
                                viewTransition
                                className="group flex min-h-44 flex-col justify-between border border-stone-300 bg-white p-7 transition duration-200 hover:-translate-y-1 theme-hover-border hover:shadow-lg rounded-md"
                                key={service.href}
                                to={service.href}
                            >
                                <div>
                                    <h3 className="text-2xl font-semibold tracking-tight text-stone-900">{service.title}</h3>
                                    <p className="mt-4 text-sm leading-6 text-stone-600">{service.description}</p>
                                </div>
                                <span
                                    className="mt-7 flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-semibold text-emerald-900">Részletek <IconArrowUpRight className="size-4 transition-transform group-hover:translate-x-1"/></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
