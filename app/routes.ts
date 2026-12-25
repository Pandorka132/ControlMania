import {index, layout, route, type RouteConfig} from "@react-router/dev/routes";

export default [
    layout("routes/site-layout.tsx", [
        index("routes/home.tsx"),
        route("szolgaltatasok/muszaki-ellenor", "routes/muszaki-ellenor.tsx"),
        route("szolgaltatasok/felelos-muszaki-vezetes", "routes/fmv.tsx"),
        route("szolgaltatasok/ingatlan-ertekbecsles", "routes/ertekbecsles.tsx"),
        route("kapcsolat", "routes/contact.tsx"),
    ]),
] satisfies RouteConfig;
