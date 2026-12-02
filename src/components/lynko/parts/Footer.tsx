'use client'
import Link from "next/link";

export default function Footer({ socialLinks, socialswebsite }: { socialLinks: any[]; socialswebsite: any[] }) {
    return (
                <footer id="social-links" className="flex flex-col gap-4 justify-center">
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
                </footer>
    )
}