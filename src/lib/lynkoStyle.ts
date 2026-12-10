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
    const families = [...new Set([lynko.style.font, lynko.style.displayFont])]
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
        backdropFilter: lynko.glass ? `blur(${style.blur}px)` : undefined,
        WebkitBackdropFilter: lynko.glass ? `blur(${style.blur}px)` : undefined,
        border: `${style.borderWidth}px solid ${style.borderColor}`,
        borderRadius: `${style.radius}px`,
        color: theme.text,
        textAlign: style.align,
        fontFamily: `"${style.font}", sans-serif`,
        "--lynko-display": `"${style.displayFont}", cursive`,
        "--lynko-justify": justifyByAlign[style.align],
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
