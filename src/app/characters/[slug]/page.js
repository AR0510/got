import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import HouseSigil from "../../../components/HouseSigil";
import {
  CHARACTERS,
  getCharacterBySlug,
  getKingdomBySlug,
} from "../../../data/gotData";

export function generateStaticParams() {
  return CHARACTERS.map((character) => ({ slug: character.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) {
    return { title: "Character Not Found | The Iron Realms" };
  }
  return {
    title: `${character.name} | The Iron Realms`,
    description: character.bio,
  };
}

export default async function CharacterDetailPage({ params }) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);

  if (!character) {
    notFound();
  }

  const kingdom = getKingdomBySlug(character.kingdomSlug);
  const housemates = CHARACTERS.filter(
    (other) =>
      other.houseId === character.houseId && other.slug !== character.slug
  );

  return (
    <div className="min-h-screen bg-[#090b0e] px-6 pt-28 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/characters"
          className="inline-block text-xs tracking-[0.25em] text-amber-400 hover:text-amber-300"
        >
          ← BACK TO ALL CHARACTERS
        </Link>

        {/* Header */}
        <header className="mt-8 grid gap-8 border border-white/10 bg-[#101318] p-6 md:grid-cols-[240px_1fr] md:p-8">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#090b0e]">
            <Image
              src={character.image}
              alt={`${character.name} portrait`}
              fill
              priority
              unoptimized={character.image.endsWith(".svg")}
              sizes="(max-width: 768px) 100vw, 240px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.3em] text-amber-400">
                    {character.houseName.toUpperCase()} · {character.role.toUpperCase()}
                  </p>
                  <h1 className="mt-2 text-4xl font-bold tracking-wide md:text-5xl">
                    {character.name}
                  </h1>
                  <p className="mt-2 text-sm text-gray-300">{character.title}</p>
                </div>
                <HouseSigil
                  houseId={character.houseId}
                  className="h-14 w-14 shrink-0"
                />
              </div>

              <blockquote className="mt-7 border-l-2 border-amber-500 pl-5 text-base italic text-amber-100/90">
                &ldquo;{character.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        </header>

        {/* Story & Role */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="border border-white/10 bg-[#101318] p-7">
            <h2 className="text-xs tracking-[0.3em] text-amber-400">
              BACKGROUND
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-300">
              {character.bio}
            </p>
          </section>

          <section className="border border-white/10 bg-[#101318] p-7">
            <h2 className="text-xs tracking-[0.3em] text-amber-400">
              WHAT THEY DO
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-300">
              {character.whatTheyDo}
            </p>
          </section>
        </div>

        {/* Conflicts */}
        <section className="mt-8 border border-white/10 bg-[#101318] p-7">
          <h2 className="text-xs tracking-[0.3em] text-amber-400">
            KEY CONFLICTS &amp; STRUGGLES
          </h2>
          <ul className="mt-4 space-y-3">
            {character.conflicts.map((conflict) => (
              <li
                key={conflict}
                className="border border-white/10 bg-[#090b0e] px-4 py-3 text-sm leading-7 text-gray-200"
              >
                {conflict}
              </li>
            ))}
          </ul>
        </section>

        {/* Allies, Rivals & Kingdom Link */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <section className="border border-white/10 bg-[#101318] p-6">
            <h2 className="text-xs tracking-[0.3em] text-amber-400">ALLIES</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              {character.allies.map((ally) => (
                <li key={ally}>{ally}</li>
              ))}
            </ul>
          </section>

          <section className="border border-white/10 bg-[#101318] p-6">
            <h2 className="text-xs tracking-[0.3em] text-amber-400">RIVALS</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              {character.rivals.map((rival) => (
                <li key={rival}>{rival}</li>
              ))}
            </ul>
          </section>

          {kingdom && (
            <section className="flex flex-col justify-between border border-amber-500/30 bg-[#101318] p-6">
              <div>
                <h2 className="text-xs tracking-[0.3em] text-amber-400">
                  PRIMARY REALM
                </h2>
                <p className="mt-2 text-lg font-semibold text-white">
                  {kingdom.name}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {kingdom.effectLabel} · {kingdom.seat}
                </p>
              </div>
              <Link
                href={`/kingdoms/${kingdom.slug}`}
                className="mt-5 inline-block text-xs font-semibold tracking-[0.2em] text-amber-400 hover:text-amber-300"
              >
                ENTER {kingdom.name.toUpperCase()} →
              </Link>
            </section>
          )}
        </div>

        {/* Housemates */}
        {housemates.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold">
              More from {character.houseName}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {housemates.map((other) => (
                <Link
                  key={other.slug}
                  href={`/characters/${other.slug}`}
                  className="border border-white/10 bg-[#101318] p-5 transition hover:border-amber-500/60"
                >
                  <p className="text-base font-semibold text-white">
                    {other.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">{other.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
