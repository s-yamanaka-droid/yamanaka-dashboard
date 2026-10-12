import rakkan from "@/data/records/songs/rakkan.json"
import goodPeople from "@/data/records/songs/good-people.json"
import levelUp from "@/data/records/songs/level-up.json"
import nextMorning from "@/data/records/songs/next-morning.json"
import sixTools from "@/data/records/songs/six-tools.json"
import directLine from "@/data/records/songs/direct-line.json"
import discsJson from "@/data/records/discs.json"
import { loadLakkanDiscs, loadSongs, pressRecord } from "./content"
import type { DiscRecord } from "./types"

/**
 * Lakkan Records: one disc per line of business, each with its own written
 * song, pressed as a picture disc of a public-domain artwork (moon, sea,
 * mountain, field, pond). A new song is a JSON file in src/data/records/songs,
 * added to the list below and named by a disc; a new disc's picture is pressed
 * by scripts/records-picture-discs.py.
 */
export type RecordDisc = DiscRecord & { id: string; kicker: string; lead: string[] }

/** The artwork on each picture disc (Art Institute of Chicago, public domain, CC0). */
const ART: Record<string, { title: string; artist: string }> = {
  lakkan: { title: "Moonrise", artist: "George Inness, 1891" },
  recruit: { title: "Cliff Walk at Pourville", artist: "Claude Monet, 1882" },
  "ai-quest": { title: "Under the Wave off Kanagawa", artist: "Katsushika Hokusai, 1830/33" },
  product: { title: "Hara: Mount Fuji in the Morning", artist: "Utagawa Hiroshige, 1833/34" },
  method: { title: "Stacks of Wheat (End of Summer)", artist: "Claude Monet, 1890/91" },
  contact: { title: "Water Lilies", artist: "Claude Monet, 1906" },
}

const songs = loadSongs({
  rakkan,
  "good-people": goodPeople,
  "level-up": levelUp,
  "next-morning": nextMorning,
  "six-tools": sixTools,
  "direct-line": directLine,
})

export const recordDiscs: RecordDisc[] = loadLakkanDiscs(discsJson, songs).map((d, i) => {
  const art = ART[d.id]
  if (!art) throw new Error(`src/lib/records/catalog.ts: ディスク "${d.id}" の絵がありません（ART に足して scripts/records-picture-discs.py で作る）`)
  return {
    ...pressRecord(d, i),
    id: d.id,
    src: `/records/discs/${d.id}.webp`,
    alt: `${d.title} のレコード（${art.artist.split(",")[0]}「${art.title}」）`,
    credits: [...d.credits, { label: "Art", value: `${art.title} — ${art.artist.split(",")[0]}` }],
  }
})
