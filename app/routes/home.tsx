import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ControlMania | Építészmérnök" },
    { name: "description", content: "30 év építészmérnöki tapasztalat. Felelős műszaki vezetés és ingatlan-értékbecslés." },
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
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-sm font-medium text-stone-500">ÉPÍTÉSZMÉRNÖK</p>
        <h1 className="mt-5 max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-stone-950 sm:text-6xl">
          30 év építészmérnöki tapasztalat
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-600">
          Építészmérnökként három évtizedes szakmai tapasztalattal vállalok felelős műszaki vezetést és meglévő ingatlanok értékbecslését.
        </p>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950">Szolgáltatások</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <Link
                className="group flex min-h-40 flex-col justify-between border border-stone-200 p-6 transition hover:border-stone-500"
                key={service.href}
                to={service.href}
              >
                <div>
                  <h3 className="text-xl font-semibold text-stone-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{service.description}</p>
                </div>
                <span className="mt-6 text-sm font-medium text-stone-800 group-hover:underline">Részletek <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950">Kapcsolat</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">Megkeresésével kapcsolatban az alábbi oldalon tud kapcsolatba lépni.</p>
        </div>
        <Link className="inline-flex w-fit items-center gap-4 bg-stone-900 px-5 py-3 text-sm font-medium text-white hover:bg-stone-700" to="/kapcsolat">Kapcsolatfelvétel <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
