import {Link} from "react-router";
import {IconArrowUpRight} from "./icons";

type ServiceItem = {
    title: string;
    description: string;
};

type ServiceHeroProps = {
    image: string;
    overlayClassName: string;
    title: string;
    description: string;
    actionLabel: string;
};

export function ServiceHero({image, overlayClassName, title, description, actionLabel}: ServiceHeroProps) {
    return (
        <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-stone-900 sm:min-h-[680px]">
            <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={image} alt=""/>
            <div className={`absolute inset-0 -z-10 ${overlayClassName}`}/>
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24 md:items-start md:py-32 md:text-left">
                <p className="text-xs font-bold tracking-[.2em] text-emerald-300">SZOLGÁLTATÁS</p>
                <h1 className="mt-7 max-w-3xl text-4xl leading-tight font-semibold tracking-[-.045em] text-white sm:text-6xl md:text-7xl">{title}</h1>
                <p className="mt-8 max-w-2xl text-base leading-8 text-stone-200">{description}</p>
                <Link viewTransition className="contact-btn" to="/kapcsolat">{actionLabel} <IconArrowUpRight className="size-4"/></Link>
            </div>
        </section>
    );
}

type ServiceIntroProps = {
    title: string;
    highlight: string;
    description: string;
};

export function ServiceIntro({title, highlight, description}: ServiceIntroProps) {
    return (
        <section className="border-y border-stone-200 bg-stone-100">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-24">
                <p className="text-xs font-bold tracking-[.2em] text-emerald-900">A SZOLGÁLTATÁSRÓL</p>
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title} <span className="text-emerald-800">{highlight}</span></h2>
                    <p className="mt-7 text-sm leading-8 text-stone-600">{description}</p>
                </div>
            </div>
        </section>
    );
}

type ServiceGridProps = {
    eyebrow: string;
    title: string;
    highlight: string;
    items: ServiceItem[];
};

export function ServiceFeatureGrid({eyebrow, title, highlight, items}: ServiceGridProps) {
    return (
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
            <p className="text-xs font-bold tracking-[.2em] text-emerald-900">{eyebrow}</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight">{title} <span className="text-emerald-800">{highlight}</span></h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {items.map((item, index) => (
                    <article className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7" key={item.title}>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-stone-100 text-sm font-bold text-emerald-800">{index + 1}</span>
                        <h3 className="mt-5 font-semibold">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export function ServiceProcess({eyebrow, title, highlight, items}: ServiceGridProps) {
    return (
        <section className="bg-stone-100">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
                <p className="text-xs font-bold tracking-[.2em] text-emerald-900">{eyebrow}</p>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight">{title} <span className="text-emerald-800">{highlight}</span></h2>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {items.map((item, index) => (
                        <article className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7" key={item.title}>
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-stone-100 text-sm font-bold text-emerald-800">{index + 1}</span>
                            <h3 className="mt-5 font-semibold">{item.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

type ServiceCtaProps = {
    title: string;
};

export function ServiceCta({title}: ServiceCtaProps) {
    return (
        <section className="bg-emerald-950 text-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-20 text-center sm:px-8 md:items-start md:py-24 md:text-left">
                <p className="text-xs font-bold tracking-[.2em] text-emerald-300">KAPCSOLAT</p>
                <h2 className="mt-5 max-w-4xl text-3xl font-semibold sm:text-5xl">{title}</h2>
                <Link viewTransition className="contact-btn" to="/kapcsolat">Kapcsolatfelvétel <IconArrowUpRight className="size-4"/></Link>
            </div>
        </section>
    );
}
