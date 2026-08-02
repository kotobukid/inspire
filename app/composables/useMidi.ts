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

// chord name (e.g. "Am", "F", "Cdim") → MIDI root note number (octave 3)
function chordNameToMidi(name: string): number | null {
  // parse root: handle ♭ and #
  let root = name.slice(0, 2)
  let rest = name.slice(2)
  if (!['C#', 'D#', 'F#', 'G#', 'A#', 'C♭', 'D♭', 'E♭', 'F♭', 'G♭', 'A♭', 'B♭'].includes(root)) {
    root = name[0]
    rest = name.slice(1)
  }
  // normalize ♭ to #
  const flatMap: Record<string, string> = { 'C♭': 'B', 'D♭': 'C#', 'E♭': 'D#', 'F♭': 'E', 'G♭': 'F#', 'A♭': 'G#', 'B♭': 'A#' }
  const normalized = flatMap[root] ?? root
  const idx = CHROMATIC.indexOf(normalized)
  if (idx === -1) return null
  return 48 + idx // octave 3
}

function chordToMidiNotes(name: string): number[] {
  const root = chordNameToMidi(name)
  if (root === null) return []
  const isMinor = name.includes('m') && !name.includes('maj')
  const isDim = name.includes('dim')
  if (isDim) return [root, root + 3, root + 6]
  if (isMinor) return [root, root + 3, root + 7]
  return [root, root + 4, root + 7]
}

async function getMidiOutput(): Promise<MIDIOutput | null> {
  if (!navigator.requestMIDIAccess) return null
  try {
    const access = await navigator.requestMIDIAccess()
    const outputs = Array.from(access.outputs.values())
    return outputs[0] ?? null
  } catch {
    return null
  }
}

function sendNoteOn(output: MIDIOutput, note: number, velocity = 80, channel = 0) {
  output.send([0x90 | channel, note, velocity])
}

function sendNoteOff(output: MIDIOutput, note: number, channel = 0) {
  output.send([0x80 | channel, note, 0])
}

export function useMidi() {
  async function playChordProgression(resolvedChords: string[], bpm: number) {
    const output = await getMidiOutput()
    if (!output) {
      console.warn('No MIDI output found')
      return
    }
    const beatMs = (60 / bpm) * 1000
    const chordDuration = beatMs * 2 // 2 beats per chord

    for (let i = 0; i < resolvedChords.length; i++) {
      const notes = chordToMidiNotes(resolvedChords[i])
      await new Promise<void>(resolve => setTimeout(resolve, i === 0 ? 0 : chordDuration))
      notes.forEach(n => sendNoteOn(output, n))
      setTimeout(() => notes.forEach(n => sendNoteOff(output, n)), chordDuration * 0.9)
    }
  }

  async function playScaleArpeggio(key: string, scale: string, bpm: number) {
    const output = await getMidiOutput()
    if (!output) {
      console.warn('No MIDI output found')
      return
    }
    const intervals = SCALE_INTERVALS[scale] ?? SCALE_INTERVALS.minor
    const rootIdx = CHROMATIC.indexOf(key)
    if (rootIdx === -1) return

    const notes = intervals.map(i => 48 + rootIdx + i)
    notes.push(48 + rootIdx + 12) // octave top

    const beatMs = (60 / bpm) * 1000
    const noteDuration = beatMs * 0.5

    for (let i = 0; i < notes.length; i++) {
      await new Promise<void>(resolve => setTimeout(resolve, i === 0 ? 0 : noteDuration))
      sendNoteOn(output, notes[i])
      setTimeout(() => sendNoteOff(output, notes[i]), noteDuration * 0.8)
    }
  }

  return { playChordProgression, playScaleArpeggio }
}
