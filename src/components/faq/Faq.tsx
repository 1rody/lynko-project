'use client'

import Link from "next/link"
import { motion } from "motion/react"

const DOCS_URL = "https://github.com/1rody/lynko-project/blob/main/docs/DOCUMENTATION.en.md";

//basic questions, only what lynko really does today
const questions = [
    {
        question: "How do I create my lynko?",
        answer: "Click CREATE NOW, edit your texts, colors, images and links on the sidebar and see every change live on the preview. When it is done, download it.",
    },
    {
        question: "Do I need an account?",
        answer: "No. Lynko has no login, your lynko is saved only on your own browser.",
    },
    {
        question: "How do I download it?",
        answer: "On the Publish area of the sidebar: Download Next.js (a ready to run project), Download HTML (a single file) or Export JSON (only your data).",
    },
    {
        question: "How do I run the Next.js download?",
        answer: "Unzip it, run bun install and bun dev (or npm install and npm run dev) and open localhost:3000. To change it later, edit the lynko.json file.",
    },
    {
        question: "Where can I host it?",
        answer: "Anywhere. The code is yours: Vercel, any hosting provider or your own localhost.",
    },
    {
        question: "Is it free?",
        answer: "Yes, Lynko is a free idea and the download will always be yours.",
    },
];

export default function Faq() {
    return (
        <motion.section initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} id="faq" className="flex flex-col gap-10 w-full items-center justify-center p-10 lg:p-20 min-h-screen">
            <h1 className="lg:text-6xl text-3xl text-center font-black">FAQ</h1>
            <ol className="flex flex-col gap-8 w-full max-w-3xl">
                {questions.map((item) => (
                    <li key={item.question} className="flex flex-col gap-2 border-b-1 border-gray-200 pb-6">
                        <h2 className="text-2xl font-black">{item.question}</h2>
                        <p className="text-black font-medium text-xl">{item.answer}</p>
                    </li>
                ))}
            </ol>
            <ol className="text-xl flex items-center justify-center px-3 py-1 rounded-4xl flex gap-5 border-gray-200">
                <li className="border-b-1 border-b-white active:scale-90 duration-200 hover:border-b-1 hover:border-b-black duration-200">
                    <Link href={DOCS_URL}>Read the software documentation</Link>
                </li>
                <li className="bg-black rounded-4xl hover:scale-95 active:scale-90 duration-200 px-4 py-3 text-white">
                    <Link href="/creation">CREATE NOW</Link>
                </li>
            </ol>
        </motion.section>
    )
}
