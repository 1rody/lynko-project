//export type that reprsents the sections of the lynko model
export type SectionId = "header" | "main" | "footer";

//types for the lynko model
export type LynkoLink = {
    name: string;
    url: string;
    icon: string;
};
export type LynkoButton = {
    name: string;
    action: "copy" | "link";
    url?: string;
};
export type LynkoTheme = {
    background: string;
    text: string;
    accent: string;
    button: string;
    buttonText: string;
}

export type Lynko = {
    username: string;
    hello: string;
    pronouns: string;
    description: string;
    buttons: LynkoButton[];
    socialLinks: LynkoLink[];
    socialsWebsite: LynkoLink[];
    theme: LynkoTheme;
    backgroundImage?: string;
    order: SectionId[];
};