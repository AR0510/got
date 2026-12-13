import Image from "next/image";
import Link from "next/link";
import { KINGDOMS, getCharactersByKingdom } from "../../data/gotData";

export const metadata = {
  title: "Kingdoms | The Iron Realms",
  description:
    "Explore the four major realms of Game of Thrones—each with its own living atmosphere, conflicts, and characters.",
};

export default function KingdomsPage() {
  return (
    <div className="min-h-screen bg-[#090b0e] px-6 pt-28 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.4em] text-amber-400">
            THE REALMS OF WESTEROS & ESSOS
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-6xl">
            Walk Through the Kingdoms
          </h1>
          <p className="mt-5 text-base leading-8 text-gray-300">
            Choose a kingdom to experience its living weather and atmosphere—from
            Winterfell&apos;s snowfall and King&apos;s Landing&apos;s golden autumn
            light to crashing coastal waves and drifting eastern leaves.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {KINGDOMS.map((kingdom) => {
            const roster = getCharactersByKingdom(kingdom.slug);

            return (
              <Link
                key={kingdom.slug}
                href={`/kingdoms/${kingdom.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <article className="flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-[#101318] transition duration-300 group-hover:border-amber-500/70">
                  <div>
                    <div className="relative h-60 w-full overflow-hidden">
                      <Image
                        src={kingdom.image}
                        alt={`${kingdom.name} stronghold`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover opacity-60 transition duration-500 group-hover:scale-105 group-hover:opacity-75"
                      />
                    </div>
                    <div className="p-7">
                      <p className="text-xs tracking-[0.25em] text-amber-400">
                        {kingdom.effectLabel.toUpperCase()} · {kingdom.seat.toUpperCase()}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-white group-hover:text-amber-300">
                        {kingdom.name}
                      </h2>
                      <p className="mt-1 text-sm text-gray-300">
                        {kingdom.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-7 text-gray-400">
                        {kingdom.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 px-7 py-4 text-xs text-gray-400">
                    <span>{roster.length} featured characters</span>
                    <span className="font-semibold tracking-[0.2em] text-amber-400">
                      EXPLORE REALM →
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
