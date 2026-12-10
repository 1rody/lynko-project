'use client'

import type { LynkoTheme } from "@/src/types/lynko";

type HeaderProps = {
    username: string;
    hello: string;
    pronouns: string;
    theme: LynkoTheme;
};

export default function Header({ username, hello, pronouns, theme }: HeaderProps) {
    return (
        <header id="header-content" className="[zoom:var(--lynko-text-scale)]" style={{ color: theme.text }}>
            <p className="[font-family:var(--lynko-display)] text-2xl">{hello}</p>
            <h1 className="text-6xl sm:text-7xl break-words [font-family:var(--lynko-display)] -mt-4 relative z-5">{username}</h1>
            {pronouns && <span style={{ color: theme.accent }}>{pronouns}</span>}
        </header>
    )
}
