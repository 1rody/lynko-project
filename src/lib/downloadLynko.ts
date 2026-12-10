import type { Lynko, SectionId } from "@/src/types/lynko";

function escape(text: string) {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

function buildHtml(lynko: Lynko) {
    const { theme } = lynko;

    const buttons = lynko.buttons
        .map((button) => {
            const style = `background:${theme.button};color:${theme.buttonText}`;
            if (button.action === "copy") {
                return `<button class="btn" style="${style}" onclick="navigator.clipboard.writeText(document.getElementById('description').innerText)">${escape(button.name)}</button>`;
            }
            return `<a class="btn" style="${style}" href="${escape(button.url ?? "#")}" target="_blank">${escape(button.name)}</a>`;
        })
        .join("");

    const socialLinks = lynko.socialLinks
        .map((link) => `<a href="${escape(link.url)}" style="color:${theme.text}">${escape(link.name)}</a>`)
        .join("");

    const websites = lynko.socialsWebsite
        .map((link) => `<a class="website" href="${escape(link.url)}" style="background:${theme.buttonText};color:${theme.accent}">${escape(link.name)}</a>`)
        .join("");

    const sections: Record<SectionId, string> = {
        header: `
            <header>
                <p class="display hello">${escape(lynko.hello)}</p>
                <h1 class="display">${escape(lynko.username)}</h1>
                <span style="color:${theme.accent}">${escape(lynko.pronouns)}</span>
            </header>`,
        main: `
            <main>
                ${buttons}
                <p id="description" class="description">${escape(lynko.description)}</p>
            </main>`,
        footer: `
            <footer>
                <div class="socials">${socialLinks}</div>
                <div class="websites display">${websites}</div>
            </footer>`,
    };

    const background = lynko.backgroundImage
        ? `background-image:url(${lynko.backgroundImage});background-size:cover;background-position:center;`
        : "";

    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(lynko.username)} | Lynko</title>
    <link href="https://fonts.googleapis.com/css2?family=Badeen+Display&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; }
        body { min-height: 100vh; display: flex; align-items: center; justify-content: center; font-family: Arial, Helvetica, sans-serif; background: #f5f5f5; padding: 16px; }
        .card { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 400px; padding: 32px; border-radius: 32px; box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); }
        .display { font-family: "Badeen Display", cursive; }
        .hello { font-size: 24px; }
        h1 { font-size: 72px; line-height: 1; margin-top: -8px; }
        main { display: flex; flex-direction: column; gap: 16px; }
        .btn { display: block; width: 100%; padding: 16px; border: none; border-radius: 24px; text-align: center; text-transform: uppercase; font-weight: 900; font-size: 16px; text-decoration: none; cursor: pointer; }
        .description { margin-top: 16px; font-weight: 900; font-size: 20px; }
        footer { display: flex; flex-direction: column; gap: 16px; }
        .socials { display: flex; gap: 16px; justify-content: center; }
        .websites { display: flex; gap: 16px; justify-content: flex-end; padding: 8px; }
        .website { padding: 0 8px; font-size: 24px; border-radius: 24px; text-decoration: none; }
    </style>
</head>
<body>
    <div class="card" style="background-color:${theme.background};color:${theme.text};${background}">
        ${lynko.order.map((id) => sections[id]).join("")}
    </div>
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
