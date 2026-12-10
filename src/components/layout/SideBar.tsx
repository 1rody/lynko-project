'use client'

import { useLynko } from "@/src/context/LynkoContext";
import { icons } from "lucide-react";
import LynkoIcon from "@/src/components/lynko/parts/LynkoIcon";
import type { ButtonLayout, PronounsPlace, ThemeName, BannerFit, BannerPosition, LynkoAlign, LynkoTheme, SectionId } from "@/src/types/lynko";
import Link from "next/link";
import { useState } from "react";
import { downloadLynko } from "@/src/lib/downloadLynko";
import { downloadNext } from "@/src/lib/downloadNext";
import { downloadJson } from "@/src/lib/downloadJson";

const colorFields: { key: keyof LynkoTheme; label: string }[] = [
    { key: "background", label: "Background" },
    { key: "text", label: "Text" },
    { key: "accent", label: "Accent" },
    { key: "button", label: "Button" },
    { key: "buttonText", label: "Button text" },
    { key: "page", label: "Page" },
];

const themeNames: ThemeName[] = ["dark", "light"];
const bannerPositions: { key: BannerPosition; label: string }[] = [
    { key: "top", label: "Above" },
    { key: "behind", label: "Behind text" },
    { key: "bottom", label: "Below" },
];
const bannerFits: BannerFit[] = ["cover", "contain", "fill"];
const aligns: LynkoAlign[] = ["left", "center", "right"];
const buttonLayouts: { key: ButtonLayout; label: string }[] = [
    { key: "stack", label: "Stacked" },
    { key: "inline", label: "Inline" },
    { key: "icons", label: "Icons only" },
];
const pronounsPlaces: { key: PronounsPlace; label: string }[] = [
    { key: "name", label: "Under name" },
    { key: "description", label: "Under description" },
];
const iconNames = Object.keys(icons);
const fonts = ["Geist", "Inter", "Poppins", "Montserrat", "Roboto", "DM Sans", "Space Grotesk", "Playfair Display", "Badeen Display", "Bebas Neue", "Pacifico", "Lobster", "Press Start 2P"];

const sectionStyle = "flex flex-col gap-3 border-1 border-gray-200 rounded-4xl p-4";
const titleStyle = "text-xs uppercase font-black tracking-widest text-gray-500";
const inputStyle = "w-full border-1 border-gray-200 rounded-4xl px-4 py-2 bg-white/60 outline-none focus:border-black duration-200";
const primaryButton = "bg-black text-white rounded-4xl px-4 py-2 hover:scale-95 active:scale-90 duration-200";
const ghostButton = "border-1 border-gray-200 rounded-4xl px-3 py-1 hover:border-black active:scale-90 duration-200 disabled:opacity-30 disabled:pointer-events-none";

export default function SideBar() {
    const { lynko, setField, setColor, setTheme, setStyle, moveSection, updateLink, addLink, removeLink, addButton, updateButton, removeButton, moveButton, reset } = useLynko();

    const [open, setOpen] = useState(false);

    function handleBackground(e: React.ChangeEvent<HTMLInputElement>, key: "backgroundImage" | "pageImage" | "bannerImage") {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setField(key, reader.result as string);
        reader.readAsDataURL(file);
        e.target.value = "";
    }

    function handleIcon(e: React.ChangeEvent<HTMLInputElement>, onChange: (icon: string) => void) {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => onChange(reader.result as string);
        reader.readAsDataURL(file);
        e.target.value = "";
    }

    //icon row of a link or button: lucide name or uploaded image
    function iconField(icon: string, onChange: (icon: string) => void) {
        const lucideName = icon.startsWith("lucide:") ? icon.slice(7) : "";
        return (
            <div className="flex gap-2 items-center">
                <span className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full border-1 border-gray-200">
                    <LynkoIcon icon={icon} size={16} />
                </span>
                <input type="text" list="lucide-icons" placeholder="Lucide icon (ex: Globe)" value={lucideName} onChange={(e) => onChange(e.target.value ? `lucide:${e.target.value}` : "")} className={`${inputStyle} text-sm`} />
                <label className={`${ghostButton} cursor-pointer whitespace-nowrap text-sm`}>
                    Upload
                    <input type="file" accept="image/*" onChange={(e) => handleIcon(e, onChange)} className="hidden" />
                </label>
                {icon && (
                    <button onClick={() => onChange("")} className={`${ghostButton} hover:border-red-500 hover:text-red-500 text-sm`}>x</button>
                )}
            </div>
        );
    }

    return (
        <>
        <button onClick={() => setOpen(!open)} className={`${primaryButton} md:hidden fixed bottom-4 right-4 z-60 shadow-xl py-3 uppercase font-black`}>
            {open ? "Preview" : "Edit"}
        </button>
        <nav className={`${open ? "flex" : "hidden"} md:flex h-screen overflow-y-auto backdrop-blur-3xl bg-white/70 w-full md:w-100 fixed z-50 border-r-1 border-gray-200 flex-col gap-4 p-4 pb-20 md:pb-4`}>
            <header className="flex items-center justify-between px-2">
                <h2 className="font-badeen-display text-3xl"><Link href="/">Lynko.edit</Link></h2>
                <button onClick={reset} className={ghostButton}>Reset</button>
            </header>

            <section className={sectionStyle}>
                <p className={titleStyle}>Theme</p>
                <ol className="flex gap-2">
                    {themeNames.map((name) => (
                        <li key={name} className="flex-1">
                            <button onClick={() => setTheme(name)} className={`${lynko.themeName === name ? primaryButton : ghostButton} w-full py-2 capitalize`}>{name}</button>
                        </li>
                    ))}
                </ol>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Lynko background</p>
                {lynko.backgroundImage && (
                    <div className="h-24 rounded-3xl bg-cover bg-center border-1 border-gray-200" style={{ backgroundImage: `url(${lynko.backgroundImage})` }} />
                )}
                <div className="flex gap-2">
                    <label className={`${primaryButton} flex-1 text-center cursor-pointer`}>
                        {lynko.backgroundImage ? "Change image" : "Upload image"}
                        <input type="file" accept="image/*" onChange={(e) => handleBackground(e, "backgroundImage")} className="hidden" />
                    </label>
                    {lynko.backgroundImage && (
                        <button onClick={() => setField("backgroundImage", undefined)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>Remove</button>
                    )}
                </div>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Page background</p>
                {lynko.pageImage && (
                    <div className="h-24 rounded-3xl bg-cover bg-center border-1 border-gray-200" style={{ backgroundImage: `url(${lynko.pageImage})` }} />
                )}
                <div className="flex gap-2">
                    <label className={`${primaryButton} flex-1 text-center cursor-pointer`}>
                        {lynko.pageImage ? "Change image" : "Upload image"}
                        <input type="file" accept="image/*" onChange={(e) => handleBackground(e, "pageImage")} className="hidden" />
                    </label>
                    {lynko.pageImage && (
                        <button onClick={() => setField("pageImage", undefined)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>Remove</button>
                    )}
                </div>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Banner</p>
                {lynko.bannerImage && (
                    <div className="h-24 rounded-3xl bg-cover bg-center border-1 border-gray-200" style={{ backgroundImage: `url(${lynko.bannerImage})` }} />
                )}
                <div className="flex gap-2">
                    <label className={`${primaryButton} flex-1 text-center cursor-pointer`}>
                        {lynko.bannerImage ? "Change banner" : "Upload banner"}
                        <input type="file" accept="image/*" onChange={(e) => handleBackground(e, "bannerImage")} className="hidden" />
                    </label>
                    {lynko.bannerImage && (
                        <button onClick={() => setField("bannerImage", undefined)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>Remove</button>
                    )}
                </div>
                {lynko.bannerImage && (
                    <>
                        <ol className="flex gap-2">
                            {bannerPositions.map((position) => (
                                <li key={position.key} className="flex-1">
                                    <button onClick={() => setStyle("bannerPosition", position.key)} className={`${lynko.style.bannerPosition === position.key ? primaryButton : ghostButton} w-full py-2 text-sm`}>{position.label}</button>
                                </li>
                            ))}
                        </ol>
                        <label className="flex justify-between items-center gap-4">
                            <span>Height <span className="text-xs text-gray-500 font-mono">{lynko.style.bannerHeight}px</span></span>
                            <input type="range" min={60} max={400} value={lynko.style.bannerHeight} onChange={(e) => setStyle("bannerHeight", Number(e.target.value))} className="accent-black" />
                        </label>
                        <ol className="flex gap-2">
                            {bannerFits.map((fit) => (
                                <li key={fit} className="flex-1">
                                    <button onClick={() => setStyle("bannerFit", fit)} className={`${lynko.style.bannerFit === fit ? primaryButton : ghostButton} w-full py-2 text-sm capitalize`}>{fit}</button>
                                </li>
                            ))}
                        </ol>
                        <label className="flex justify-between items-center gap-4">
                            <span>Padding <span className="text-xs text-gray-500 font-mono">{lynko.style.bannerInset}px</span></span>
                            <input type="range" min={0} max={24} value={lynko.style.bannerInset} onChange={(e) => setStyle("bannerInset", Number(e.target.value))} className="accent-black" />
                        </label>
                        <label className="flex justify-between items-center gap-4">
                            <span>Radius <span className="text-xs text-gray-500 font-mono">{lynko.style.bannerRadius}px</span></span>
                            <input type="range" min={0} max={64} value={lynko.style.bannerRadius} onChange={(e) => setStyle("bannerRadius", Number(e.target.value))} className="accent-black" />
                        </label>
                    </>
                )}
            </section>

            <section className={sectionStyle}>
                <label className="flex justify-between items-center cursor-pointer">
                    <span className={titleStyle}>Glass effect</span>
                    <input type="checkbox" checked={lynko.glass} onChange={(e) => setField("glass", e.target.checked)} className="w-5 h-5 accent-black cursor-pointer" />
                </label>
                {lynko.glass && (
                    <>
                        <label className="flex justify-between items-center gap-4">
                            <span>Blur <span className="text-xs text-gray-500 font-mono">{lynko.style.blur}px</span></span>
                            <input type="range" min={0} max={60} value={lynko.style.blur} onChange={(e) => setStyle("blur", Number(e.target.value))} className="accent-black" />
                        </label>
                        <label className="flex justify-between items-center gap-4">
                            <span>Opacity <span className="text-xs text-gray-500 font-mono">{lynko.style.opacity}%</span></span>
                            <input type="range" min={0} max={100} value={lynko.style.opacity} onChange={(e) => setStyle("opacity", Number(e.target.value))} className="accent-black" />
                        </label>
                    </>
                )}
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Border</p>
                <label className="flex justify-between items-center gap-4">
                    <span>Width <span className="text-xs text-gray-500 font-mono">{lynko.style.borderWidth}px</span></span>
                    <input type="range" min={0} max={12} value={lynko.style.borderWidth} onChange={(e) => setStyle("borderWidth", Number(e.target.value))} className="accent-black" />
                </label>
                <label className="flex justify-between items-center gap-4">
                    <span>Radius <span className="text-xs text-gray-500 font-mono">{lynko.style.radius}px</span></span>
                    <input type="range" min={0} max={64} value={lynko.style.radius} onChange={(e) => setStyle("radius", Number(e.target.value))} className="accent-black" />
                </label>
                <label className="flex justify-between items-center">
                    <span>Color</span>
                    <span className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-mono">{lynko.style.borderColor}</span>
                        <input type="color" value={lynko.style.borderColor} onChange={(e) => setStyle("borderColor", e.target.value)} className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border-1 border-gray-200" />
                    </span>
                </label>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Text</p>
                <ol className="flex gap-2">
                    {aligns.map((align) => (
                        <li key={align} className="flex-1">
                            <button onClick={() => setStyle("align", align)} className={`${lynko.style.align === align ? primaryButton : ghostButton} w-full py-2 capitalize`}>{align}</button>
                        </li>
                    ))}
                </ol>
                <label className="flex justify-between items-center gap-4">
                    <span>Scale <span className="text-xs text-gray-500 font-mono">{lynko.style.textScale}%</span></span>
                    <input type="range" min={70} max={150} step={5} value={lynko.style.textScale} onChange={(e) => setStyle("textScale", Number(e.target.value))} className="accent-black" />
                </label>
                <datalist id="google-fonts">
                    {fonts.map((font) => <option key={font} value={font} />)}
                </datalist>
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Font (Google Fonts)</span>
                    <input type="text" list="google-fonts" value={lynko.style.font} onChange={(e) => setStyle("font", e.target.value)} className={inputStyle} />
                </label>
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Display font (name & hello)</span>
                    <input type="text" list="google-fonts" value={lynko.style.displayFont} onChange={(e) => setStyle("displayFont", e.target.value)} className={inputStyle} />
                </label>
                <label className="flex flex-col gap-1">
                    <span className="text-sm">Buttons font</span>
                    <input type="text" list="google-fonts" value={lynko.style.buttonFont} onChange={(e) => setStyle("buttonFont", e.target.value)} className={inputStyle} />
                </label>
                <span className="text-sm">Pronouns</span>
                <ol className="flex gap-2">
                    {pronounsPlaces.map((place) => (
                        <li key={place.key} className="flex-1">
                            <button onClick={() => setStyle("pronounsPlace", place.key)} className={`${lynko.style.pronounsPlace === place.key ? primaryButton : ghostButton} w-full py-2 text-sm`}>{place.label}</button>
                        </li>
                    ))}
                </ol>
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
                <ol className="flex gap-2">
                    {buttonLayouts.map((layout) => (
                        <li key={layout.key} className="flex-1">
                            <button onClick={() => setStyle("buttonLayout", layout.key)} className={`${lynko.style.buttonLayout === layout.key ? primaryButton : ghostButton} w-full py-2 text-sm`}>{layout.label}</button>
                        </li>
                    ))}
                </ol>
                {lynko.buttons.map((button, index) => (
                    <div key={index} className="flex flex-col gap-2 border-1 border-gray-200 rounded-3xl p-3">
                        <input type="text" placeholder="Label" value={button.name} onChange={(e) => updateButton(index, { ...button, name: e.target.value })} className={inputStyle} />
                        {iconField(button.icon ?? "", (icon) => updateButton(index, { ...button, icon }))}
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
                <datalist id="lucide-icons">
                    {iconNames.map((name) => <option key={name} value={name} />)}
                </datalist>
                {lynko.socialLinks.map((link, index) => (
                    <div key={index} className="flex flex-col gap-2">
                    <div className="flex gap-2 items-center">
                        <input type="text" placeholder="Name" value={link.name} onChange={(e) => updateLink("socialLinks", index, { ...link, name: e.target.value })} className={`${inputStyle} w-2/5`} />
                        <input type="url" placeholder="https://" value={link.url} onChange={(e) => updateLink("socialLinks", index, { ...link, url: e.target.value })} className={inputStyle} />
                        <button onClick={() => removeLink("socialLinks", index)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>x</button>
                    </div>
                    {iconField(link.icon, (icon) => updateLink("socialLinks", index, { ...link, icon }))}
                    </div>
                ))}
                <button onClick={() => addLink("socialLinks")} className={primaryButton}>+ Link</button>
            </section>

            <section className={sectionStyle}>
                <p className={titleStyle}>Website</p>
                <ol className="flex gap-2">
                    {aligns.map((align) => (
                        <li key={align} className="flex-1">
                            <button onClick={() => setStyle("websitesAlign", align)} className={`${lynko.style.websitesAlign === align ? primaryButton : ghostButton} w-full py-2 capitalize text-sm`}>{align}</button>
                        </li>
                    ))}
                </ol>
                {lynko.socialsWebsite.map((link, index) => (
                    <div key={index} className="flex flex-col gap-2">
                    <div className="flex gap-2 items-center">
                        <input type="text" placeholder="Name" value={link.name} onChange={(e) => updateLink("socialsWebsite", index, { ...link, name: e.target.value })} className={`${inputStyle} w-2/5`} />
                        <input type="url" placeholder="https://" value={link.url} onChange={(e) => updateLink("socialsWebsite", index, { ...link, url: e.target.value })} className={inputStyle} />
                        <button onClick={() => removeLink("socialsWebsite", index)} className={`${ghostButton} hover:border-red-500 hover:text-red-500`}>x</button>
                    </div>
                    {iconField(link.icon, (icon) => updateLink("socialsWebsite", index, { ...link, icon }))}
                    </div>
                ))}
                <button onClick={() => addLink("socialsWebsite")} className={primaryButton}>+ Website</button>
            </section>

            <section className={`${sectionStyle} mt-auto`}>
                <p className={titleStyle}>Publish</p>
                <button onClick={() => downloadNext(lynko)} className={`${primaryButton} py-3 uppercase font-black`}>Download Next.js</button>
                <button onClick={() => downloadLynko(lynko)} className={`${ghostButton} py-3`}>Download HTML</button>
                <button onClick={() => downloadJson(lynko)} className={`${ghostButton} py-3`}>Export JSON</button>
            </section>
        </nav>
        </>
    )
}
