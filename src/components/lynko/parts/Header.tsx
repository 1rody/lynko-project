'use client'
export default function Header({ username, hello }: { username: string; hello: string }) {
    return (
        <header id="header-content" >
                <p className="text-white font-badeen-display  text-2xl">{hello}</p>
                <h1 className="text-7xl font-badeen-display -mt-4 relative z-5 text-white">{username}</h1>
        </header>
    )
}
