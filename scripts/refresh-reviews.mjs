/**
 * refresh-reviews.mjs
 *
 * Pulls the current Google rating + review count for Whitaker Auto Body &
 * Towing via the Places API (New) and writes them into the AggregateRating
 * block of index.html's JSON-LD — so the structured data Google reads on
 * the site always matches the real, current Google rating.
 *
 * Run by .github/workflows/refresh-reviews.yml on a schedule (and via
 * manual "Run workflow"). Requires two things set in the repo:
 *   - Secret   GOOGLE_PLACES_API_KEY  (Settings → Secrets and variables → Actions)
 *   - Variable GOOGLE_PLACE_ID        (Settings → Secrets and variables → Actions → Variables)
 *
 * Exits 0 with no changes if the rating/count haven't moved (so the workflow
 * skips the commit step) — never writes fabricated data, and never touches
 * anything else in the file.
 */

import fs from 'fs'

const API_KEY = process.env.GOOGLE_PLACES_API_KEY
const PLACE_ID = process.env.GOOGLE_PLACE_ID
const INDEX_FILE = 'index.html'

if (!API_KEY || !PLACE_ID) {
  console.error('❌  GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID must both be set.')
  process.exit(1)
}

async function fetchLiveRating() {
  const url = `https://places.googleapis.com/v1/places/${PLACE_ID}`
  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': API_KEY,
      'X-Goog-FieldMask': 'rating,userRatingCount,displayName',
    },
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Places API request failed: ${res.status} ${res.statusText} — ${body}`)
  }

  const data = await res.json()

  if (typeof data.rating !== 'number' || typeof data.userRatingCount !== 'number') {
    throw new Error(`Places API response missing rating/userRatingCount: ${JSON.stringify(data)}`)
  }

  return { rating: data.rating, reviewCount: data.userRatingCount, name: data.displayName?.text }
}

function updateAggregateRating(html, rating, reviewCount) {
  // Matches the aggregateRating block written into index.html's JSON-LD:
  //   "aggregateRating": {
  //     "@type": "AggregateRating",
  //     "ratingValue": "4.4",
  //     "reviewCount": "101",
  //     "bestRating": "5"
  //   },
  const blockRe = /("aggregateRating":\s*\{[^}]*?"ratingValue":\s*")([\d.]+)("[^}]*?"reviewCount":\s*")(\d+)("[^}]*?\})/s

  const match = html.match(blockRe)
  if (!match) {
    throw new Error('Could not find aggregateRating block in index.html — site structure may have changed.')
  }

  const currentRating = match[2]
  const currentCount = match[4]
  const newRatingStr = rating.toFixed(1)
  const newCountStr = String(reviewCount)

  if (currentRating === newRatingStr && currentCount === newCountStr) {
    return { html, changed: false, currentRating, currentCount }
  }

  const updated = html.replace(blockRe, `$1${newRatingStr}$3${newCountStr}$5`)
  return { html: updated, changed: true, currentRating, currentCount, newRatingStr, newCountStr }
}

async function main() {
  const html = fs.readFileSync(INDEX_FILE, 'utf8')
  const live = await fetchLiveRating()

  console.log(`Live Google data: ${live.rating} stars, ${live.reviewCount} reviews${live.name ? ` (${live.name})` : ''}`)

  const result = updateAggregateRating(html, live.rating, live.reviewCount)

  if (!result.changed) {
    console.log(`No change — index.html already shows ${result.currentRating} stars / ${result.currentCount} reviews.`)
    return
  }

  fs.writeFileSync(INDEX_FILE, result.html, 'utf8')
  console.log(`Updated index.html: ${result.currentRating}★/${result.currentCount} → ${result.newRatingStr}★/${result.newCountStr}`)

  // Signal to the workflow that a commit is needed.
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, 'changed=true\n')
  }
}

main().catch(err => {
  console.error('❌ ', err.message)
  process.exit(1)
})
