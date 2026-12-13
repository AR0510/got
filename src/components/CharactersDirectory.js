"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import HouseSigil from "./HouseSigil";

export default function CharactersDirectory({
  characters,
  houses,
  kingdoms,
  initialHouse = "all",
  initialKingdom = "all",
}) {
  const [query, setQuery] = useState("");
  const [selectedHouse, setSelectedHouse] = useState(initialHouse);
  const [selectedKingdom, setSelectedKingdom] = useState(initialKingdom);

  const kingdomNameMap = useMemo(() => {
    const map = {};
    for (const k of kingdoms) {
      map[k.slug] = k.name;
    }
    return map;
  }, [kingdoms]);

  const filteredCharacters = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return characters.filter((character) => {
      if (selectedHouse !== "all" && character.houseId !== selectedHouse) {
        return false;
      }
      if (
        selectedKingdom !== "all" &&
        character.kingdomSlug !== selectedKingdom
      ) {
        return false;
      }
      if (!normalized) {
        return true;
      }

      const haystack = [
        character.name,
        character.title,
        character.houseName,
        character.role,
        character.whatTheyDo,
        character.bio,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [characters, query, selectedHouse, selectedKingdom]);

  return (
    <div>
      <search className="border border-white/10 bg-[#101318] p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label
              htmlFor="character-search"
              className="block text-xs tracking-[0.2em] text-amber-400"
            >
              SEARCH CHARACTERS, TITLES OR CONFLICTS
            </label>
            <input
              id="character-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. Jon Snow, Daenerys, Red Keep, dragons..."
              className="mt-2 w-full border border-white/15 bg-[#090b0e] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="kingdom-filter"
              className="block text-xs tracking-[0.2em] text-amber-400"
            >
              FILTER BY KINGDOM
            </label>
            <select
              id="kingdom-filter"
              value={selectedKingdom}
              onChange={(event) => setSelectedKingdom(event.target.value)}
              className="mt-2 w-full border border-white/15 bg-[#090b0e] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              <option value="all">All Kingdoms</option>
              {kingdoms.map((kingdom) => (
                <option key={kingdom.slug} value={kingdom.slug}>
                  {kingdom.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedHouse("all")}
            aria-pressed={selectedHouse === "all"}
            className={`border px-3.5 py-1.5 text-xs tracking-wider transition ${
              selectedHouse === "all"
                ? "border-amber-400 bg-amber-500 font-semibold text-black"
                : "border-white/15 bg-[#090b0e] text-gray-300 hover:border-amber-400/60"
            }`}
          >
            All Houses
          </button>
          {houses.map((house) => {
            const active = selectedHouse === house.id;
            return (
              <button
                key={house.id}
                type="button"
                onClick={() => setSelectedHouse(house.id)}
                aria-pressed={active}
                className={`border px-3.5 py-1.5 text-xs tracking-wider transition ${
                  active
                    ? "border-amber-400 bg-amber-500 font-semibold text-black"
                    : "border-white/15 bg-[#090b0e] text-gray-300 hover:border-amber-400/60"
                }`}
              >
                {house.name}
              </button>
            );
          })}
        </div>
      </search>

      <div className="mt-8 flex items-center justify-between text-xs tracking-wider text-gray-400">
        <p>
          Showing {filteredCharacters.length} of {characters.length} characters
        </p>
        {(query || selectedHouse !== "all" || selectedKingdom !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedHouse("all");
              setSelectedKingdom("all");
            }}
            className="text-amber-400 hover:text-amber-300"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredCharacters.length === 0 ? (
        <div className="mt-8 border border-white/10 bg-[#101318] p-10 text-center">
          <p className="text-base text-gray-300">
            No characters matched those filters.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCharacters.map((character) => (
            <Link
              key={character.slug}
              href={`/characters/${character.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              <article className="flex h-full flex-col justify-between border border-white/10 bg-[#101318] p-6 transition duration-200 group-hover:border-amber-500/60">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.2em] text-amber-400">
                        {character.houseName.toUpperCase()}
                      </p>
                      <h2 className="mt-1.5 text-xl font-semibold text-white group-hover:text-amber-300">
                        {character.name}
                      </h2>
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

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-gray-400">
                  <span>{kingdomNameMap[character.kingdomSlug] || "Westeros"}</span>
                  <span className="font-semibold tracking-[0.15em] text-amber-400">
                    PROFILE →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
