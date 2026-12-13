import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import HouseSigil from "../../../components/HouseSigil";
import RegionAtmosphere from "../../../components/RegionAtmosphere";
import {
  KINGDOMS,
  getCharactersByKingdom,
  getKingdomBySlug,
} from "../../../data/gotData";

export function generateStaticParams() {
  return KINGDOMS.map((kingdom) => ({ slug: kingdom.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const kingdom = getKingdomBySlug(slug);
  if (!kingdom) {
    return { title: "Kingdom Not Found | The Iron Realms" };
  }
  return {
    title: `${kingdom.name} (${kingdom.seat}) | The Iron Realms`,
    description: kingdom.summary,
  };
}

export default async function KingdomDetailPage({ params }) {
  const { slug } = await params;
  const kingdom = getKingdomBySlug(slug);

  if (!kingdom) {
    notFound();
  }

  const characters = getCharactersByKingdom(kingdom.slug);
  const otherKingdoms = KINGDOMS.filter((item) => item.slug !== kingdom.slug);

  return (
    <div className="min-h-screen bg-[#090b0e] text-white">
      {/* Immersive Animated Header */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden border-b border-white/10 px-6 pt-28 pb-20 md:px-12">
        <Image
          src={kingdom.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,11,14,0.55)_0%,rgba(9,11,14,0.92)_100%)]"
        />

        <RegionAtmosphere effect={kingdom.effect} />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <Link
            href="/kingdoms"
            className="inline-block text-xs tracking-[0.25em] text-amber-400 hover:text-amber-300"
          >
            ← ALL KINGDOMS
          </Link>

          <p className="mt-6 text-xs tracking-[0.35em] text-amber-400">
            {kingdom.effectLabel.toUpperCase()} · {kingdom.seat.toUpperCase()}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-7xl">
            {kingdom.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-amber-100/90 md:text-xl">
            {kingdom.subtitle}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200">
            {kingdom.summary}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300">
            {kingdom.atmosphereDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {kingdom.rulingHouses.map((house) => (
              <span
                key={house}
                className="border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs tracking-wider text-gray-200 backdrop-blur-sm"
              >
                {house}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Conflicts & Landmarks */}
      <section className="border-b border-white/10 px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-xs tracking-[0.35em] text-amber-400">
              STORY & POWER STRUGGLES
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              Active Conflicts in {kingdom.name}
            </h2>

            <div className="mt-8 space-y-5">
              {kingdom.conflicts.map((conflict) => (
                <article
                  key={conflict.title}
                  className="border border-white/10 bg-[#101318] p-6"
                >
                  <h3 className="text-lg font-semibold text-amber-200">
                    {conflict.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-300">
                    {conflict.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside>
            <p className="text-xs tracking-[0.35em] text-amber-400">
              KEY LOCATIONS
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Notable Landmarks</h2>
            <ul className="mt-6 space-y-3">
              {kingdom.landmarks.map((place) => (
                <li
                  key={place}
                  className="border border-white/10 bg-[#101318] px-4 py-3 text-sm text-gray-200"
                >
                  {place}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Characters in this Kingdom */}
      <section className="border-b border-white/10 bg-[#101216] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.35em] text-amber-400">
                INHABITANTS & PLAYERS
              </p>
              <h2 className="mt-2 text-3xl font-semibold">
                Characters of {kingdom.name}
              </h2>
            </div>
            <Link
              href={`/characters?kingdom=${kingdom.slug}`}
              className="text-xs font-semibold tracking-[0.2em] text-amber-400 hover:text-amber-300"
            >
              FILTER IN DIRECTORY →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {characters.map((character) => (
              <Link
                key={character.slug}
                href={`/characters/${character.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <article className="flex h-full flex-col justify-between border border-white/10 bg-[#0b0d11] p-6 transition group-hover:border-amber-500/60">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs tracking-[0.2em] text-amber-400">
                          {character.houseName.toUpperCase()}
                        </p>
                        <h3 className="mt-1 text-xl font-semibold text-white group-hover:text-amber-300">
                          {character.name}
                        </h3>
                      </div>
                      <HouseSigil
                        houseId={character.houseId}
                        className="h-10 w-10 shrink-0"
                      />
                    </div>
                    <p className="mt-2 text-xs text-gray-400">
                      {character.title}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-gray-300">
                      {character.whatTheyDo}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-amber-400">
                    VIEW CHARACTER →
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Journey to Another Kingdom */}
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold">Travel to Another Realm</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {otherKingdoms.map((other) => (
              <Link
                key={other.slug}
                href={`/kingdoms/${other.slug}`}
                className="group block border border-white/10 bg-[#101318] p-5 transition hover:border-amber-500/60"
              >
                <p className="text-xs tracking-[0.2em] text-amber-400">
                  {other.effectLabel.toUpperCase()}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-white group-hover:text-amber-300">
                  {other.name}
                </h3>
                <p className="mt-1 text-xs text-gray-400">{other.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
