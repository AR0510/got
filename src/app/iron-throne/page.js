import Image from "next/image";
import Link from "next/link";
import RegionAtmosphere from "../../components/RegionAtmosphere";
import { CHARACTERS } from "../../data/gotData";

export const metadata = {
  title: "The Iron Throne | The Iron Realms",
  description:
    "Discover the history, claimants, and deadly politics surrounding the Iron Throne inside King's Landing.",
};

const CLAIMANT_SLUGS = [
  "joffrey-baratheon",
  "cersei-lannister",
  "stannis-baratheon",
  "daenerys-targaryen",
  "jon-snow",
];

export default function IronThronePage() {
  const claimants = CHARACTERS.filter((c) => CLAIMANT_SLUGS.includes(c.slug));

  return (
    <div className="min-h-screen bg-[#090b0e] text-white">
      <section className="relative flex min-h-[70vh] items-center overflow-hidden border-b border-white/10 px-6 pt-28 pb-20 md:px-12">
        <Image
          src="/images/castle-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,11,14,0.55)_0%,rgba(9,11,14,0.94)_100%)]"
        />
        <RegionAtmosphere effect="autumn-gold" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="text-xs tracking-[0.4em] text-amber-400">
            THE SEAT OF THE SEVEN KINGDOMS
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-7xl">
            The Iron Throne
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200">
            Forged in dragonfire from a thousand surrendered swords inside the
            Red Keep, the Iron Throne is the ultimate prize of Westeros—and the
            spark behind every war, marriage pact, and betrayal in the realm.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/kingdoms/crownlands"
              className="border border-amber-500 bg-amber-500 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-black transition hover:bg-transparent hover:text-amber-400"
            >
              WALK THE CROWNLANDS
            </Link>
            <Link
              href="/characters"
              className="border border-white/20 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-white transition hover:border-amber-400 hover:text-amber-300"
            >
              ALL CHARACTERS
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.35em] text-amber-400">
            RULERS &amp; CHALLENGERS
          </p>
          <h2 className="mt-2 text-3xl font-semibold">
            Claimants &amp; Contenders
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {claimants.map((character) => (
              <Link
                key={character.slug}
                href={`/characters/${character.slug}`}
                className="group block border border-white/10 bg-[#101318] p-6 transition hover:border-amber-500/60"
              >
                <p className="text-xs tracking-[0.2em] text-amber-400">
                  {character.houseName.toUpperCase()}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white group-hover:text-amber-300">
                  {character.name}
                </h3>
                <p className="mt-1 text-xs text-gray-400">{character.title}</p>
                <p className="mt-4 text-sm leading-7 text-gray-300">
                  {character.whatTheyDo}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
