import type { ChordProgression } from '../data/chordProgressions'

const CHROMATIC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const SCALE_INTERVALS: Record<string, number[]> = {
  minor:        [0, 2, 3, 5, 7, 8, 10],
  dorian:       [0, 2, 3, 5, 7, 9, 10],
  phrygian:     [0, 1, 3, 5, 7, 8, 10],
  locrian:      [0, 1, 3, 5, 6, 8, 10],
  pentatonic:   [0, 3, 5, 7, 10],
  major:        [0, 2, 4, 5, 7, 9, 11],
  mixolydian:   [0, 2, 4, 5, 7, 9, 10],
}

const DEGREE_TO_INDEX: Record<string, number> = {
  'I': 0, 'i': 0,
  'II': 1, 'ii': 1,
  'III': 2, 'iii': 2,
  'IV': 3, 'iv': 3,
  'V': 4, 'v': 4,
  'VI': 5, 'vi': 5,
  'VII': 6, 'vii': 6, 'vii°': 6,
  '♭II': 1, '♭III': 2, '♭IV': 3, '♭V': 4, '♭v': 4, '♭VI': 5, '♭VII': 6,
}

const FLAT_DEGREES = new Set(['♭II', '♭III', '♭IV', '♭V', '♭v', '♭VI', '♭VII'])

function getRootNote(keyRoot: string, degree: string, scale: string): string {
  const intervals = SCALE_INTERVALS[scale] ?? SCALE_INTERVALS.minor
  const rootIndex = CHROMATIC.indexOf(keyRoot)
  if (rootIndex === -1) return '?'

  const degreeIndex = DEGREE_TO_INDEX[degree]
  if (degreeIndex === undefined) return '?'

  let semitones = intervals[degreeIndex] ?? 0

  if (FLAT_DEGREES.has(degree)) {
    semitones = Math.max(0, semitones - 1)
  }

  return CHROMATIC[(rootIndex + semitones) % 12]
}

function isMinorDegree(degree: string): boolean {
  return /^[iv]/.test(degree) || degree === 'vii°' || degree === '♭v'
}

function formatChord(root: string, degree: string): string {
  const flat = root.includes('#') ? root.replace('#', '♭') : root
  if (isMinorDegree(degree)) {
    return degree === 'vii°' ? `${flat}dim` : `${flat}m`
  }
  return flat
}

export function useChords() {
  function resolveProgression(
    progression: ChordProgression,
    keyRoot: string,
    scale: string,
  ): string[] {
    return progression.degrees.map((degree) => {
      const root = getRootNote(keyRoot, degree, scale)
      return formatChord(root, degree)
    })
  }

  return { resolveProgression }
}
