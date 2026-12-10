# Cedarburg Hopper — Claude Code Project Brief
> John Kean · Peachy Kean DevOps LLC · Asheville, NC
> Last updated: December 10, 2026

## What This Is
Cedarburg Hopper is a mobile-first digital walking passport
for Washington Avenue, Cedarburg, Wisconsin. 10 stops,
south to north. Users walk the avenue, stamp each stop,
discover a hidden collection. No auth, no login,
localStorage only.

## Live URLs
- Production: cedarburg-hopper.vercel.app
- Repo: github.com/juanitok94/cedarburg-hopper
- Local: localhost:3000 (npm run dev in C:\cedarburg-hopper)

## Tech Stack
- Next.js App Router
- TypeScript (strict)
- Tailwind CSS 4
- localStorage for all user state
- Static JSON data files (no database)
- Vercel for deployment (auto-deploy on git push)

## Design Principles — Non-Negotiable
1. Warmth — slowness, belonging, a seat at the table
2. Camino — journey, earned progress, south to north
3. Krug — don't make me think, clarity first
4. Mobile-first — primary user is holding a phone
   on Washington Avenue. Desktop is graceful enhancement only.
5. Human first — if it feels like a generic app,
   it's wrong. It should feel like Cedarburg.

## Color System — Naples Palette (Do Not Change)
Tokens live in src/app/globals.css (`@theme`), so Tailwind
classes like `bg-navy`, `text-navy-mid`, `border-gold` work.
- Cream background: #f5f0e8  (--color-cream)
- Navy dark:        #0d1f3c  (--color-navy)
- Navy mid:         #1a3560  (--color-navy-mid)
- Gold accent:      #c9a060  (--color-gold)
- Gold light:       #e8c98a  (--color-gold-light)
- Ink body text:    #1F1A14  (--color-ink)
- Sage secondary:   #7A8B6E  (--color-sage)

Contrast rule: gold is for fills, rules and large accents
only. Small text is navy or navy-mid. Never gold text on cream.

## Typography — Do Not Change
- Playfair Display — headings (font-serif)
- Crimson Pro — body text (font-serif)
- IBM Plex Mono — labels, UI elements (font-mono)

## Two ICPs
1. TOURISTS — visiting Cedarburg, want authentic small-town
   Wisconsin character, not chains, not tourist traps.
   Respond to discovery, walking, feeling like an insider.
2. BUSINESS OWNERS — independent shop owners on Washington Ave
   who want foot traffic and to feel proud of being
   featured, not marketed at.

## The Route
Washington Avenue runs south to north through historic
downtown Cedarburg. The Covered Bridge divides the route
into two zones.

### Zone 1 — South of the Bridge (stops 1–5)
| # | Stop |
|---|------|
| 1 | C. Wiesler's Tavern |
| 2 | Cedarburg Cultural Center |
| 3 | Union House |
| 4 | Rivoli Theatre |
| 5 | Handen Distillery |

### Zone 2 — The Mill End (stops 6–10)
| # | Stop |
|---|------|
| 6 | Cedarburg Coffee Roastery |
| 7 | Fiddleheads Coffee |
| 8 | The Stilt House |
| 9 | Cedarburg Art Museum |
| 10 | Cedar Creek Winery |

## The Mill Five
A hidden collection, shown on the homepage as "The Mill Five".
Flagged in shops.json with the inherited field name
`"hygge": true` (field name kept on purpose, no schema change).
Do not modify these flags without confirming with John first.
Note: only 4 stops are currently flagged (Wiesler's, Rivoli,
Cedarburg Coffee Roastery, Fiddleheads). The fifth is John's call.

## File Structure
src/
  app/
    page.tsx          — homepage
    map/page.tsx      — interactive map
    passport/page.tsx — stamp collection
    stop/[slug]/      — individual stop pages
    globals.css       — design tokens and base styles
    layout.tsx        — root layout, metadata, fonts
  data/
    shops.json        — canonical data, source of truth
    layers.json       — map filter layers
    badges.json       — achievement badges
    trivia.json       — trivia questions per stop
  lib/
    stamps.ts         — localStorage stamp logic

## Standing Rules for Claude Code
1. Always check TypeScript compiles before finishing
   (npx tsc --noEmit)
2. Never modify shops.json stop numbers or core/bonus
   status without explicit confirmation from John
3. Never change colors, fonts, or design tokens
4. Mobile-first — test layout at 390px width thinking
5. Always localhost review before git push
6. Commit message format:
   feat: for new features
   fix: for corrections
   refactor: for restructuring

## Current Build Status (December 10, 2026)
- ✅ Homepage with zone labels and hero copy
- ✅ Passport page
- ✅ Stop pages (individual)
- ✅ Map page
- ✅ Color tokens in globals.css
- ✅ Metadata: title and description
- ✅ stamp.welcomeLine and stamp.subLine for anchor stops
   (Wiesler's, Rivoli, Cedar Creek Winery)
- ⬜ stamp copy for remaining stops
- ⬜ The Mill Five wired into UI
- ⬜ BottomNav
- ⬜ Shop photos
- ⬜ Progress visualization on passport page
- ⬜ Dark mode (post user testing)

## Photo Library
Photos location: public/images/shops/
Naming convention: {shop-id}-exterior.jpg,
{shop-id}-interior.jpg, {shop-id}-interior-2.jpg
All shop photos still needed.

## Lab Notes

### December 10, 2026 — Haywood cleanup
Removed residue from the wavl-guide (Haywood Hoppers) fork.
- Visible copy: eyebrow now "Cedarburg, WI"; header divider is a
  plain ✦ (coffee cups removed); "The Hygge Five" is now
  "The Mill Five"; footer, hashtags, share text, passport
  completion message and map back-link now say Cedarburg.
- Zones: shops.json was already right (1–5 south, 6–10 north).
  The homepage had the two filters swapped; fixed. Passport now
  lists South of the Bridge first, then the Mill End.
- The old I-240 divider/callout is now "Covered Bridge"; the stop
  page callout now fires on 5 → 6 (it used to check north → south
  and never fired).
- Palette: brown/rust replaced with Naples tokens (navy, navy-mid,
  gold, gold-light, cream). Shop sello colors in JSON untouched.
- localStorage key renamed to `cedarburg-hopper-stamps`; stamps
  saved under the old key are migrated on first read.
- package.json name is now "cedarburg-hopper".

Open decisions for John:
1. Covered-bridge divider: final design and wording (currently
   a plain "Covered Bridge" text rule on passport and stop pages).
2. Hidden collection (Mill Five): approve blurb "Five stops that
   carry the mill-town story." and pick the fifth flagged stop.
3. Anchor copy: stamp.welcomeLine/subLine exist for Wiesler's,
   Rivoli and Cedar Creek Winery; remaining stops pending John's
   approved JSON.
4. Placeholder copy pending approval: footer "Made with love by
   locals who know the town." and the passport completion message.
5. Map page still projects stops on an east↔west line with
   Asheville street labels (I-240, Patton Ave, Riverview Dr) at
   Asheville longitudes, so those labels render off-chart.
   Needs a south↔north rework.
