// /src/app/passport/page.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import shopsData from '@/data/shops.json'
import badgesData from '@/data/badges.json'
import { getStamps, type StampRecord } from '@/lib/stamps'

const shops = shopsData as any[]
const badges = badgesData as any[]

const coreStops = shops
  .filter(s => s.passportType === 'core')
  .sort((a, b) => a.passportStop - b.passportStop)

const northStops = coreStops.filter(s => s.zone === 'north')
const southStops = coreStops.filter(s => s.zone === 'south')

export default function PassportPage() {
  const [stamps, setStamps] = useState<StampRecord>({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setStamps(getStamps())
    setMounted(true)
  }, [])

  // Re-sync when tab regains focus (user may have stamped on another tab)
  useEffect(() => {
    const sync = () => setStamps(getStamps())
    window.addEventListener('focus', sync)
    return () => window.removeEventListener('focus', sync)
  }, [])

  const coreStamped = coreStops.filter(s => stamps[s.id]).length
  const progress = Math.round((coreStamped / 10) * 100)

  // Earned badges (core type only on this page)
  const earnedBadges = badges.filter(
    b => b.type === 'core' && coreStamped >= b.threshold
  )

  // Next badge
  const nextBadge = badges
    .filter(b => b.type === 'core' && coreStamped < b.threshold)
    .sort((a, b) => a.threshold - b.threshold)[0]

  return (
    <main className="min-h-screen bg-cream text-[#1a1208]">

      {/* HEADER */}
      <div className="bg-navy px-6 py-8 text-center border-b-4 border-gold">
        <Link
          href="/"
          className="font-mono text-[10px] tracking-widest text-gold opacity-60
                     hover:opacity-100 transition-opacity uppercase"
        >
          ← Cedarburg Hopper
        </Link>
        <h1 className="font-serif text-3xl font-black text-cream mt-3">
          Your Passport
        </h1>
        <p className="text-cream text-sm italic mt-1 opacity-70">
          {coreStamped === 0 && 'No stamps yet. Time to walk.'}
          {coreStamped > 0 && coreStamped < 10 &&
            `${coreStamped} of 10 stamps collected`}
          {coreStamped === 10 && 'All stamps collected. True Local.'}
        </p>
      </div>

      {/* PROGRESS BAR */}
      <div className="max-w-lg mx-auto px-6 pt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] tracking-widest text-navy-mid uppercase">
            Progress
          </span>
          <span className="font-mono text-xs text-navy-mid font-bold">
            {coreStamped}/10
          </span>
        </div>
        <div className="w-full h-3 bg-gold-light/40 rounded-full overflow-hidden border border-navy-mid/20">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: mounted ? `${progress}%` : '0%',
              backgroundColor: coreStamped === 10 ? '#c9a060' : '#1a3560',
            }}
          />
        </div>
      </div>

      {/* EARNED BADGES */}
      {earnedBadges.length > 0 && (
        <div className="max-w-lg mx-auto px-6 pt-5">
          <div className="flex flex-wrap gap-2">
            {earnedBadges.map(b => (
              <div
                key={b.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-white text-xs font-mono"
                style={{ backgroundColor: b.color }}
              >
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEXT BADGE HINT */}
      {nextBadge && (
        <div className="max-w-lg mx-auto px-6 pt-3">
          <p className="font-serif text-sm italic text-navy-mid opacity-70">
            {nextBadge.threshold - coreStamped} more stamp{nextBadge.threshold - coreStamped !== 1 ? 's' : ''} to earn "{nextBadge.label}"
          </p>
        </div>
      )}

      {/* STAMP GRID */}
      <div className="max-w-lg mx-auto px-6 py-6">

        {/* Zone 1: South of the Bridge (stops 1–5) */}
        <div className="flex items-center gap-3 mb-4">
          <p className="font-mono text-[10px] tracking-widest text-navy-mid opacity-60 uppercase whitespace-nowrap">
            South of the Bridge
          </p>
          <div className="flex-1 border-t border-dashed border-navy-mid opacity-30" />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {southStops.map(shop => (
            <StampCard
              key={shop.id}
              shop={shop}
              stamped={!!stamps[shop.id]}
              stampDate={stamps[shop.id]}
              mounted={mounted}
            />
          ))}
        </div>

        {/* Covered Bridge divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-navy opacity-40" />
          <span className="font-mono text-[10px] text-navy tracking-widest px-2">
            Covered Bridge
          </span>
          <div className="flex-1 h-px bg-navy opacity-40" />
        </div>

        {/* Zone 2: The Mill End (stops 6–10) */}
        <div className="flex items-center gap-3 mb-4">
          <p className="font-mono text-[10px] tracking-widest text-navy-mid opacity-60 uppercase whitespace-nowrap">
            The Mill End
          </p>
          <div className="flex-1 border-t border-dashed border-navy-mid opacity-30" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {northStops.map(shop => (
            <StampCard
              key={shop.id}
              shop={shop}
              stamped={!!stamps[shop.id]}
              stampDate={stamps[shop.id]}
              mounted={mounted}
            />
          ))}
        </div>
      </div>

      {/* COMPOSTELA — 10/10 completion message */}
      {coreStamped === 10 && (
        <div className="max-w-lg mx-auto px-6 pb-8">
          <div className="p-6 bg-navy border-2 border-gold rounded-sm text-center">
            <p className="text-3xl mb-2">⭐</p>
            <p className="font-serif text-xl font-bold text-gold">
              True Local
            </p>
            <p className="font-serif italic text-sm text-cream mt-2 leading-relaxed">
              You walked all of Washington Avenue. South to north.
              Past the tavern and the theatre, over the covered bridge,
              up to the mill and the winery.
              This street is yours now.
            </p>
            <p className="font-mono text-[10px] text-gold opacity-50 mt-4 tracking-widest">
              #CedarburgHopper · #TrueLocal
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div className="bg-navy px-6 py-8 text-center border-t-2 border-gold">
        <Link
          href="/"
          className="font-mono text-xs text-gold opacity-60
                     hover:opacity-100 transition-opacity tracking-widest uppercase"
        >
          ← Back Home
        </Link>
        <p className="font-serif italic text-cream text-sm opacity-50 mt-4 leading-relaxed">
          Stamps are saved on this device.
          <br />
          No account needed. No data leaves your phone.
        </p>
      </div>

    </main>
  )
}


/* ─── Stamp Card Component ─── */

function StampCard({
  shop,
  stamped,
  stampDate,
  mounted,
}: {
  shop: any
  stamped: boolean
  stampDate?: string
  mounted: boolean
}) {
  const formattedDate = stampDate
    ? new Date(stampDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
    : null

  return (
    <Link
      href={`/stop/${shop.id}`}
      className={`
        relative flex flex-col items-center justify-center p-4 rounded-sm
        border text-center transition-all min-h-[140px] group
        ${stamped
          ? 'bg-white/80 border-navy-mid/30 shadow-sm'
          : 'bg-white/30 border-dashed border-navy-mid/20 hover:bg-white/50'
        }
      `}
    >
      {/* Stop number */}
      <span className="absolute top-2 left-2 font-mono text-[10px] text-navy-mid opacity-40">
        #{shop.passportStop}
      </span>

      {/* Sello / stamp circle */}
      <div
        className={`
          w-14 h-14 rounded-full flex items-center justify-center
          transition-all duration-500 mb-2
          ${stamped
            ? 'scale-100 opacity-100'
            : 'scale-75 opacity-20'
          }
        `}
        style={{
          backgroundColor: stamped ? shop.selloColor : '#d4c5a9',
          border: stamped ? `2px solid ${shop.selloColor}` : '2px dashed #1a356040',
        }}
      >
        {stamped ? (
          <span className="text-white text-lg">✓</span>
        ) : (
          <span className="text-navy-mid opacity-30 text-lg">?</span>
        )}
      </div>

      {/* Shop name */}
      <p className={`
        font-serif text-xs font-bold leading-tight
        ${stamped ? 'text-navy' : 'text-navy-mid opacity-50'}
      `}>
        {shop.name}
      </p>

      {/* Date or prompt */}
      <p className="font-mono text-[9px] mt-1 text-navy-mid opacity-50">
        {stamped ? formattedDate : 'Tap to visit →'}
      </p>
    </Link>
  )
}
