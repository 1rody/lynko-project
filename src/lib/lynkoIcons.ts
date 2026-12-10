import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { icons } from "lucide-react";
import type { Lynko, LynkoLink } from "@/src/types/lynko";

//turns a lucide icon into an svg image, so the downloads dont need lucide
function iconToImage(icon: string, color: string) {
    if (!icon.startsWith("lucide:")) return icon;
    const Icon = icons[icon.slice(7) as keyof typeof icons];
    if (!Icon) return "";
    const svg = renderToStaticMarkup(createElement(Icon, { size: 20, color }));
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function linksWithImages(links: LynkoLink[], color: string) {
    return links.map((link) => ({ ...link, icon: iconToImage(link.icon, color) }));
}

export function withIconImages(lynko: Lynko): Lynko {
    return {
        ...lynko,
        buttons: lynko.buttons.map((button) => ({ ...button, icon: iconToImage(button.icon ?? "", lynko.theme.buttonText) })),
        socialLinks: linksWithImages(lynko.socialLinks, lynko.theme.text),
        socialsWebsite: linksWithImages(lynko.socialsWebsite, lynko.theme.accent),
    };
}
