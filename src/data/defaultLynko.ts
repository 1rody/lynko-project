import type { Lynko, LynkoTheme, ThemeName } from "@/src/types/lynko";

export const darkTheme: LynkoTheme = {
background: "#ef4444",
text: "#ffffff",
accent: "#f87171",
button: "#fecaca",
buttonText: "#000000",
page: "#1f1f1f",
};

export const lightTheme: LynkoTheme = {
     background: "#f5f5f5",
     text: "#111111",
     accent: "#2563eb",
     button: "#111111",
    buttonText: "#ffffff",
     page: "#e5e5e5",
};

export const themes: Record<ThemeName, LynkoTheme> = { dark: darkTheme, light: lightTheme };

export const defaultLynko: Lynko = {
    username: "LUKAS01X",
    hello: "Hi im lukas",
    pronouns: "he/him",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, natus alias repellendus reiciendis delectus temporibus earum dolo.",
    buttons: [
            { name: "Talk with me", action: "copy", url: "" },
    ],
        socialLinks: [
             { name: "Twitter", url: "#", icon: "" },
             { name: "Facebook", url: "#", icon: "" },
             { name: "Instagram", url: "#", icon: "" },
        ],
socialsWebsite: [
    { name: "luka.dev", url: "#", icon: "" },
    ],
    theme: darkTheme,
    themeName: "dark",
    savedThemes: {},
    glass: false,
    style: {
        align: "left",
        websitesAlign: "right",
        pronounsPlace: "name",
        buttonLayout: "stack",
        textScale: 100,
        font: "Geist",
        displayFont: "Badeen Display",
        buttonFont: "Geist",
        borderWidth: 1,
        borderColor: "#93c5fd",
        radius: 32,
        blur: 24,
        opacity: 35,
        bannerPosition: "top",
        bannerHeight: 140,
        bannerFit: "cover",
        bannerInset: 12,
        bannerRadius: 24,
    },
    order: ["header", "main", "footer"],
};
