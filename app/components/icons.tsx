import type {SVGProps} from "react";

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
};

export function IconSun(props: IconProps) {
    return <svg {...baseProps} {...props}>
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
    </svg>;
}

export function IconMoon(props: IconProps) {
    return <svg {...baseProps} {...props}>
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"/>
    </svg>;
}

export function IconArrowUpRight(props: IconProps) {
    return <svg {...baseProps} {...props}>
        <path d="M7 17 17 7M7 7h10v10"/>
    </svg>;
}

export function IconMenu(props: IconProps) {
    return <svg {...baseProps} {...props}>
        <path d="M4 6h16M4 12h16M4 18h16"/>
    </svg>;
}

export function IconClose(props: IconProps) {
    return <svg {...baseProps} {...props}>
        <path d="m6 6 12 12M18 6 6 18"/>
    </svg>;
}

/*
 * Icon references (SVG Repo, CC0):
 * Sun: https://www.svgrepo.com/svg/305584/sun-outline
 * Moon: https://www.svgrepo.com/svg/305520/moon-outline
 * Arrow up-right: https://www.svgrepo.com/svg/471027/arrow-up-right
 * Menu: https://www.svgrepo.com/svg/505695/menu-hamburger
 */
