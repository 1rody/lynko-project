'use client' 

export default function Selector() {
    return (
        <nav className="h-screen backdrop-blur-3xl b w-100 fixed z-50 border-r-1 flex flex-col">
            <section>
                <p>
                    Theme
                </p>
                <ol>
                    <li><button>Dark</button></li>
                    <li><button>Dark</button></li>
                </ol>
            </section>
            <section>
                <p>
                    Information
                </p>
                <div id="content">
                    <input type="text" name="username" id="username" />
                    <input type="text" name="pronoums" id="pronoums" />
                    <textarea name="description" id="description" />
                </div>
            </section>
        </nav>
    )
}