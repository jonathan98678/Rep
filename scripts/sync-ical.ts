/**
 * Scheduled iCal sync script
 * Run this via cron job every 30-60 minutes
 * 
 * Example cron: */30 * * * * node scripts/sync-ical.js
 */

import { syncICal } from "@/lib/ical-sync"
import { prisma } from "@/lib/prisma"

async function runSync() {
  console.log("Starting iCal sync...")

  const syncs = await prisma.iCalSync.findMany()

  for (const sync of syncs) {
    if (!sync.url) continue

    console.log(`Syncing ${sync.source}...`)
    const result = await syncICal(sync.source as "airbnb" | "booking", sync.url)

    if (result.success) {
      console.log(
        `✓ ${sync.source}: ${result.bookingsCount} bookings, ${result.conflictsCount} conflicts`
      )
    } else {
      console.error(`✗ ${sync.source}: ${result.error}`)
    }
  }

  console.log("iCal sync complete")
  await prisma.$disconnect()
}

runSync().catch((error) => {
  console.error("Sync error:", error)
  process.exit(1)
})


