const CHROMATIC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const SCALE_INTERVALS: Record<string, number[]> = {
  minor:      [0, 2, 3, 5, 7, 8, 10],
  dorian:     [0, 2, 3, 5, 7, 9, 10],
  phrygian:   [0, 1, 3, 5, 7, 8, 10],
  locrian:    [0, 1, 3, 5, 6, 8, 10],
  pentatonic: [0, 3, 5, 7, 10],
  major:      [0, 2, 4, 5, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
}

// MIDIノート番号 → 周波数 (A4=69=440Hz)
function midiToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12)
}

function chordNameToMidiRoot(name: string): number | null {
  let root = name.slice(0, 2)
  if (!['C#', 'D#', 'F#', 'G#', 'A#', 'C♭', 'D♭', 'E♭', 'F♭', 'G♭', 'A♭', 'B♭'].includes(root)) {
    root = name[0]
  }
  const flatMap: Record<string, string> = { 'C♭': 'B', 'D♭': 'C#', 'E♭': 'D#', 'F♭': 'E', 'G♭': 'F#', 'A♭': 'G#', 'B♭': 'A#' }
  const normalized = flatMap[root] ?? root
  const idx = CHROMATIC.indexOf(normalized)
  if (idx === -1) return null
  return 48 + idx // octave 3
}

function chordToMidiNotes(name: string): number[] {
  const root = chordNameToMidiRoot(name)
  if (root === null) return []
  const isDim = name.includes('dim')
  const isMinor = !isDim && name.includes('m') && !name.includes('maj')
  if (isDim) return [root, root + 3, root + 6]
  if (isMinor) return [root, root + 3, root + 7]
  return [root, root + 4, root + 7]
}

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

function playTone(ctx: AudioContext, freq: number, startTime: number, duration: number, gain = 0.18) {
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.value = freq
  env.gain.setValueAtTime(0, startTime)
  env.gain.linearRampToValueAtTime(gain, startTime + 0.01)
  env.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.95)
  osc.connect(env)
  env.connect(ctx.destination)
  osc.start(startTime)
  osc.stop(startTime + duration)
}

export function useMidi() {
  async function playChordProgression(resolvedChords: string[], bpm: number) {
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') await ctx.resume()
    const beatSec = 60 / bpm
    const chordDuration = beatSec * 2

    resolvedChords.forEach((chordName, i) => {
      const notes = chordToMidiNotes(chordName)
      const startTime = ctx.currentTime + i * chordDuration
      notes.forEach(n => playTone(ctx, midiToFreq(n), startTime, chordDuration * 0.9))
    })

    // 全コード終了まで待つ
    const totalMs = resolvedChords.length * chordDuration * 1000
    await new Promise<void>(resolve => setTimeout(resolve, totalMs))
  }

  async function playScaleArpeggio(key: string, scale: string, bpm: number) {
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') await ctx.resume()
    const intervals = SCALE_INTERVALS[scale] ?? SCALE_INTERVALS.minor
    const rootIdx = CHROMATIC.indexOf(key)
    if (rootIdx === -1) return

    const notes = [...intervals.map(i => 48 + rootIdx + i), 48 + rootIdx + 12]
    const beatSec = 60 / bpm
    const noteDuration = beatSec * 0.5

    notes.forEach((n, i) => {
      const startTime = ctx.currentTime + i * noteDuration
      playTone(ctx, midiToFreq(n), startTime, noteDuration * 0.8, 0.22)
    })

    const totalMs = notes.length * noteDuration * 1000
    await new Promise<void>(resolve => setTimeout(resolve, totalMs))
  }

  return { playChordProgression, playScaleArpeggio }
}
