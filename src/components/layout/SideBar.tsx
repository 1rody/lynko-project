'use client' 

export default function Selector() {
    return (
        <nav className="h-screen backdrop-blur-3xl b w-100 fixed z-50 border-r-1 flex flex-col">
            <section>
                <p>
                    Theme
                </p>
                <ol>
                    <li><button>Dark</button></li>
                    <li><button>Dark</button></li>
                </ol>
            </section>
            <section>
                <p>
                    Information
                </p>
                <div id="content">
                    <input type="text" name="username" id="username" />
                    <input type="text" name="pronoums" id="pronoums" />
                    <textarea name="description" id="description" />
                </div>
            </section>
        </nav>
    )
}

// 'use client'
//
// import { useLynko } from "@/src/context/LynkoContext";
// import { darkTheme, lightTheme } from "@/src/data/defaultLynko";
// import type { LynkoTheme, SectionId } from "@/src/types/lynko";
//
// const colorFields: { key: keyof LynkoTheme; label: string }[] = [
//     { key: "background", label: "Background" },
//     { key: "text", label: "Text" },
//     { key: "accent", label: "Accent" },
//     { key: "button", label: "Button" },
//     { key: "buttonText", label: "Button text" },
// ];
//
// export default function SideBar() {
//     const { lynko, setField, setColor, setTheme, moveSection, updateLink, addLink, removeLink, addButton, updateButton, removeButton, moveButton, reset } = useLynko();
//
//     return (
//         <nav className="h-screen overflow-y-auto backdrop-blur-3xl w-100 fixed z-50 border-r-1 flex flex-col gap-6 p-4">
//             <section className="flex flex-col gap-2">
//                 <p>Theme</p>
//                 <ol className="flex gap-2">
//                     <li><button onClick={() => setTheme(darkTheme)}>Dark</button></li>
//                     <li><button onClick={() => setTheme(lightTheme)}>Light</button></li>
//                 </ol>
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Colors</p>
//                 {colorFields.map((field) => (
//                     <label key={field.key} className="flex justify-between items-center">
//                         {field.label}
//                         <input
//                             type="color"
//                             value={lynko.theme[field.key]}
//                             onChange={(e) => setColor(field.key, e.target.value)}
//                         />
//                     </label>
//                 ))}
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Information</p>
//                 <input type="text" value={lynko.username} onChange={(e) => setField("username", e.target.value)} />
//                 <input type="text" value={lynko.hello} onChange={(e) => setField("hello", e.target.value)} />
//                 <input type="text" value={lynko.pronouns} onChange={(e) => setField("pronouns", e.target.value)} />
//                 <textarea value={lynko.description} onChange={(e) => setField("description", e.target.value)} />
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Position</p>
//                 {lynko.order.map((id: SectionId, index) => (
//                     <div key={id} className="flex justify-between items-center">
//                         <span>{id}</span>
//                         <div className="flex gap-2">
//                             <button disabled={index === 0} onClick={() => moveSection(id, -1)}>↑</button>
//                             <button disabled={index === lynko.order.length - 1} onClick={() => moveSection(id, 1)}>↓</button>
//                         </div>
//                     </div>
//                 ))}
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Buttons</p>
//                 {lynko.buttons.map((button, index) => (
//                     <div key={index} className="flex flex-col gap-1 border-b-1 pb-2">
//                         <input type="text" value={button.name} onChange={(e) => updateButton(index, { ...button, name: e.target.value })} />
//                         <select value={button.action} onChange={(e) => updateButton(index, { ...button, action: e.target.value as "copy" | "link" })}>
//                             <option value="link">Open link</option>
//                             <option value="copy">Copy description</option>
//                         </select>
//                         {button.action === "link" && (
//                             <input type="url" value={button.url} onChange={(e) => updateButton(index, { ...button, url: e.target.value })} />
//                         )}
//                         <div className="flex gap-2">
//                             <button disabled={index === 0} onClick={() => moveButton(index, -1)}>↑</button>
//                             <button disabled={index === lynko.buttons.length - 1} onClick={() => moveButton(index, 1)}>↓</button>
//                             <button onClick={() => removeButton(index)}>x</button>
//                         </div>
//                     </div>
//                 ))}
//                 <button onClick={addButton}>+ button</button>
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Social links</p>
//                 {lynko.socialLinks.map((link, index) => (
//                     <div key={index} className="flex gap-2">
//                         <input type="text" value={link.name} onChange={(e) => updateLink("socialLinks", index, { ...link, name: e.target.value })} />
//                         <input type="url" value={link.url} onChange={(e) => updateLink("socialLinks", index, { ...link, url: e.target.value })} />
//                         <button onClick={() => removeLink("socialLinks", index)}>x</button>
//                     </div>
//                 ))}
//                 <button onClick={() => addLink("socialLinks")}>+ link</button>
//             </section>
//
//             <section className="flex flex-col gap-2">
//                 <p>Website</p>
//                 {lynko.socialsWebsite.map((link, index) => (
//                     <div key={index} className="flex gap-2">
//                         <input type="text" value={link.name} onChange={(e) => updateLink("socialsWebsite", index, { ...link, name: e.target.value })} />
//                         <input type="url" value={link.url} onChange={(e) => updateLink("socialsWebsite", index, { ...link, url: e.target.value })} />
//                         <button onClick={() => removeLink("socialsWebsite", index)}>x</button>
//                     </div>
//                 ))}
//                 <button onClick={() => addLink("socialsWebsite")}>+ website</button>
//             </section>
//
//             <button onClick={reset}>Reset</button>
//         </nav>
//     )
// }
