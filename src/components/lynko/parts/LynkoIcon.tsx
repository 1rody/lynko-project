'use client'

import { icons } from "lucide-react";

type LynkoIconProps = {
    icon: string;
    size?: number;
};

//renders a lucide icon ("lucide:Name") or an uploaded image ("data:...")
export default function LynkoIcon({ icon, size = 20 }: LynkoIconProps) {
    if (!icon) return null;

    if (icon.startsWith("lucide:")) {
        const Icon = icons[icon.slice(7) as keyof typeof icons];
        return Icon ? <Icon size={size} /> : null;
    }

    // eslint-disable-next-line @next/next/no-img-element
    return <img src={icon} alt="" width={size} height={size} className="object-contain" />;
}
