import Link from "next/link";
import HouseSigil from "../../components/HouseSigil";
import { HOUSES, KINGDOMS } from "../../data/gotData";

export const metadata = {
  title: "The World | The Iron Realms",
  description:
    "Discover the continents of Westeros and Essos, the Great Houses, and the forces shaping the Iron Realms.",
};

export default function WorldPage() {
  return (
    <div className="min-h-screen bg-[#090b0e] px-6 pt-28 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.4em] text-amber-400">
            WESTEROS & ESSOS
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-wide md:text-6xl">
            The Known World
          </h1>
          <p className="mt-5 text-base leading-8 text-gray-300">
            Split by the Narrow Sea, the world of Game of Thrones spans the
            ancient kingdoms of Westeros—bound by oaths, crowns, and the icy
            Wall—and the older, stranger free cities and deserts of Essos.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <section className="border border-white/10 bg-[#101318] p-8">
            <p className="text-xs tracking-[0.3em] text-amber-400">WEST</p>
            <h2 className="mt-2 text-2xl font-semibold">
              Westeros &amp; The Seven Kingdoms
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              From the snow-bound forests of the North to the gilded halls of
              King&apos;s Landing and the storm-lashed shores of Pyke and
              Storm&apos;s End, great noble Houses vie for survival and power
              while an ancient winter gathers beyond the Wall.
            </p>
            <Link
              href="/kingdoms"
              className="mt-6 inline-block text-xs font-semibold tracking-[0.2em] text-amber-400 hover:text-amber-300"
            >
              EXPLORE THE KINGDOMS →
            </Link>
          </section>

          <section className="border border-white/10 bg-[#101318] p-8">
            <p className="text-xs tracking-[0.3em] text-amber-400">EAST</p>
            <h2 className="mt-2 text-2xl font-semibold">
              Essos &amp; The Narrow Sea
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              Across the sea lie Braavos&apos;s secretive Faceless Men, the
              mercenary companies of the Free Cities, and Slaver&apos;s Bay—where
              Daenerys Targaryen awakens dragons and reshapes empires before
              turning west.
            </p>
            <Link
              href="/kingdoms/essos-and-dorne"
              className="mt-6 inline-block text-xs font-semibold tracking-[0.2em] text-amber-400 hover:text-amber-300"
            >
              VISIT ESSOS &amp; DORNE →
            </Link>
          </section>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Regions at a Glance</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KINGDOMS.map((kingdom) => (
              <Link
                key={kingdom.slug}
                href={`/kingdoms/${kingdom.slug}`}
                className="border border-white/10 bg-[#101318] p-5 transition hover:border-amber-500/60"
              >
                <p className="text-xs tracking-[0.2em] text-amber-400">
                  {kingdom.effectLabel.toUpperCase()}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {kingdom.name}
                </h3>
                <p className="mt-1 text-xs text-gray-400">{kingdom.seat}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Major Houses &amp; Factions</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOUSES.map((house) => (
              <Link
                key={house.id}
                href={`/characters?house=${house.id}`}
                className="flex items-center gap-4 border border-white/10 bg-[#101318] p-4 transition hover:border-amber-500/60"
              >
                <HouseSigil houseId={house.id} className="h-10 w-10 shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {house.name}
                  </h3>
                  <p className="text-xs text-amber-400/90">{house.words}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
