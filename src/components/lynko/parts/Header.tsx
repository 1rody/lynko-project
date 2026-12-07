'use client'
export default function Header({ username, hello }: { username: string; hello: string }) {
    return (
        <header id="header-content" >
                <p className="text-white font-badeen-display  text-2xl">{hello}</p>
                <h1 className="text-7xl font-badeen-display -mt-4 relative z-5 text-white">{username}</h1>
        </header>
    )
}

// 'use client'
//
// import type { LynkoTheme } from "@/src/types/lynko";
//
// type HeaderProps = {
//     username: string;
//     hello: string;
//     pronouns: string;
//     theme: LynkoTheme;
// };
//
// export default function Header({ username, hello, pronouns, theme }: HeaderProps) {
//     return (
//         <header id="header-content" style={{ color: theme.text }}>
//             <p className="font-badeen-display text-2xl">{hello}</p>
//             <h1 className="text-7xl font-badeen-display -mt-4 relative z-5">{username}</h1>
//             <span style={{ color: theme.accent }}>{pronouns}</span>
//         </header>
//     )
// }
