# Cedarburg Hopper

A mobile-first walking passport for Washington Avenue in historic
downtown Cedarburg, Wisconsin.

Ten stops. One street. Walk it south to north.

## What this is

A warmly narrated main-street guide and passport game built on the
Camino de Santiago pilgrim passport model. Walk Washington Avenue from
C. Wiesler's Tavern to Cedar Creek Winery, stamp each stop on your
phone, and cross the covered bridge into the Mill End. No account,
no login. Stamps stay on your device.

Live: https://cedarburg-hopper.vercel.app

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS 4
- Static JSON data layer
- localStorage for stamp state
- Vercel (auto-deploys from main)

## Run locally

git clone https://github.com/juanitok94/cedarburg-hopper.git
cd cedarburg-hopper
npm install
npm run dev

Open http://localhost:3000

## Data

All business data lives in /src/data/
- shops.json — 10 stops (Washington Avenue, south to north), full data model
- layers.json — layer definitions
- badges.json — badge tiers
- trivia.json — per-stop trivia

Community corrections welcome via PR to the JSON files.

## Design principles

- Steve Krug: Don't Make Me Think
- Camino de Santiago: personal, directional, earned
- Warmth without friction

## Hashtags

#CedarburgHopper #CedarburgWI #WisconsinLocal