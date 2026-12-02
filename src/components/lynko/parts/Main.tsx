'use client'

export default function Main({ description, descriptionButtons }: { description: string; descriptionButtons: any[] }) {
    return (
                <main id="main-content" className="flex mt-2 mb-1">
                    <article className="flex flex-col gap-4 w-full">
                      {descriptionButtons.map((button, index) => (
                        <button key={index} onClick={button.action} className="bg-red-200 text-black text-center uppercase font-black p-4 rounded-3xl w-full m-1">
                            {button.name}
                        </button>
                    ))}

                        <p className="text-black mt-4 font-black text-xl ">
                            {description}
                        </p>
                    </article>
                </main>
    )
}