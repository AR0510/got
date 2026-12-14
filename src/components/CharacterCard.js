import Image from "next/image";
import Link from "next/link";
import HouseSigil from "./HouseSigil";

export default function CharacterCard({
  character,
  footerLeft,
  footerRight = "PROFILE →",
}) {
  const isSvg = character.image.endsWith(".svg");

  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
    >
      <article className="flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-[#0b0d11] transition duration-200 group-hover:border-amber-500/60">
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#141820]">
            <Image
              src={character.image}
              alt={`${character.name} portrait`}
              fill
              unoptimized={isSvg}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,13,17,0.92)_100%)]"
            />
            <div className="absolute right-3 bottom-3">
              <HouseSigil
                houseId={character.houseId}
                className="h-9 w-9 drop-shadow"
              />
            </div>
            <p className="absolute bottom-3 left-4 text-[11px] font-medium tracking-[0.22em] text-amber-300">
              {character.houseName.toUpperCase()}
            </p>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold text-white group-hover:text-amber-300">
              {character.name}
            </h3>
            <p className="mt-1 text-xs text-gray-400">{character.title}</p>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              {character.whatTheyDo}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5 text-xs text-gray-400">
          <span className="truncate pr-3">
            {footerLeft || character.role}
          </span>
          <span className="shrink-0 font-semibold tracking-[0.15em] text-amber-400">
            {footerRight}
          </span>
        </div>
      </article>
    </Link>
  );
}
