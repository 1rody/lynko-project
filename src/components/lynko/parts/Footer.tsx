'use client'

import Link from "next/link";
import type { LynkoLink, LynkoTheme } from "@/src/types/lynko";

type FooterProps = {
    socialLinks: LynkoLink[];
    socialsWebsite: LynkoLink[];
    theme: LynkoTheme;
};

export default function Footer({ socialLinks, socialsWebsite, theme }: FooterProps) {
    return (
        <footer id="social-links" className="flex flex-col gap-4 justify-center">
            <div className="flex gap-4 justify-(--lynko-justify)">
                {socialLinks.map((link, index) => (
                    <Link key={index} href={link.url} style={{ color: theme.text }}>
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex gap-4 justify-(--lynko-justify) [font-family:var(--lynko-display)] p-2">
                {socialsWebsite.map((link, index) => (
                    <Link
                        key={index}
                        href={link.url}
                        className="px-2 text-2xl rounded-3xl hover:scale-105 active:scale-105 duration-200 cursor-pointer"
                        style={{ backgroundColor: theme.buttonText, color: theme.accent }}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </footer>
    )
}
