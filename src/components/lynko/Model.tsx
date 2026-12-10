'use client' 

//parts
import Header from "@/src/components/lynko/parts/Header";
import Main from "@/src/components/lynko/parts/Main";
import Footer from "@/src/components/lynko/parts/Footer";
import { useLynko } from "@/src/context/LynkoContext";
import type { Lynko, SectionId } from "@/src/types/lynko";
import { LYNKO_URL } from "@/src/data/site";
import { bannerStyle, cardStyle, googleFontsUrl, pageStyle } from "@/src/lib/lynkoStyle";

type ModelProps = {
    // when the editor sidebar is on the side
    editor?: boolean;
};

export default function Model({ editor = false }: ModelProps) {
    const { lynko } = useLynko();
    return <LynkoView lynko={lynko} editor={editor} />;
}

export function LynkoView({ lynko, editor = false }: { lynko: Lynko; editor?: boolean }) {
    const { theme } = lynko;
    const banner = Boolean(lynko.bannerImage);
    const position = lynko.style.bannerPosition;
    const underName = lynko.style.pronounsPlace === "name";

    const sections: Record<SectionId, React.ReactNode> = {
        header: <Header username={lynko.username} hello={lynko.hello} pronouns={underName ? lynko.pronouns : ""} theme={theme} />,
        main: (
            <Main
                    description={lynko.description}
                    pronouns={underName ? "" : lynko.pronouns}
                    layout={lynko.style.buttonLayout}
                    buttons={lynko.buttons}
                    theme={theme}
            />
        ),
        footer: <Footer socialLinks={lynko.socialLinks} socialsWebsite={lynko.socialsWebsite} theme={theme} />,
    }
    return (
        <section className={`min-h-screen absolute z-4 flex w-full items-center justify-center p-4 pb-20 ${editor ? "md:pl-104" : ""}`} style={pageStyle(lynko)}>
            <link rel="stylesheet" href={googleFontsUrl(lynko)} />
            <div id="lynk-model" className="flex gap-4 flex-col w-full max-w-100 shadow-xl hover:scale-105 duration-300 [--card-pad:24px] sm:[--card-pad:32px]" style={cardStyle(lynko)}>
                    {banner && position === "top" && <div style={bannerStyle(lynko, true)} />}
                    {lynko.order.map((id, index) => (
                        banner && position === "behind" && id === "header"
                            ? <div key={id} style={bannerStyle(lynko, index === 0)}>{sections[id]}</div>
                            : <div key={id}>{sections[id]}</div>
                    ))}
                    {banner && position === "bottom" && <div style={bannerStyle(lynko, false)} />}
            </div>
            {!editor && (
                <aside className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm">
                    <a href={LYNKO_URL} target="_blank" className="whitespace-nowrap rounded-4xl px-4 py-2 bg-black/60 text-white backdrop-blur-xl hover:scale-105 duration-200">
                        Created with <b>Lynko</b>
                    </a>
                    <a href={`${LYNKO_URL}/creation`} target="_blank" title="Create your lynko" className="w-9 h-9 flex items-center justify-center rounded-full bg-black/60 text-white text-xl backdrop-blur-xl hover:scale-105 duration-200">+</a>
                </aside>
            )}
        </section>
    )
}
