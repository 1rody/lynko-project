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