import type { Lynko } from "@/src/types/lynko";

// downloads the lynko data, used to self host it (ex: src/data/rody.json)
export function downloadJson(lynko: Lynko) {
    const blob = new Blob([JSON.stringify(lynko, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lynko.json";
    a.click();
    URL.revokeObjectURL(url);
}
