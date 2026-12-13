import Link from "next/link";
import { HISTORY_ERAS } from "../../data/gotData";

export const metadata = {
  title: "History | The Iron Realms",
  description:
    "Trace the defining eras of Game of Thrones from the Age of Heroes and Aegon's Conquest to the War of the Five Kings.",
};

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-[#090b0e] px-6 pt-28 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs tracking-[0.4em] text-amber-400">
          CHRONICLES OF THE REALM
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-6xl">
          Written in History
        </h1>
        <p className="mt-5 text-base leading-8 text-gray-300">
          Every alliance, feud, and throne room betrayal in Game of Thrones is
          rooted in centuries of conquest, broken vows, and winter prophecies.
        </p>

        <ol className="mt-14 space-y-6 border-l border-amber-500/30 pl-6">
          {HISTORY_ERAS.map((item) => (
            <li
              key={item.era}
              className="relative border border-white/10 bg-[#101318] p-6"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[31px] h-3 w-3 rounded-full border border-amber-400 bg-[#090b0e]"
              />
              <p className="text-xs tracking-[0.25em] text-amber-400">
                {item.period.toUpperCase()}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                {item.era}
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-300">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/characters"
            className="border border-amber-500 bg-amber-500 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-black transition hover:bg-transparent hover:text-amber-400"
          >
            MEET THE CHARACTERS
          </Link>
          <Link
            href="/iron-throne"
            className="border border-white/20 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-white transition hover:border-amber-400 hover:text-amber-300"
          >
            EXPLORE THE IRON THRONE
          </Link>
        </div>
      </div>
    </div>
  );
}
