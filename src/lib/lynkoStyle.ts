import type { Lynko, LynkoAlign } from "@/src/types/lynko";

export const justifyByAlign: Record<LynkoAlign, string> = {
    left: "flex-start",
    center: "center",
    right: "flex-end",
};

export function withAlpha(hex: string, opacity: number) {
    const alpha = Math.round((opacity / 100) * 255).toString(16).padStart(2, "0");
    return `${hex.slice(0, 7)}${alpha}`;
}

export function googleFontsUrl(lynko: Lynko) {
    const families = [...new Set([lynko.style.font, lynko.style.displayFont, lynko.style.buttonFont])]
        .filter(Boolean)
        .map((font) => `family=${font.trim().replaceAll(" ", "+")}`)
        .join("&");
    return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export function cardStyle(lynko: Lynko) {
    const { theme, style } = lynko;
    return {
        backgroundColor: lynko.glass ? withAlpha(theme.background, style.opacity) : theme.background,
        backgroundImage: lynko.backgroundImage ? `url(${lynko.backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
        padding: "var(--card-pad)",
        backdropFilter: lynko.glass ? `blur(${style.blur}px)` : undefined,
        WebkitBackdropFilter: lynko.glass ? `blur(${style.blur}px)` : undefined,
        border: `${style.borderWidth}px solid ${style.borderColor}`,
        borderRadius: `${style.radius}px`,
        color: theme.text,
        textAlign: style.align,
        fontFamily: `"${style.font}", sans-serif`,
        "--lynko-display": `"${style.displayFont}", cursive`,
        "--lynko-justify": justifyByAlign[style.align],
        "--lynko-text-scale": style.textScale / 100,
        "--lynko-websites-justify": justifyByAlign[style.websitesAlign],
        "--lynko-button": `"${style.buttonFont}", sans-serif`,
    } as React.CSSProperties;
}

export function pageStyle(lynko: Lynko) {
    return {
        backgroundColor: lynko.theme.page,
        backgroundImage: lynko.pageImage ? `url(${lynko.pageImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
    } as React.CSSProperties;
}

export const bannerSizes = {
    cover: "cover",
    contain: "contain",
    fill: "100% 100%",
};

// banner glued to the card edge when inset is 0; --card-pad is the card padding
export function bannerStyle(lynko: Lynko, first: boolean) {
    const { style } = lynko;
    const edge = `calc(${style.bannerInset}px - var(--card-pad))`;
    const behind = style.bannerPosition === "behind";
    const bottom = style.bannerPosition === "bottom";
    return {
        backgroundImage: `url(${lynko.bannerImage})`,
        backgroundSize: bannerSizes[style.bannerFit],
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: `${style.bannerHeight}px`,
        borderRadius: `${style.bannerRadius}px`,
        marginLeft: edge,
        marginRight: edge,
        marginTop: first && !bottom ? edge : undefined,
        marginBottom: bottom ? edge : undefined,
        padding: behind ? `24px calc(var(--card-pad) - ${style.bannerInset}px)` : undefined,
        display: behind ? "flex" : undefined,
        flexDirection: behind ? "column" : undefined,
        justifyContent: behind ? "flex-end" : undefined,
        flexShrink: 0,
    } as React.CSSProperties;
}

export function toCss(style: React.CSSProperties) {
    return Object.entries(style)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => `${key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}:${value}`)
        .join(";");
}
