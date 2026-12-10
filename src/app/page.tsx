import Link from 'next/link'
import shopsData from '@/data/shops.json'
import layersData from '@/data/layers.json'

const shops = shopsData as any[]
const layers = layersData as any[]

const coreStops = shops
  .filter(s => s.passportType === 'core')
  .sort((a, b) => a.passportStop - b.passportStop)

// The hidden collection is flagged with `hygge: true` in shops.json (field name kept as-is).
const millFive = shops.filter(s => s.hygge === true)

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-[#1a1208]">

      {/* HEADER */}
      <div className="bg-navy px-6 py-10 text-center border-b-4 border-gold">
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2 font-mono">
          Cedarburg, WI
        </p>
        <h1 className="font-serif text-5xl font-black text-cream leading-none">
          Cedarburg
        </h1>
        <h2 className="font-serif text-4xl italic text-gold leading-none mt-1">
          Hopper
        </h2>
        <p className="text-cream text-sm italic mt-3 opacity-70">
          Wisconsin&rsquo;s most beautiful main street. Walk it.
        </p>
        <div className="flex items-center justify-center gap-3 mt-4 text-gold opacity-50 text-sm">
          <span>✦</span>
        </div>
      </div>

      {/* INTRO */}
      <div className="max-w-2xl mx-auto px-6 py-10">
        <p className="font-serif text-lg leading-relaxed text-[#1a1208]">
          Washington Avenue has carried people through Cedarburg since
          the 1840s. Today it holds ten stops that each feel like their
          own place. Start at the south end. Keep going. After the
          covered bridge it gets quieter. That&rsquo;s where the mill opens up.
        </p>

        {/* CTA */}
        <Link
          href="/map"
          className="block w-full mt-8 py-4 bg-navy-mid text-cream text-center
                     font-mono text-sm tracking-widest uppercase rounded-sm
                     shadow-[3px_3px_0_#0d1f3c] hover:translate-x-[-1px]
                     hover:translate-y-[-1px] hover:shadow-[4px_4px_0_#0d1f3c]
                     transition-all"
        >
          Explore the Map
        </Link>

        <Link
          href="/passport"
          className="block w-full mt-3 py-4 border border-navy-mid text-navy-mid
                     text-center font-mono text-sm tracking-widest uppercase rounded-sm
                     hover:bg-navy-mid hover:text-cream transition-all"
        >
          Start Your Passport
        </Link>
      </div>

      {/* THE ROUTE */}
      <div className="max-w-2xl mx-auto px-6 pb-6">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="font-serif text-2xl font-bold text-navy">The Route</h3>
          <div className="flex-1 border-t border-dashed border-navy-mid opacity-30" />
        </div>

        {/* Zone 1: stops 1–5, south of the covered bridge */}
        <p className="font-mono text-[11px] tracking-widest text-navy-mid opacity-80 uppercase mb-4 border-l-2 border-gold/40 pl-3">
          South of the Bridge
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {coreStops.filter(s => s.zone === 'south').map(shop => (
            <Link
              key={shop.id}
              href={`/stop/${shop.id}`}
              className="flex items-center gap-3 p-4 bg-white/70 border border-navy-mid/20
                         rounded-sm hover:bg-white/80 hover:-translate-y-0.5
                         shadow-[0_2px_8px_rgba(13,31,60,0.08)]
                         hover:shadow-[0_4px_16px_rgba(13,31,60,0.14)]
                         transition-all duration-200 group"
            >
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center
                           text-white text-xs font-mono font-bold flex-shrink-0"
                style={{ backgroundColor: shop.selloColor }}
              >
                {shop.passportStop}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-serif font-bold text-navy text-base truncate">
                  {shop.name}
                </p>
                <p className="font-mono text-[11px] text-navy-mid opacity-80">
                  {shop.address}
                </p>
              </div>
              <span className="text-navy-mid text-lg opacity-40 group-hover:opacity-70 transition-all">
                ›
              </span>
            </Link>
          ))}
        </div>

        {/* Zone 2: stops 6–10, the mill end */}
        <p className="font-mono text-[11px] tracking-widest text-navy-mid opacity-80 uppercase mb-4 border-l-2 border-gold/40 pl-3">
          The Mill End
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {coreStops.filter(s => s.zone === 'north').map(shop => (
            <Link
              key={shop.id}
              href={`/stop/${shop.id}`}
              className="flex items-center gap-3 p-4 bg-white/70 border border-navy-mid/20
                         rounded-sm hover:bg-white/80 hover:-translate-y-0.5
                         shadow-[0_2px_8px_rgba(13,31,60,0.08)]
                         hover:shadow-[0_4px_16px_rgba(13,31,60,0.14)]
                         transition-all duration-200 group"
            >
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center
                           text-white text-xs font-mono font-bold flex-shrink-0"
                style={{ backgroundColor: shop.selloColor }}
              >
                {shop.passportStop}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-serif font-bold text-navy text-base truncate">
                  {shop.name}
                </p>
                <p className="font-mono text-[11px] text-navy-mid opacity-80">
                  {shop.address}
                </p>
              </div>
              <span className="text-navy-mid text-lg opacity-40 group-hover:opacity-70 transition-all">
                ›
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* THE MILL FIVE (hidden collection) */}
      <div className="max-w-2xl mx-auto px-6 pb-10">
        <div className="mt-6 p-6 bg-white/60 backdrop-blur-sm border border-navy-mid/30 rounded-sm
                        shadow-[0_2px_12px_rgba(13,31,60,0.10)]">
          <p className="font-mono text-[10px] tracking-widest text-[#5a7a4a] uppercase mb-1">
            🕯 Hidden Collection
          </p>
          <p className="font-serif text-lg font-bold text-navy">
            The Mill Five
          </p>
          <p className="font-serif italic text-sm text-navy-mid mt-1 leading-relaxed">
            Five stops that carry the mill-town story.
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {millFive.map(shop => (
              <span
                key={shop.id}
                className="text-xs font-mono px-2 py-1 rounded-sm text-white opacity-80"
                style={{ backgroundColor: shop.selloColor }}
              >
                {shop.name.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-navy px-6 py-8 text-center border-t-2 border-gold">
        <p className="font-serif italic text-cream text-sm opacity-70 leading-relaxed">
          Made with love by locals who know the town.
          <br />
          These aren't just coffee shops — they're the living room of the neighborhood.
        </p>
        <p className="font-mono text-[10px] text-gold opacity-50 tracking-widest mt-4">
          #CedarburgHopper · #CedarburgWI · #WisconsinLocal
        </p>
      </div>

    </main>
  )
}
