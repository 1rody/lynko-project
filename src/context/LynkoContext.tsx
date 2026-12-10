'use client'

import { createContext, useContext, useEffect, useState } from "react";
import type { Lynko, LynkoButton, LynkoLink, LynkoStyle, LynkoTheme, SectionId, ThemeName } from "@/src/types/lynko";
import { defaultLynko, themes } from "@/src/data/defaultLynko";

type LynkoContextValue = {
    lynko: Lynko;
    setField: <K extends keyof Lynko>(key: K, value: Lynko[K]) => void;
    setColor: (key: keyof LynkoTheme, value: string) => void;
    setTheme: (name: ThemeName) => void;
    setStyle: <K extends keyof LynkoStyle>(key: K, value: LynkoStyle[K]) => void;
    moveSection: (id: SectionId, direction: -1 | 1) => void;
    updateLink: (list: "socialLinks" | "socialsWebsite", index: number, link: LynkoLink) => void;
    addLink: (list: "socialLinks" | "socialsWebsite") => void;
    removeLink: (list: "socialLinks" | "socialsWebsite", index: number) => void;
    addButton: () => void;
    updateButton: (index: number, button: LynkoButton) => void;
    removeButton: (index: number) => void;
    moveButton: (index: number, direction: -1 | 1) => void;
    reset: () => void;
};

const LynkoContext = createContext<LynkoContextValue | null>(null);

const STORAGE_KEY = "lynko";

export function LynkoProvider({ children }: { children: React.ReactNode }) {
    const [lynko, setLynko] = useState<Lynko>(defaultLynko);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            setLynko({ ...defaultLynko, ...parsed, theme: { ...defaultLynko.theme, ...parsed.theme }, style: { ...defaultLynko.style, ...parsed.style } });
        }
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (!loaded) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(lynko));
        } catch {
            console.warn("lynko: localStorage is full, the background image is too big to be saved");
        }
    }, [lynko, loaded]);

    function setField<K extends keyof Lynko>(key: K, value: Lynko[K]) {
        setLynko((prev) => ({ ...prev, [key]: value }));
    }

    function setColor(key: keyof LynkoTheme, value: string) {
        setLynko((prev) => ({ ...prev, theme: { ...prev.theme, [key]: value } }));
    }

    function setStyle<K extends keyof LynkoStyle>(key: K, value: LynkoStyle[K]) {
        setLynko((prev) => ({ ...prev, style: { ...prev.style, [key]: value } }));
    }

    function setTheme(name: ThemeName) {
        setLynko((prev) => {
            if (prev.themeName === name) return prev;
            const savedThemes = { ...prev.savedThemes, [prev.themeName]: prev.theme };
            return { ...prev, savedThemes, themeName: name, theme: savedThemes[name] ?? themes[name] };
        });
    }

    function moveSection(id: SectionId, direction: -1 | 1) {
        setLynko((prev) => {
            const order = [...prev.order];
            const from = order.indexOf(id);
            const to = from + direction;
            if (to < 0 || to >= order.length) return prev;
            [order[from], order[to]] = [order[to], order[from]];
            return { ...prev, order };
        });
    }

    function updateLink(list: "socialLinks" | "socialsWebsite", index: number, link: LynkoLink) {
        setLynko((prev) => ({
            ...prev,
            [list]: prev[list].map((item, i) => (i === index ? link : item)),
        }));
    }

    function addLink(list: "socialLinks" | "socialsWebsite") {
        setLynko((prev) => ({
            ...prev,
            [list]: [...prev[list], { name: "new link", url: "#", icon: "" }],
        }));
    }

    function removeLink(list: "socialLinks" | "socialsWebsite", index: number) {
        setLynko((prev) => ({
            ...prev,
            [list]: prev[list].filter((_, i) => i !== index),
        }));
    }

    function addButton() {
        setLynko((prev) => ({
            ...prev,
            buttons: [...prev.buttons, { name: "new button", action: "link", url: "#" }],
        }));
    }

    function updateButton(index: number, button: LynkoButton) {
        setLynko((prev) => ({
            ...prev,
            buttons: prev.buttons.map((item, i) => (i === index ? button : item)),
        }));
    }

    function removeButton(index: number) {
        setLynko((prev) => ({
            ...prev,
            buttons: prev.buttons.filter((_, i) => i !== index),
        }));
    }

    function moveButton(index: number, direction: -1 | 1) {
        setLynko((prev) => {
            const buttons = [...prev.buttons];
            const to = index + direction;
            if (to < 0 || to >= buttons.length) return prev;
            [buttons[index], buttons[to]] = [buttons[to], buttons[index]];
            return { ...prev, buttons };
        });
    }

    function reset() {
        setLynko(defaultLynko);
    }

    return (
        <LynkoContext.Provider value={{ lynko, setField, setColor, setTheme, setStyle, moveSection, updateLink, addLink, removeLink, addButton, updateButton, removeButton, moveButton, reset }}>
            {children}
        </LynkoContext.Provider>
    );
}

export function useLynko() {
    const context = useContext(LynkoContext);
    if (!context) throw new Error("useLynko must be used inside <LynkoProvider>");
    return context;
}
