'use client'

import type { LynkoButton, LynkoTheme } from "@/src/types/lynko";

type MainProps = {
    description: string;
    buttons: LynkoButton[];
    theme: LynkoTheme;
};

export default function Main({ description, buttons, theme }: MainProps) {
    function handleClick(button: LynkoButton) {
        if (button.action === "copy") navigator.clipboard.writeText(description);
        else window.open(button.url, "_blank");
    }

    return (
        <main id="main-content" className="flex mt-2 mb-1">
            <article className="flex flex-col gap-4 w-full">
                {buttons.map((button, index) => (
                    <button
                        key={index}
                        onClick={() => handleClick(button)}
                        className="text-center uppercase font-black p-4 rounded-3xl w-full m-1 hover:scale-105 active:scale-105 duration-200 cursor-pointer"
                        style={{ backgroundColor: theme.button, color: theme.buttonText }}
                    >
                        {button.name}
                    </button>
                ))}
                <p className="mt-4 font-black text-base leading-snug sm:text-xl sm:leading-normal" style={{ color: theme.text }}>
                    {description}
                </p>
            </article>
        </main>
    )
}
