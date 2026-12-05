import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/site-layout.tsx", [
    index("routes/home.tsx"),
    route("szolgaltatasok/felelos-muszaki-vezetes", "routes/fmv.tsx"),
    route("szolgaltatasok/ingatlan-ertekbecsles", "routes/ertekbecsles.tsx"),
    route("bemutatkozas", "routes/about.tsx"),
    route("kapcsolat", "routes/contact.tsx"),
  ]),
] satisfies RouteConfig;
