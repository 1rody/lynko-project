'use client' 

//parts
import Header from "@/src/components/lynko/parts/Header";
import Main from "@/src/components/lynko/parts/Main";
import Footer from "./parts/Footer";

//header
export const username = "LUKAS01X";
export const hello = "Hi im lukas";

//main
export const description = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, natus alias repellendus reiciendis delectus temporibus earum dolo.";
export const descriptionButtons = [
    {
        name: "Talk with me",
        action: () => {
            navigator.clipboard.writeText(description);
        }
    },
]
//footer
export const socialLinks = [
    {
        name: "Twitter",
        url: "#",
        icon: ""
    },
    {
        name: "Facebook",
        url: "#",
        icon: ""
    },
    {
        name: "Instagram",
        url: "#",
        icon: ""
    }
]

export const socialswebsite = [
    {
        name: "luka.dev",
        url: "#",
        icon: ""
    },
]

export default function Model() {
    return (
        <section className="h-screen absolute z-4 flex w-full items-center justify-center">
            <div id="lynk-model" className="flex gap-4 flex-col rounded-4xl theme-01 p-8 w-100 border-1 border-blue-300/10 shadow-xl bg-red-500/85"> 
                <Header username={username} hello={hello} />
                <Main description={description} descriptionButtons={descriptionButtons} socialLinks={socialLinks} socialswebsite={socialswebsite} />
                <Footer socialLinks={socialLinks} socialswebsite={socialswebsite} />
            </div>
        </section>
    )
}

// 'use client'
//
// import Header from "@/src/components/lynko/parts/Header";
// import Main from "@/src/components/lynko/parts/Main";
// import Footer from "@/src/components/lynko/parts/Footer";
// import { useLynko } from "@/src/context/LynkoContext";
// import type { SectionId } from "@/src/types/lynko";
//
// export default function Model() {
//     const { lynko } = useLynko();
//     const { theme } = lynko;
//
//     const sections: Record<SectionId, React.ReactNode> = {
//         header: <Header username={lynko.username} hello={lynko.hello} pronouns={lynko.pronouns} theme={theme} />,
//         main: (
//             <Main
//                 description={lynko.description}
//                 buttonLabel={lynko.buttonLabel}
//                 onButtonClick={() => navigator.clipboard.writeText(lynko.description)}
//                 theme={theme}
//             />
//         ),
//         footer: <Footer socialLinks={lynko.socialLinks} socialsWebsite={lynko.socialsWebsite} theme={theme} />,
//     };
//
//     return (
//         <section className="h-screen absolute z-4 flex w-full items-center justify-center">
//             <div
//                 id="lynk-model"
//                 className="flex gap-4 flex-col rounded-4xl p-8 w-100 border-1 border-blue-300/10 shadow-xl"
//                 style={{ backgroundColor: theme.background, color: theme.text }}
//             >
//                 {lynko.order.map((id) => (
//                     <div key={id}>{sections[id]}</div>
//                 ))}
//             </div>
//         </section>
//     )
// }
