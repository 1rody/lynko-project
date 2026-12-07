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
// 'use client'
//
// import type { LynkoTheme } from "@/src/types/lynko";
//
// type MainProps = {
//     description: string;
//     buttonLabel: string;
//     onButtonClick: () => void;
//     theme: LynkoTheme;
// };
//
// export default function Main({ description, buttonLabel, onButtonClick, theme }: MainProps) {
//     return (
//         <main id="main-content" className="flex mt-2 mb-1">
//             <article className="flex flex-col gap-4 w-full">
//                 <button
//                     onClick={onButtonClick}
//                     className="text-center uppercase font-black p-4 rounded-3xl w-full m-1"
//                     style={{ backgroundColor: theme.button, color: theme.buttonText }}
//                 >
//                     {buttonLabel}
//                 </button>
//                 <p className="mt-4 font-black text-xl" style={{ color: theme.text }}>
//                     {description}
//                 </p>
//             </article>
//         </main>
//     )
// }
