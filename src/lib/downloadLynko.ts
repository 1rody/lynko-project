import type { Lynko, SectionId } from "@/src/types/lynko";
import { LYNKO_URL } from "@/src/data/site";
import { withIconImages } from "@/src/lib/lynkoIcons";
import { bannerStyle, googleFontsUrl, justifyByAlign, toCss, withAlpha } from "@/src/lib/lynkoStyle";

function escape(text: string) {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

export function buildHtml(data: Lynko) {
    const lynko = withIconImages(data);
    const { theme } = lynko;
    const underName = lynko.style.pronounsPlace === "name";
    const pronouns = `<span class="pronouns" style="color:${theme.accent}">${escape(lynko.pronouns)}</span>`;
    const icon = (src: string, size: number) => (src ? `<img src="${escape(src)}" alt="" width="${size}" height="${size}">` : "");

    const layout = lynko.style.buttonLayout;
    // icons only: the icon, or the first letter when there is no icon
    const label = (button: Lynko["buttons"][number]) => layout === "icons"
        ? (button.icon ? icon(button.icon, 24) : escape(button.name.charAt(0)))
        : `${icon(button.icon ?? "", 20)}<span class="label">${escape(button.name)}</span>`;
    const buttons = lynko.buttons
        .map((button) => {
            const style = `background:${theme.button};color:${theme.buttonText}`;
            if (button.action === "copy") {
                return `<button class="btn" title="${escape(button.name)}" style="${style}" onclick="navigator.clipboard.writeText(document.getElementById('description').innerText)">${label(button)}</button>`;
            }
            return `<a class="btn" title="${escape(button.name)}" style="${style}" href="${escape(button.url ?? "#")}" target="_blank">${label(button)}</a>`;
        })
        .join("");

    const socialLinks = lynko.socialLinks
        .map((link) => `<a href="${escape(link.url)}" style="color:${theme.text}">${icon(link.icon, 20)}${escape(link.name)}</a>`)
        .join("");

    const websites = lynko.socialsWebsite
        .map((link) => `<a class="website" href="${escape(link.url)}" style="background:${theme.buttonText};color:${theme.accent}">${icon(link.icon, 22)}${escape(link.name)}</a>`)
        .join("");

    const sections: Record<SectionId, string> = {
        header: `
            <header>
                <p class="display hello">${escape(lynko.hello)}</p>
                <h1 class="display">${escape(lynko.username)}</h1>
                ${underName ? pronouns : ""}
            </header>`,
        main: `
            <main>
                <div class="buttons ${layout}">${buttons}</div>
                <p id="description" class="description">${escape(lynko.description)}</p>
                ${underName ? "" : pronouns}
            </main>`,
        footer: `
            <footer>
                <div class="socials">${socialLinks}</div>
                <div class="websites display">${websites}</div>
            </footer>`,
    };

    const { style } = lynko;
    const background = lynko.backgroundImage
        ? `background-image:url(${lynko.backgroundImage});background-size:cover;background-position:center;`
        : "";
    const pageBackground = lynko.pageImage
        ? `background:${theme.page} url(${lynko.pageImage}) center/cover;`
        : `background:${theme.page};`;
    const cardColor = lynko.glass ? withAlpha(theme.background, style.opacity) : theme.background;
    const glass = lynko.glass ? `backdrop-filter:blur(${style.blur}px);-webkit-backdrop-filter:blur(${style.blur}px);` : "";
    const card = `background-color:${cardColor};color:${theme.text};${background}${glass}border:${style.borderWidth}px solid ${style.borderColor};border-radius:${style.radius}px;text-align:${style.align};font-family:"${escape(style.font)}",sans-serif;`;
    const justify = justifyByAlign[style.align];
    const position = style.bannerPosition;
    const hasBanner = Boolean(lynko.bannerImage);
    const bannerDiv = (first: boolean, inner = "") => `<div style="${escape(toCss(bannerStyle(lynko, first)))}">${inner}</div>`;
    const content = lynko.order
        .map((id, index) => (hasBanner && position === "behind" && id === "header" ? bannerDiv(index === 0, sections[id]) : `<div>${sections[id]}</div>`))
        .join("");
    const body = (hasBanner && position === "top" ? bannerDiv(true) : "") + content + (hasBanner && position === "bottom" ? bannerDiv(false) : "");

    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(lynko.username)} | Lynko</title>
    <link href="${escape(googleFontsUrl(lynko))}" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; }
        body { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; }
        .card { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 400px; padding: 32px; box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); }
        .card { position: relative; overflow: hidden; --card-pad: 32px; padding: var(--card-pad); }
        h1 { overflow-wrap: anywhere; }
        @media (max-width: 640px) { .card { --card-pad: 24px; } .buttons { display: flex; flex-direction: column; gap: 16px; }
        .buttons.inline { flex-direction: row; flex-wrap: wrap; gap: 12px; }
        .buttons.inline .btn { flex: 1; min-width: 40%; }
        .buttons.icons { flex-direction: row; flex-wrap: wrap; gap: 12px; justify-content: ${justify}; }
        .buttons.icons .btn { width: 56px; height: 56px; padding: 0; border-radius: 50%; }
        .buttons.icons .label { display: none; }
        header, footer, .description, main .pronouns { zoom: ${style.textScale / 100}; }
        .description { font-size: 16px; line-height: 1.375; } h1 { font-size: 60px; } }
        .display { font-family: "${escape(style.displayFont)}", cursive; }
        .hello { font-size: 24px; }
        h1 { font-size: 72px; line-height: 1; margin-top: -8px; }
        main { display: flex; flex-direction: column; gap: 16px; }
        .btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 16px; border: none; border-radius: 24px; text-align: center; text-transform: uppercase; font-weight: 900; font-size: 16px; text-decoration: none; cursor: pointer; font-family: "${escape(style.buttonFont)}", sans-serif; }
        .made { position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; font: 14px sans-serif; }
        .made a { white-space: nowrap; color: #fff; background: rgb(0 0 0 / 0.6); backdrop-filter: blur(24px); border-radius: 32px; padding: 8px 16px; text-decoration: none; transition: transform 200ms; }
        .made a:hover { transform: scale(1.05); }
        .made .plus { width: 36px; height: 36px; padding: 0; display: flex; align-items: center; justify-content: center; font-size: 20px; }
        body { padding-bottom: 80px; }
        .card { transition: transform 300ms; }
        .card:hover { transform: scale(1.05); }
        .btn, .website { transition: transform 200ms; }
        .btn:hover, .btn:active, .website:hover, .website:active { transform: scale(1.05); }
        .description { margin-top: 16px; font-weight: 900; font-size: 20px; }
        footer { display: flex; flex-direction: column; gap: 16px; }
        .socials { display: flex; gap: 16px; justify-content: ${justify}; }
        .socials a, .website { display: inline-flex; align-items: center; gap: 4px; }
        main .pronouns { margin-top: -8px; }
        .websites { display: flex; gap: 16px; justify-content: ${justifyByAlign[style.websitesAlign]}; padding: 8px; }
        .website { padding: 0 8px; font-size: 24px; border-radius: 24px; text-decoration: none; }
    </style>
</head>
<body style="${pageBackground}">
    <div class="card" style="${card}">
        ${body}
    </div>
    <aside class="made"><a href="${LYNKO_URL}" target="_blank">Created with <b>Lynko</b></a><a class="plus" href="${LYNKO_URL}/creation" target="_blank" title="Create your lynko">+</a></aside>
</body>
</html>`;
}

export function downloadLynko(lynko: Lynko) {
    const blob = new Blob([buildHtml(lynko)], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lynko.username || "lynko"}.html`;
    a.click();
    URL.revokeObjectURL(url);
}
