import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070809] px-6 py-12 text-center text-white">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-lg font-bold tracking-[0.2em] text-amber-100">
          THE IRON REALMS
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
          An interactive guide to the characters, Great Houses, kingdoms, and
          enduring rivalries of Game of Thrones.
        </p>

        <nav
          aria-label="Footer"
          className="mt-7 flex flex-wrap justify-center gap-7 text-sm text-gray-400"
        >
          <Link href="/" className="transition hover:text-amber-400">
            Home
          </Link>
          <Link href="/world" className="transition hover:text-amber-400">
            The World
          </Link>
          <Link href="/kingdoms" className="transition hover:text-amber-400">
            Kingdoms
          </Link>
          <Link href="/characters" className="transition hover:text-amber-400">
            Characters
          </Link>
          <Link href="/history" className="transition hover:text-amber-400">
            History
          </Link>
          <Link href="/iron-throne" className="transition hover:text-amber-400">
            The Iron Throne
          </Link>
        </nav>

        <p className="mx-auto mt-8 max-w-2xl border-t border-white/10 pt-6 text-xs leading-6 text-gray-400">
          Unofficial Game of Thrones fan site featuring original character
          summaries and custom visuals. Not affiliated with, endorsed by, or
          connected to HBO, Warner Bros. Discovery, or George R.R. Martin.
        </p>

        <p className="mt-3 text-xs text-gray-500">
          © 2026 The Iron Realms · Fan Companion Project
        </p>
      </div>
    </footer>
  );
}
