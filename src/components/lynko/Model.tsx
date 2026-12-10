'use client' 

//parts
import Header from "@/src/components/lynko/parts/Header";
import Main from "@/src/components/lynko/parts/Main";
import Footer from "@/src/components/lynko/parts/Footer";
import { useLynko } from "@/src/context/LynkoContext";
import type { SectionId } from "@/src/types/lynko";
import { cardStyle, googleFontsUrl, pageStyle } from "@/src/lib/lynkoStyle";

export default function Model() {
    const { lynko } = useLynko();
    const { theme } = lynko;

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
        <section className="h-screen absolute z-4 flex w-full items-center justify-center" style={pageStyle(lynko)}>
            <link rel="stylesheet" href={googleFontsUrl(lynko)} />
            <div id="lynk-model" className="flex gap-4 flex-col p-8 w-100 shadow-xl" style={cardStyle(lynko)}>
                    {lynko.order.map((id) => (
                        <div key={id}>{sections[id]}</div>
                    ))}
            </div>
        </section>
    )
}
