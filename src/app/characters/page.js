import CharactersDirectory from "../../components/CharactersDirectory";
import { CHARACTERS, HOUSES, KINGDOMS } from "../../data/gotData";

export const metadata = {
  title: "Characters | The Iron Realms",
  description:
    "Browse and filter Game of Thrones characters by Great House, Kingdom, role, and key conflicts.",
};

export default async function CharactersPage({ searchParams }) {
  const params = await searchParams;
  const houseParam = typeof params?.house === "string" ? params.house : "all";
  const kingdomParam =
    typeof params?.kingdom === "string" ? params.kingdom : "all";

  const initialHouse = HOUSES.some((h) => h.id === houseParam)
    ? houseParam
    : "all";
  const initialKingdom = KINGDOMS.some((k) => k.slug === kingdomParam)
    ? kingdomParam
    : "all";

  return (
    <div className="min-h-screen bg-[#090b0e] px-6 pt-28 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.4em] text-amber-400">
            ROSTER OF THE SEVEN KINGDOMS
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-6xl">
            Characters &amp; Allegiances
          </h1>
          <p className="mt-5 text-base leading-8 text-gray-300">
            Search the key figures of Game of Thrones, filter by Great House or
            Kingdom, and inspect what each character does and the conflicts that
            define their path.
          </p>
        </div>

        <div className="mt-12">
          <CharactersDirectory
            characters={CHARACTERS}
            houses={HOUSES}
            kingdoms={KINGDOMS}
            initialHouse={initialHouse}
            initialKingdom={initialKingdom}
          />
        </div>
      </div>
    </div>
  );
}
