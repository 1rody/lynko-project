import JSZip from "jszip";
import type { Lynko } from "@/src/types/lynko";
import { LYNKO_URL } from "@/src/data/site";
import { withIconImages } from "@/src/lib/lynkoIcons";

const packageJson = (name: string) => JSON.stringify({
    name,
    version: "0.1.0",
    private: true,
    scripts: { dev: "next dev", build: "next build", start: "next start" },
    dependencies: { next: "16.4.6", react: "19.3.1", "react-dom": "19.3.1" },
    devDependencies: { "@types/node": "^20.19.43", "@types/react": "^19.3.3", "@types/react-dom": "^19.3.0", typescript: "^5.9.3" },
}, null, 2);

const tsconfig = JSON.stringify({
    compilerOptions: {
        target: "ES2017",
        lib: ["dom", "dom.iterable", "esnext"],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: "esnext",
        moduleResolution: "bundler",
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: "react-jsx",
        incremental: true,
        plugins: [{ name: "next" }],
        paths: { "@/*": ["./*"] },
    },
    include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    exclude: ["node_modules"],
}, null, 2);

const nextConfig = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
`;

const gitignore = `node_modules
.next
out
next-env.d.ts
*.tsbuildinfo
`;

const readme = (name: string) => `# ${name}

Made with Lynko.

\`\`\`bash
bun install   # or npm install
bun dev       # or npm run dev
\`\`\`

Open http://localhost:3000. To change texts, colors or links, edit \`lynko.json\`.
`;

const layout = `import type { Metadata } from "next";
import lynko from "@/lynko.json";
import "./globals.css";

export const metadata: Metadata = {
    title: lynko.username + " | Lynko",
    description: lynko.description,
};

function fontsUrl() {
    const families = [...new Set([lynko.style.font, lynko.style.displayFont, lynko.style.buttonFont])]
        .map((font) => "family=" + font.trim().replaceAll(" ", "+"))
        .join("&");
    return "https://fonts.googleapis.com/css2?" + families + "&display=swap";
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" href={fontsUrl()} />
            </head>
            <body>{children}</body>
        </html>
    );
}
`;

const page = `import lynko from "@/lynko.json";
import CopyButton from "@/components/CopyButton";

const justify = { left: "flex-start", center: "center", right: "flex-end" } as const;

function withAlpha(hex: string, opacity: number) {
    return hex.slice(0, 7) + Math.round((opacity / 100) * 255).toString(16).padStart(2, "0");
}

export default function Home() {
    const { theme, style } = lynko;
    const align = style.align as keyof typeof justify;
    const position = style.bannerPosition;
    const hasBanner = Boolean(lynko.bannerImage);
    const sizes = { cover: "cover", contain: "contain", fill: "100% 100%" } as Record<string, string>;
    const edge = "calc(" + style.bannerInset + "px - var(--card-pad))";
    const banner = (first: boolean): React.CSSProperties => ({
        backgroundImage: "url(" + lynko.bannerImage + ")",
        backgroundSize: sizes[style.bannerFit],
        minHeight: style.bannerHeight,
        borderRadius: style.bannerRadius,
        marginLeft: edge,
        marginRight: edge,
        marginTop: first && position !== "bottom" ? edge : undefined,
        marginBottom: position === "bottom" ? edge : undefined,
        padding: position === "behind" ? "24px calc(var(--card-pad) - " + style.bannerInset + "px)" : undefined,
    });
    const blur = lynko.glass ? "blur(" + style.blur + "px)" : undefined;

    const sections: Record<string, React.ReactNode> = {
        header: (
            <header>
                <p className="display hello">{lynko.hello}</p>
                <h1 className="display">{lynko.username}</h1>
                {style.pronounsPlace === "name" && <span style={{ color: theme.accent }}>{lynko.pronouns}</span>}
            </header>
        ),
        main: (
            <main>
                <div className={"buttons " + style.buttonLayout} style={{ justifyContent: style.buttonLayout === "icons" ? justify[align] : undefined }}>
                    {lynko.buttons.map((button, index) => {
                        const buttonStyle = { background: theme.button, color: theme.buttonText };
                        const content = style.buttonLayout === "icons"
                            ? (button.icon ? <img src={button.icon} alt="" width={24} height={24} /> : button.name.charAt(0))
                            : <>{button.icon && <img src={button.icon} alt="" width={20} height={20} />}<span className="label">{button.name}</span></>;
                        if (button.action === "copy") {
                            return <CopyButton key={index} text={lynko.description} label={button.name} style={buttonStyle}>{content}</CopyButton>;
                        }
                        return <a key={index} className="btn" title={button.name} style={buttonStyle} href={button.url ?? "#"} target="_blank">{content}</a>;
                    })}
                </div>
                <p className="description">{lynko.description}</p>
                {style.pronounsPlace !== "name" && <span className="pronouns" style={{ color: theme.accent }}>{lynko.pronouns}</span>}
            </main>
        ),
        footer: (
            <footer>
                <div className="socials" style={{ justifyContent: justify[align] }}>
                    {lynko.socialLinks.map((link, index) => (
                        <a key={index} href={link.url} style={{ color: theme.text }}>{link.icon && <img src={link.icon} alt="" width={20} height={20} />}{link.name}</a>
                    ))}
                </div>
                <div className="websites display" style={{ justifyContent: justify[style.websitesAlign as keyof typeof justify] }}>
                    {lynko.socialsWebsite.map((link, index) => (
                        <a key={index} className="website" href={link.url} style={{ background: theme.buttonText, color: theme.accent }}>{link.icon && <img src={link.icon} alt="" width={22} height={22} />}{link.name}</a>
                    ))}
                </div>
            </footer>
        ),
    };

    return (
        <div
            className="page"
            style={{
                backgroundColor: theme.page,
                backgroundImage: lynko.pageImage ? "url(" + lynko.pageImage + ")" : undefined,
                ["--display" as string]: '"' + style.displayFont + '", cursive',
                ["--text-scale" as string]: style.textScale / 100,
                ["--button" as string]: '"' + style.buttonFont + '", sans-serif',
            }}
        >
            <div
                className="card"
                style={{
                    backgroundColor: lynko.glass ? withAlpha(theme.background, style.opacity) : theme.background,
                    backgroundImage: lynko.backgroundImage ? "url(" + lynko.backgroundImage + ")" : undefined,
                    backdropFilter: blur,
                    WebkitBackdropFilter: blur,
                    border: style.borderWidth + "px solid " + style.borderColor,
                    borderRadius: style.radius,
                    color: theme.text,
                    textAlign: align,
                    fontFamily: '"' + style.font + '", sans-serif',
                }}
            >
                {hasBanner && position === "top" && <div className="banner" style={banner(true)} />}
                {lynko.order.map((id, index) => (
                    hasBanner && position === "behind" && id === "header"
                        ? <div key={id} className="banner behind" style={banner(index === 0)}>{sections[id]}</div>
                        : <div key={id}>{sections[id]}</div>
                ))}
                {hasBanner && position === "bottom" && <div className="banner" style={banner(false)} />}
            </div>
            <aside className="made">
                <a href="LYNKO_URL" target="_blank">Created with <b>Lynko</b></a>
                <a className="plus" href="LYNKO_URL/creation" target="_blank" title="Create your lynko">+</a>
            </aside>
        </div>
    );
}
`;

const copyButton = `"use client";

type CopyButtonProps = {
    text: string;
    label: string;
    style: React.CSSProperties;
    children: React.ReactNode;
};

export default function CopyButton({ text, label, style, children }: CopyButtonProps) {
    return (
        <button className="btn" title={label} style={style} onClick={() => navigator.clipboard.writeText(text)}>
            {children}
        </button>
    );
}
`;

const globals = `* { box-sizing: border-box; margin: 0; }
.page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background-size: cover; background-position: center; }
.card { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 400px; padding: 32px; background-size: cover; background-position: center; box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); }
.card { position: relative; overflow: hidden; --card-pad: 32px; padding: var(--card-pad); }
.banner { background-position: center; background-repeat: no-repeat; flex-shrink: 0; }
.banner.behind { display: flex; flex-direction: column; justify-content: flex-end; }
h1 { overflow-wrap: anywhere; }
@media (max-width: 640px) { .card { --card-pad: 24px; } .buttons { display: flex; flex-direction: column; gap: 16px; }
.buttons.inline { flex-direction: row; flex-wrap: wrap; gap: 12px; }
.buttons.inline .btn { flex: 1; min-width: 40%; }
.buttons.icons { flex-direction: row; flex-wrap: wrap; gap: 12px; }
.buttons.icons .btn { width: 56px; height: 56px; padding: 0; border-radius: 50%; }
.buttons.icons .label { display: none; }
header, footer, .description, main .pronouns { zoom: var(--text-scale); }
.description { font-size: 16px; line-height: 1.375; } h1 { font-size: 60px; } }
.display { font-family: var(--display); }
.hello { font-size: 24px; }
h1 { font-size: 72px; line-height: 1; margin-top: -8px; }
main { display: flex; flex-direction: column; gap: 16px; }
.btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 16px; border: none; border-radius: 24px; text-align: center; text-transform: uppercase; font-weight: 900; font-size: 16px; text-decoration: none; cursor: pointer; font-family: var(--button); }
.made { position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; font: 14px sans-serif; }
.made a { white-space: nowrap; color: #fff; background: rgb(0 0 0 / 0.6); backdrop-filter: blur(24px); border-radius: 32px; padding: 8px 16px; text-decoration: none; transition: transform 200ms; }
.made a:hover { transform: scale(1.05); }
.made .plus { width: 36px; height: 36px; padding: 0; display: flex; align-items: center; justify-content: center; font-size: 20px; }
.page { padding-bottom: 80px; }
.card { transition: transform 300ms; }
.card:hover { transform: scale(1.05); }
.btn, .website { transition: transform 200ms; }
.btn:hover, .btn:active, .website:hover, .website:active { transform: scale(1.05); }
.description { margin-top: 16px; font-weight: 900; font-size: 20px; }
footer { display: flex; flex-direction: column; gap: 16px; }
.socials { display: flex; gap: 16px; }
.socials a, .website { display: inline-flex; align-items: center; gap: 4px; }
main .pronouns { margin-top: -8px; }
.websites { display: flex; gap: 16px; padding: 8px; }
.website { padding: 0 8px; font-size: 24px; border-radius: 24px; text-decoration: none; }
`;

function slug(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lynko";
}

function moveImage(zip: JSZip, dataUrl: string | undefined, name: string) {
    if (!dataUrl?.startsWith("data:")) return dataUrl;
    const [meta, base64] = dataUrl.split(",");
    const extension = meta.match(/image\/(\w+)/)?.[1] ?? "png";
    const file = `${name}.${extension === "jpeg" ? "jpg" : extension}`;
    zip.file(`public/${file}`, base64, { base64: true });
    return `/${file}`;
}

export async function downloadNext(lynko: Lynko) {
    const name = slug(lynko.username);
    const zip = new JSZip();
    const root = zip.folder(name)!;

    const data: Lynko = {
        ...withIconImages(lynko),
        backgroundImage: moveImage(root, lynko.backgroundImage, "card-background") ?? "",
        pageImage: moveImage(root, lynko.pageImage, "page-background") ?? "",
        bannerImage: moveImage(root, lynko.bannerImage, "banner") ?? "",
    };

    root.file("package.json", packageJson(name));
    root.file("tsconfig.json", tsconfig);
    root.file("next.config.ts", nextConfig);
    root.file(".gitignore", gitignore);
    root.file("README.md", readme(lynko.username));
    root.file("lynko.json", JSON.stringify(data, null, 2));
    root.file("app/layout.tsx", layout);
    root.file("app/page.tsx", page.replaceAll("LYNKO_URL", LYNKO_URL));
    root.file("app/globals.css", globals);
    root.file("components/CopyButton.tsx", copyButton);

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}-next.zip`;
    a.click();
    URL.revokeObjectURL(url);
}
