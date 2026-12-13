'use client'

import type { ButtonLayout, LynkoButton, LynkoTheme } from "@/src/types/lynko";
import LynkoIcon from "@/src/components/lynko/parts/LynkoIcon";
import Link from "next/link";

type MainProps = {
    description: string;
    // pronouns shown under the description, when chosen on the editor
    pronouns?: string;
    buttons: LynkoButton[];
    layout: ButtonLayout;
    theme: LynkoTheme;
};

//how the buttons are placed
const layoutStyle: Record<ButtonLayout, string> = {
    stack: "flex flex-col gap-4",
    inline: "flex flex-wrap gap-3",
    icons: "flex flex-wrap gap-3 [justify-content:var(--lynko-justify)]",
};

export default function Main({ description, pronouns, buttons, layout, theme }: MainProps) {
    function handleClick(button: LynkoButton) {
        if (button.action === "copy") navigator.clipboard.writeText(description);
        else window.open(button.url, "_blank");
    }

    return (
        <main id="main-content" className="flex mt-2 mb-1">
            <article className="flex flex-col gap-4 w-full">
                <div className={layoutStyle[layout]}>
                {buttons.map((button, index) => (
                    <Link 
                        href={button.url || "#"}
                        key={index}
                        title={button.name}
                        onClick={() => handleClick(button)}
                        className={`flex items-center justify-center gap-2 text-center uppercase font-black rounded-3xl hover:scale-105 active:scale-105 duration-200 cursor-pointer [font-family:var(--lynko-button)] ${layout === "icons" ? "w-14 h-14 rounded-full" : "p-4 w-full"} ${layout === "inline" ? "flex-1 min-w-[40%]" : ""}`}
                        style={{ backgroundColor: theme.button, color: theme.buttonText }}
                    >
                        {layout === "icons"
                            ? (button.icon ? <LynkoIcon icon={button.icon} size={24} /> : button.name.charAt(0))
                            : <><LynkoIcon icon={button.icon ?? ""} />{button.name}</>}
                    </Link>
                ))}
                </div>
                <p className="[zoom:var(--lynko-text-scale)] mt-4 font-black text-base leading-snug sm:text-xl sm:leading-normal" style={{ color: theme.text }}>
                    {description}
                </p>
                {pronouns && <span className="[zoom:var(--lynko-text-scale)] -mt-2" style={{ color: theme.accent }}>{pronouns}</span>}
            </article>
        </main>
    )
}
