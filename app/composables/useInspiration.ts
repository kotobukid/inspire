import { ref } from 'vue'
import { colors } from '../data/colors'
import { adjectives, nouns, verbs } from '../data/keywords'
import { textures } from '../data/textures'
import { chordProgressions } from '../data/chordProgressions'
import { constraints } from '../data/constraints'
import { useChords } from './useChords'
import type { ColorEntry } from '../data/colors'
import type { ChordProgression } from '../data/chordProgressions'
import type { Constraint } from '../data/constraints'

const KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const SCALES = ['minor', 'dorian', 'phrygian', 'locrian', 'pentatonic'] as const
const SCALE_LABELS: Record<string, string> = {
  minor: 'Minor',
  dorian: 'Dorian',
  phrygian: 'Phrygian',
  locrian: 'Locrian',
  pentatonic: 'Minor Pentatonic',
}
const TEXTURES_MUSIC = ['Acid', 'Deep', 'Techno', 'Industrial', 'Ambient', 'Glitch', 'Hypnotic']
const BPM_RANGES = [
  { min: 120, max: 130 },
  { min: 130, max: 140 },
  { min: 140, max: 150 },
  { min: 150, max: 160 },
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, n)
}

function randomBpm(): number {
  const range = pick(BPM_RANGES)
  return Math.floor(Math.random() * (range.max - range.min)) + range.min
}

export interface InspirationResult {
  colors: ColorEntry[]
  texture: string
  keywords: { adjective: string; noun: string; verb: string }
  music: {
    bpm: number
    key: string
    scale: string
    scaleLabel: string
    musicTexture: string
  }
  chord: {
    progression: ChordProgression
    resolvedChords: string[]
  }
  constraint: Constraint
}

export function useInspiration() {
  const result = ref<InspirationResult | null>(null)
  const { resolveProgression } = useChords()

  function generate(options?: { keepColors?: boolean; keepKeywords?: boolean; keepMusic?: boolean; keepChord?: boolean; keepConstraint?: boolean }) {
    const prev = result.value

    const colorCount = Math.random() < 0.5 ? 1 : 2
    const pickedColors = (options?.keepColors && prev) ? prev.colors : pickN(colors, colorCount)

    const pickedTexture = (options?.keepKeywords && prev) ? prev.texture : pick(textures)

    const pickedKeywords = (options?.keepKeywords && prev)
      ? prev.keywords
      : { adjective: pick(adjectives), noun: pick(nouns), verb: pick(verbs) }

    const key = (options?.keepMusic && prev) ? prev.music.key : pick(KEYS)
    const scale = (options?.keepMusic && prev) ? prev.music.scale : pick([...SCALES])
    const pickedMusic = (options?.keepMusic && prev)
      ? prev.music
      : {
          bpm: randomBpm(),
          key,
          scale,
          scaleLabel: SCALE_LABELS[scale] ?? scale,
          musicTexture: pick(TEXTURES_MUSIC),
        }

    const progression = (options?.keepChord && prev) ? prev.chord.progression : pick(chordProgressions)
    const resolvedChords = resolveProgression(progression, pickedMusic.key, pickedMusic.scale)

    const pickedConstraint = (options?.keepConstraint && prev) ? prev.constraint : pick(constraints)

    result.value = {
      colors: pickedColors,
      texture: pickedTexture,
      keywords: pickedKeywords,
      music: pickedMusic,
      chord: { progression, resolvedChords },
      constraint: pickedConstraint,
    }
  }

  return { result, generate }
}
