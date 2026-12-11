// Tiny synthesised sound effects (no audio files). Browsers only allow sound after the visitor
// has interacted with the page, so effects quietly do nothing until then.

export type Sfx = "shutter" | "pop" | "chime" | "key" | "message" | "whoosh" | "sparkle";

const STORAGE_KEY = "promovis-sound";
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;

export function soundEnabled() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {}
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const activation = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (activation && !activation.hasBeenActive) return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(c: AudioContext) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noise;
}

function envelope(c: AudioContext, t: number, peak: number, attack: number, release: number) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
  g.connect(master!);
  return g;
}

function burst(c: AudioContext, t: number, dur: number, type: BiquadFilterType, freq: number, peak: number, freqTo?: number) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, t);
  if (freqTo) filter.frequency.exponentialRampToValueAtTime(freqTo, t + dur);
  src.connect(filter).connect(envelope(c, t, peak, Math.min(0.005, dur / 4), dur));
  src.start(t);
  src.stop(t + dur + 0.05);
}

function tone(c: AudioContext, t: number, freq: number, dur: number, type: OscillatorType, peak: number, freqTo?: number) {
  const osc = c.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (freqTo) osc.frequency.exponentialRampToValueAtTime(freqTo, t + dur);
  osc.connect(envelope(c, t, peak, 0.008, dur));
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const EFFECTS: Record<Sfx, (c: AudioContext, t: number) => void> = {
  // Mechanical shutter: a sharp click, the mirror slap, then a softer return.
  shutter: (c, t) => {
    burst(c, t, 0.03, "bandpass", 3500, 0.9);
    tone(c, t, 140, 0.05, "square", 0.12, 60);
    burst(c, t + 0.08, 0.05, "bandpass", 1900, 0.55);
  },
  pop: (c, t) => tone(c, t, 520, 0.09, "sine", 0.45, 900),
  chime: (c, t) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(c, t + i * 0.09, f, 0.45, "triangle", 0.22)),
  key: (c, t) => {
    burst(c, t, 0.018, "highpass", 2600, 0.3);
    tone(c, t, 190, 0.02, "square", 0.05);
  },
  message: (c, t) => {
    tone(c, t, 880, 0.08, "sine", 0.32);
    tone(c, t + 0.09, 1320, 0.12, "sine", 0.28);
  },
  whoosh: (c, t) => burst(c, t, 0.75, "bandpass", 300, 0.5, 2600),
  sparkle: (c, t) => [1568, 2093, 2637, 3136].forEach((f, i) => tone(c, t + i * 0.07, f, 0.35, "sine", 0.16)),
};

/** Play an effect, optionally repeated (e.g. a run of keystrokes). */
export function play(sfx: Sfx, repeat = 1, gap = 0.06) {
  if (!soundEnabled()) return;
  const c = audio();
  if (!c || !master) return;
  const t0 = c.currentTime + 0.02;
  for (let r = 0; r < repeat; r++) EFFECTS[sfx](c, t0 + r * gap);
}
