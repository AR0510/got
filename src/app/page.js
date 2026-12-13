import Image from "next/image";
import Link from "next/link";
import HouseSigil from "../components/HouseSigil";
import RegionAtmosphere from "../components/RegionAtmosphere";
import { CHARACTERS, HOUSES, KINGDOMS } from "../data/gotData";

const FEATURED_SLUGS = [
  "jon-snow",
  "daenerys-targaryen",
  "tyrion-lannister",
  "arya-stark",
  "cersei-lannister",
  "oberyn-martell",
];

export default function Home() {
  const featuredCharacters = CHARACTERS.filter((character) =>
    FEATURED_SLUGS.includes(character.slug)
  );

  return (
    <div className="min-h-screen bg-[#090b0e] text-white">
      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20 text-center"
      >
        <Image
          src="/images/castle-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(5,7,10,0.45),rgba(9,11,14,0.88))]"
        />
        <RegionAtmosphere effect="autumn-gold" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-6 text-xs tracking-[0.45em] text-amber-400 md:text-sm">
            UNOFFICIAL GAME OF THRONES COMPANION
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-[0.12em] md:text-8xl">
            THE IRON
            <span className="mt-2 block text-amber-400">REALMS</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-32 bg-amber-500/70" />

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
            Walk through the frozen North, the gilded Crownlands, the storm-swept
            seas, and the secret cities of Essos—and explore the characters,
            Great Houses, and conflicts that shaped the fight for the Iron Throne.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/characters"
              className="border border-amber-500 bg-amber-500 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-black transition duration-200 hover:bg-transparent hover:text-amber-400"
            >
              EXPLORE CHARACTERS
            </Link>
            <Link
              href="/kingdoms"
              className="border border-white/25 bg-black/40 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-white backdrop-blur-sm transition duration-200 hover:border-amber-400 hover:text-amber-300"
            >
              WALK THE KINGDOMS
            </Link>
          </div>
        </div>
      </section>

      {/* Four Kingdoms Walkthrough */}
      <section
        id="kingdoms"
        className="border-t border-white/10 px-6 py-24 md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="mb-4 text-xs tracking-[0.4em] text-amber-400">
              INTERACTIVE REALMS
            </p>
            <h2 className="text-3xl font-semibold md:text-5xl">
              Step Inside Each Kingdom
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
              Every region has its own living atmosphere—falling snow in Winterfell,
              golden autumn light in King&apos;s Landing, moving ocean waves along
              the coasts, and drifting leaves across ancient eastern secrets.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {KINGDOMS.map((kingdom) => (
              <Link
                key={kingdom.slug}
                href={`/kingdoms/${kingdom.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <article className="relative overflow-hidden border border-white/10 bg-[#101318] transition duration-300 group-hover:border-amber-500/60">
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={kingdom.image}
                      alt={`${kingdom.name} landscape`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs tracking-[0.25em] text-amber-400">
                      {kingdom.effectLabel.toUpperCase()} · {kingdom.seat.toUpperCase()}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white group-hover:text-amber-300">
                      {kingdom.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-gray-300">
                      {kingdom.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {kingdom.summary}
                    </p>
                    <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-amber-400">
                      ENTER {kingdom.name.toUpperCase()} →
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Characters */}
      <section
        id="characters"
        className="border-t border-white/10 bg-[#101216] px-6 py-24 md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs tracking-[0.4em] text-amber-400">
                CHARACTERS & CONFLICTS
              </p>
              <h2 className="text-3xl font-semibold md:text-5xl">
                Key Players of the Realm
              </h2>
            </div>
            <Link
              href="/characters"
              className="border border-amber-500/70 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-amber-400 transition hover:bg-amber-500 hover:text-black"
            >
              VIEW ALL {CHARACTERS.length} CHARACTERS
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCharacters.map((character) => (
              <Link
                key={character.slug}
                href={`/characters/${character.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <article className="flex h-full flex-col justify-between border border-white/10 bg-[#0b0d11] p-6 transition duration-200 group-hover:border-amber-500/60">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs tracking-[0.2em] text-amber-400">
                          {character.houseName.toUpperCase()}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold text-white group-hover:text-amber-300">
                          {character.name}
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                          {character.title}
                        </p>
                      </div>
                      <HouseSigil
                        houseId={character.houseId}
                        className="h-11 w-11 shrink-0"
                      />
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-300">
                      {character.whatTheyDo}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs italic text-gray-400">
                    &ldquo;{character.quote}&rdquo;
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Great Houses */}
      <section className="border-t border-white/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-xs tracking-[0.4em] text-amber-400">
            GREAT HOUSES & FACTIONS
          </p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            Browse by House Allegiance
          </h2>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOUSES.map((house) => (
              <Link
                key={house.id}
                href={`/characters?house=${house.id}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <article className="flex h-full flex-col items-center border border-white/10 bg-[#101318] p-6 text-center transition duration-200 group-hover:border-amber-500/60">
                  <HouseSigil houseId={house.id} className="h-12 w-12" />
                  <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-amber-300">
                    {house.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{house.seat}</p>
                  <p className="mt-3 text-xs tracking-wider text-amber-400/90">
                    &ldquo;{house.words}&rdquo;
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
