'use client'

import { useLynko } from "@/src/context/LynkoContext";
import { darkTheme, lightTheme } from "@/src/data/defaultLynko";
import type { LynkoTheme, SectionId } from "@/src/types/lynko";
import Link from "next/link";
import { downloadLynko } from "@/src/lib/downloadLynko";

const colorFields: { key: keyof LynkoTheme; label: string }[] = [
    { key: "background", label: "Background" },
    { key: "text", label: "Text" },
    { key: "accent", label: "Accent" },
    { key: "button", label: "Button" },
    { key: "buttonText", label: "Button text" },
];

const sectionStyle = "flex flex-col gap-3 border-1 border-gray-200 rounded-4xl p-4";
const titleStyle = "text-xs uppercase font-black tracking-widest text-gray-500";
const inputStyle = "w-full border-1 border-gray-200 rounded-4xl px-4 py-2 bg-white/60 outline-none focus:border-black duration-200";
const primaryButton = "bg-black text-white rounded-4xl px-4 py-2 hover:scale-95 active:scale-90 duration-200";
const ghostButton = "border-1 border-gray-200 rounded-4xl px-3 py-1 hover:border-black active:scale-90 duration-200 disabled:opacity-30 disabled:pointer-events-none";

export default function SideBar() {
    const { lynko, setField, setColor, setTheme, moveSection, updateLink, addLink, removeLink, addButton, updateButton, removeButton, moveButton, reset } = useLynko();

    function handleBackground(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setField("backgroundImage", reader.result as string);
        reader.readAsDataURL(file);
        e.target.value = "";
    }

    return (
        <nav className="h-screen overflow-y-auto backdrop-blur-3xl bg-white/70 w-100 fixed z-50 border-r-1 border-gray-200 flex flex-col gap-4 p-4">
            <header className="flex items-center justify-between px-2">
                <h2 className="font-badeen-display text-3xl"><Link href="/">Lynko.edit</Link></h2>
                <button onClick={reset} className={ghostButton}>Reset</button>
            </header>

            <section className={sectionStyle}>
                <p className={titleStyle}>Theme</p>
                <ol className="flex gap-2">
                    <li className="flex-1"><button onClick={() => setTheme(darkTheme)} className={`${primaryButton} w-full`}>Dark</button></li>
                    <li className="flex-1"><button onClick={() => setTheme(lightTheme)} className={`${ghostButton} w-full py-2`}>Light</button></li>
                </ol>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Background</p>
                {lynko.backgroundImage && (
                    <div className="h-24 rounded-3xl bg-cover bg-center border-1 border-gray-200" style={{ backgroundImage: `url(${lynko.backgroundImage})` }} />
                )}
                <div className="flex gap-2">
                    <label className={`${primaryButton} flex-1 text-center cursor-pointer`}>
                        {lynko.backgroundImage ? "Change image" : "Upload image"}
                        <input type="file" accept="image/*" onChange={handleBackground} className="hidden" />
                    </label>
                    {lynko.backgroundImage && (
                        <button onClick={() => setField("backgroundImage", undefined)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>Remove</button>
                    )}
                </div>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Colors</p>
                {colorFields.map((field) => (
                    <label key={field.key} className="flex justify-between items-center">
                        <span>{field.label}</span>
                        <span className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 font-mono">{lynko.theme[field.key]}</span>
                            <input
                                type="color"
                                value={lynko.theme[field.key]}
                                onChange={(e) => setColor(field.key, e.target.value)}
                                className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border-1 border-gray-200"
                            />
                        </span>
                    </label>
                ))}
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Information</p>
                <input type="text" placeholder="Username" value={lynko.username} onChange={(e) => setField("username", e.target.value)} className={inputStyle} />
                <input type="text" placeholder="Hello" value={lynko.hello} onChange={(e) => setField("hello", e.target.value)} className={inputStyle} />
                <input type="text" placeholder="Pronouns" value={lynko.pronouns} onChange={(e) => setField("pronouns", e.target.value)} className={inputStyle} />
                <textarea placeholder="Description" rows={4} value={lynko.description} onChange={(e) => setField("description", e.target.value)} className={`${inputStyle} rounded-3xl resize-none`} />
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Position</p>
                {lynko.order.map((id: SectionId, index) => (
                    <div key={id} className="flex justify-between items-center border-1 border-gray-200 rounded-4xl pl-4 pr-1 py-1">
                        <span className="capitalize">{id}</span>
                        <div className="flex gap-1">
                            <button disabled={index === 0} onClick={() => moveSection(id, -1)} className={ghostButton}>↑</button>
                            <button disabled={index === lynko.order.length - 1} onClick={() => moveSection(id, 1)} className={ghostButton}>↓</button>
                        </div>
                    </div>
                ))}
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Buttons</p>
                {lynko.buttons.map((button, index) => (
                    <div key={index} className="flex flex-col gap-2 border-1 border-gray-200 rounded-3xl p-3">
                        <input type="text" placeholder="Label" value={button.name} onChange={(e) => updateButton(index, { ...button, name: e.target.value })} className={inputStyle} />
                        <select value={button.action} onChange={(e) => updateButton(index, { ...button, action: e.target.value as "copy" | "link" })} className={inputStyle}>
                            <option value="link">Open link</option>
                            <option value="copy">Copy description</option>
                        </select>
                        {button.action === "link" && (
                            <input type="url" placeholder="https://" value={button.url ?? ""} onChange={(e) => updateButton(index, { ...button, url: e.target.value })} className={inputStyle} />
                        )}
                        <div className="flex gap-1 justify-end">
                            <button disabled={index === 0} onClick={() => moveButton(index, -1)} className={ghostButton}>↑</button>
                            <button disabled={index === lynko.buttons.length - 1} onClick={() => moveButton(index, 1)} className={ghostButton}>↓</button>
                            <button onClick={() => removeButton(index)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>Remove</button>
                        </div>
                    </div>
                ))}
                <button onClick={addButton} className={primaryButton}>+ Button</button>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Social links</p>
                {lynko.socialLinks.map((link, index) => (
                    <div key={index} className="flex gap-2 items-center">
                        <input type="text" placeholder="Name" value={link.name} onChange={(e) => updateLink("socialLinks", index, { ...link, name: e.target.value })} className={`${inputStyle} w-2/5`} />
                        <input type="url" placeholder="https://" value={link.url} onChange={(e) => updateLink("socialLinks", index, { ...link, url: e.target.value })} className={inputStyle} />
                        <button onClick={() => removeLink("socialLinks", index)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>x</button>
                    </div>
                ))}
                <button onClick={() => addLink("socialLinks")} className={primaryButton}>+ Link</button>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Website</p>
                {lynko.socialsWebsite.map((link, index) => (
                    <div key={index} className="flex gap-2 items-center">
                        <input type="text" placeholder="Name" value={link.name} onChange={(e) => updateLink("socialsWebsite", index, { ...link, name: e.target.value })} className={`${inputStyle} w-2/5`} />
                        <input type="url" placeholder="https://" value={link.url} onChange={(e) => updateLink("socialsWebsite", index, { ...link, url: e.target.value })} className={inputStyle} />
                        <button onClick={() => removeLink("socialsWebsite", index)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>x</button>
                    </div>
                ))}
                <button onClick={() => addLink("socialsWebsite")} className={primaryButton}>+ Website</button>
            </section>

            <section className={`${sectionStyle} mt-auto`}>
                <p className={titleStyle}>Publish</p>
                <button className={`${primaryButton} py-3 uppercase font-black`}>Save and host</button>
                <button onClick={() => downloadLynko(lynko)} className={`${ghostButton} py-3`}>Download source</button>
            </section>
        </nav>
    )
}
