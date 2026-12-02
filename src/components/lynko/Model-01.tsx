'use client' 

import Image from "next/image";
import Link from "next/link";

const username = "USERNAME";
const hello = "Hi im lukas";
const description = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, natus alias repellendus reiciendis delectus temporibus earum dolo.";
const socialLinks = [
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
const socialswebsite = [
    {
        name: "luka.dev",
        url: "#",
        icon: ""
    },
]
const descriptionButtons = [
    {
        name: "Talk with me",
        action: () => {
            navigator.clipboard.writeText(description);
        }
    },
]
export default function Model() {
    return (
        <section className="h-screen absolute z-4 flex w-full items-center justify-center">
            <div id="lynk-model" className="flex gap-4 flex-col rounded-4xl theme-01 p-4 w-90 border-1 border-blue-300/10 bg-red-500/90"> 
                <header id="header-content" >
                    <p className="text-white font-badeen-display  text-2xl p-3">{hello}</p>
                    <h1 className="text-6xl font-badeen-display -mt-5 relative z-5 text-center  text-white">{username}</h1>
                </header>
                <main id="main-content" className="flex mt-2 mb-1">
                    <article>
                      {descriptionButtons.map((button, index) => (
                        <button key={index} onClick={button.action} className="bg-red-300 text-black text-center p-4 rounded-3xl w-full m-1">
                            {button.name}
                        </button>
                    ))}

                        <p className="text-black text-xl ">
                            {description}
                        </p>
                    </article>
                </main>
                <section id="social-links" className="flex flex-col gap-4 justify-center">
                    <div className="flex gap-4 hidden justify-center">
                        {socialLinks.map((link, index) => (
                            <Link key={index} href={link.url} className="text-black">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <div className="flex gap-4 justify-end font-badeen-display p-2">
                        {socialswebsite.map((link, index) => (
                            <Link key={index} href={link.url} className="text-red-400 bg-black px-2 text-2xl rounded-3xl">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </section>
    )
}