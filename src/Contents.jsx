export default function Contents({ lessons }) {
    return (
        <main className="grid min-h-screen place-items-center bg-[#f0f1f3] px-4 py-12">
            <div className="w-full max-w-md">
                <h1 className="mb-8 text-center text-4xl font-bold text-black">Зміст</h1>
                <nav aria-label="Зміст" className="space-y-4 rounded-lg bg-white p-5 shadow-md sm:p-6">
                    {lessons.map(({ path, title }) => (
                        <a
                            key={path}
                            href={`/#${path}`}
                            className="block rounded-lg bg-[#1d64e8] px-4 py-4 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                        >
                            {title}
                        </a>
                    ))}
                </nav>
            </div>
        </main>
    )
}
