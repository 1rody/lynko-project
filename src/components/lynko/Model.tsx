'use client' 

//parts
import Header from "@/src/components/lynko/parts/Header";
import Main from "@/src/components/lynko/parts/Main";
import Footer from "@/src/components/lynko/parts/Footer";
import { useLynko } from "@/src/context/LynkoContext";
import type { SectionId } from "@/src/types/lynko";
import { bannerStyle, cardStyle, googleFontsUrl, pageStyle } from "@/src/lib/lynkoStyle";

export default function Model() {
    const { lynko } = useLynko();
    const { theme } = lynko;
    const banner = Boolean(lynko.bannerImage);
    const position = lynko.style.bannerPosition;

    const sections: Record<SectionId, React.ReactNode> = {
        header: <Header username={lynko.username} hello={lynko.hello} pronouns={lynko.pronouns} theme={theme} />,
        main: (
            <Main
                    description={lynko.description}
                    buttons={lynko.buttons}
                    theme={theme}
            />
        ),
        footer: <Footer socialLinks={lynko.socialLinks} socialsWebsite={lynko.socialsWebsite} theme={theme} />,
    }
    return (
        <section className="min-h-screen absolute z-4 flex w-full items-center justify-center p-4 md:pl-104" style={pageStyle(lynko)}>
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
        </section>
    )
}
