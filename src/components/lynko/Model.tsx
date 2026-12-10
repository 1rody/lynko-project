'use client' 

//parts
import Header from "@/src/components/lynko/parts/Header";
import Main from "@/src/components/lynko/parts/Main";
import Footer from "@/src/components/lynko/parts/Footer";
import { useLynko } from "@/src/context/LynkoContext";
import type { SectionId } from "@/src/types/lynko";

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
        <section className="h-screen absolute z-4 flex w-full items-center justify-center">
            <div id="lynk-model"  className="flex gap-4 flex-col rounded-4xl p-8 w-100 border-1 border-blue-300/10 shadow-xl" style={{
                backgroundColor: theme.background,
                color: theme.text,
                backgroundImage: lynko.backgroundImage ? `url(${lynko.backgroundImage})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
                    {lynko.order.map((id) => (
                        <div key={id}>{sections[id]}</div>
                    ))}
            </div>
        </section>
    )
}
