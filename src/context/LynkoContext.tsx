// 'use client'
//
// import { createContext, useContext, useEffect, useState } from "react";
// import type { Lynko, LynkoLink, LynkoTheme, SectionId } from "@/src/types/lynko";
// import { defaultLynko } from "@/src/data/defaultLynko";
//
// type LynkoContextValue = {
//     lynko: Lynko;
//     setField: <K extends keyof Lynko>(key: K, value: Lynko[K]) => void;
//     setColor: (key: keyof LynkoTheme, value: string) => void;
//     setTheme: (theme: LynkoTheme) => void;
//     moveSection: (id: SectionId, direction: -1 | 1) => void;
//     updateLink: (list: "socialLinks" | "socialsWebsite", index: number, link: LynkoLink) => void;
//     addLink: (list: "socialLinks" | "socialsWebsite") => void;
//     removeLink: (list: "socialLinks" | "socialsWebsite", index: number) => void;
//     reset: () => void;
// };
//
// const LynkoContext = createContext<LynkoContextValue | null>(null);
//
// const STORAGE_KEY = "lynko";
//
// export function LynkoProvider({ children }: { children: React.ReactNode }) {
//     const [lynko, setLynko] = useState<Lynko>(defaultLynko);
//     const [loaded, setLoaded] = useState(false);
//
//     useEffect(() => {
//         const saved = localStorage.getItem(STORAGE_KEY);
//         if (saved) setLynko(JSON.parse(saved));
//         setLoaded(true);
//     }, []);
//
//     useEffect(() => {
//         if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(lynko));
//     }, [lynko, loaded]);
//
//     function setField<K extends keyof Lynko>(key: K, value: Lynko[K]) {
//         setLynko((prev) => ({ ...prev, [key]: value }));
//     }
//
//     function setColor(key: keyof LynkoTheme, value: string) {
//         setLynko((prev) => ({ ...prev, theme: { ...prev.theme, [key]: value } }));
//     }
//
//     function setTheme(theme: LynkoTheme) {
//         setLynko((prev) => ({ ...prev, theme }));
//     }
//
//     function moveSection(id: SectionId, direction: -1 | 1) {
//         setLynko((prev) => {
//             const order = [...prev.order];
//             const from = order.indexOf(id);
//             const to = from + direction;
//             if (to < 0 || to >= order.length) return prev;
//             [order[from], order[to]] = [order[to], order[from]];
//             return { ...prev, order };
//         });
//     }
//
//     function updateLink(list: "socialLinks" | "socialsWebsite", index: number, link: LynkoLink) {
//         setLynko((prev) => ({
//             ...prev,
//             [list]: prev[list].map((item, i) => (i === index ? link : item)),
//         }));
//     }
//
//     function addLink(list: "socialLinks" | "socialsWebsite") {
//         setLynko((prev) => ({
//             ...prev,
//             [list]: [...prev[list], { name: "new link", url: "#", icon: "" }],
//         }));
//     }
//
//     function removeLink(list: "socialLinks" | "socialsWebsite", index: number) {
//         setLynko((prev) => ({
//             ...prev,
//             [list]: prev[list].filter((_, i) => i !== index),
//         }));
//     }
//
//     function reset() {
//         setLynko(defaultLynko);
//     }
//
//     return (
//         <LynkoContext.Provider value={{ lynko, setField, setColor, setTheme, moveSection, updateLink, addLink, removeLink, reset }}>
//             {children}
//         </LynkoContext.Provider>
//     );
// }
//
// export function useLynko() {
//     const context = useContext(LynkoContext);
//     if (!context) throw new Error("useLynko must be used inside <LynkoProvider>");
//     return context;
// }
