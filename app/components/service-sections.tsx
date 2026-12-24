import {Link} from "react-router";
import {IconArrowUpRight} from "./icons";

type ServiceItem = {title: string; description: string};

type ServiceHeroProps = {number: string; title: string; description: string; actionLabel: string};

export function ServiceHero({number, title, description, actionLabel}: ServiceHeroProps) {
    return <section className="service-hero page-width">
        <div className="service-hero-label"><p className="eyebrow"><span className="eyebrow-dot"/> Szolgáltatás</p><span>{number} / 02</span></div>
        <div><h1>{title}<span className="heading-dot">.</span></h1><p className="hero-description">{description}</p><Link viewTransition className="button button-primary" to="/kapcsolat">{actionLabel} <IconArrowUpRight/></Link></div>
    </section>;
}

export function ServiceIntro({title, description}: {title: string; description: string}) {
    return <section className="intro-section"><div className="page-width section-layout"><p className="eyebrow">A szolgáltatásról</p><div><h2>{title}</h2><p className="section-description">{description}</p></div></div></section>;
}

type ServiceGridProps = {eyebrow: string; title: string; items: ServiceItem[]};

export function ServiceFeatureGrid({eyebrow, title, items}: ServiceGridProps) {
    return <section className="detail-section page-width section-layout"><div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><div className="detail-list">{items.map((item, index) => <article className="detail-row" key={item.title}><span className="row-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>;
}

export function ServiceProcess({eyebrow, title, items}: ServiceGridProps) {
    return <section className="process-section"><div className="page-width"><div className="process-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><div className="process-grid">{items.map((item, index) => <article className="process-step" key={item.title}><span className="row-number">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>;
}

export function ServiceCta({title}: {title: string}) {
    return <section className="cta-section"><div className="page-width cta-inner"><div><p className="eyebrow">Kapcsolat</p><h2>{title}</h2></div><Link viewTransition className="button button-light" to="/kapcsolat">Kapcsolatfelvétel <IconArrowUpRight/></Link></div></section>;
}
