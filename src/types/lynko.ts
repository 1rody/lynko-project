//export type that reprsents the sections of the lynko model
export type SectionId = "header" | "main" | "footer";

//types for the lynko model
export type LynkoLink = {
    name: string;
    url: string;
    // "" = no icon, "lucide:Name" = lucide icon, "data:..." = uploaded image
    icon: string;
};
export type LynkoButton = {
    name: string;
    action: "copy" | "link";
    url?: string;
    // same format of LynkoLink icon
    icon?: string;
};
export type LynkoTheme = {
    background: string;
    text: string;
    accent: string;
    button: string;
    buttonText: string;
    page: string;
}

export type LynkoAlign = "left" | "center" | "right";

export type BannerPosition = "top" | "bottom" | "behind";
export type BannerFit = "cover" | "contain" | "fill";

export type ButtonLayout = "stack" | "inline" | "icons";
export type PronounsPlace = "name" | "description";

export type LynkoStyle = {
    align: LynkoAlign;
    websitesAlign: LynkoAlign;
    pronounsPlace: PronounsPlace;
    buttonLayout: ButtonLayout;
    // percent, 100 = normal size
    textScale: number;
    font: string;
    displayFont: string;
    buttonFont: string;
    borderWidth: number;
    borderColor: string;
    radius: number;
    blur: number;
    opacity: number;
    bannerPosition: BannerPosition;
    bannerHeight: number;
    bannerFit: BannerFit;
    bannerInset: number;
    bannerRadius: number;
};

export type ThemeName = "dark" | "light";

export type Lynko = {
    username: string;
    hello: string;
    pronouns: string;
    description: string;
    buttons: LynkoButton[];
    socialLinks: LynkoLink[];
    socialsWebsite: LynkoLink[];
    theme: LynkoTheme;
    themeName: ThemeName;
    // custom colors of each theme, kept when switching
    savedThemes: Partial<Record<ThemeName, LynkoTheme>>;
    backgroundImage?: string;
    pageImage?: string;
    bannerImage?: string;
    glass: boolean;
    style: LynkoStyle;
    order: SectionId[];
};