'use client'

import Link from "next/link";
import type { LynkoLink, LynkoTheme } from "@/src/types/lynko";
import LynkoIcon from "@/src/components/lynko/parts/LynkoIcon";

type FooterProps = {
    socialLinks: LynkoLink[];
    socialsWebsite: LynkoLink[];
    theme: LynkoTheme;
};

export default function Footer({ socialLinks, socialsWebsite, theme }: FooterProps) {
    return (
        <footer id="social-links" className="[zoom:var(--lynko-text-scale)] flex flex-col gap-4 justify-center">
            <div className="flex gap-4 [justify-content:var(--lynko-justify)]">
                {socialLinks.map((link, index) => (
                    <Link key={index} href={link.url} className="flex items-center gap-1" style={{ color: theme.text }}>
                        <LynkoIcon icon={link.icon} />
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex gap-4 [justify-content:var(--lynko-websites-justify)] [font-family:var(--lynko-display)] p-2">
                {socialsWebsite.map((link, index) => (
                    <Link
                        key={index}
                        href={link.url}
                        className="flex items-center gap-1 px-2 text-2xl rounded-3xl hover:scale-105 active:scale-105 duration-200 cursor-pointer"
                        style={{ backgroundColor: theme.buttonText, color: theme.accent }}
                    >
                        <LynkoIcon icon={link.icon} size={22} />
                        {link.name}
                    </Link>
                ))}
            </div>
        </footer>
    )
}
