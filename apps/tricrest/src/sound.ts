export type Sfx = "hover" | "press" | "deal" | "play" | "flip" | "whoosh" | "blade" | "guard" | "spell" | "clash" | "hurt" | "burn" | "heal" | "armor" | "charge" | "ready" | "ultimate" | "ko" | "win" | "lose" | "chest" | "level";
export type Track = "menu" | "battle" | "boss";

type Chord = [root: number, third: number, fifth: number, color: number];
type Phrase = ReadonlyArray<[step: number, interval: number, length: number]>;
type Voice = { track: Track; bus: GainNode; start: number; step: number; end: number };

const D: Chord = [50, 4, 7, 9];
const G: Chord = [43, 4, 7, 11];
const A: Chord = [45, 4, 7, 14];
const Bm: Chord = [47, 3, 7, 10];
const Dm: Chord = [50, 3, 7, 10];
const F: Chord = [41, 4, 7, 11];
const C: Chord = [48, 4, 7, 9];
const Bb: Chord = [46, 4, 7, 14];
const Gm: Chord = [43, 3, 7, 14];
const Am: Chord = [45, 3, 7, 10];

const scores = {
  menu: { bpm: 96, chords: [D, G, Bm, A, D, G, Bm, A, Bm, G, D, A, G, D, G, A] },
  battle: { bpm: 138, chords: [Dm, Dm, F, C, Dm, Dm, Bb, A, Bb, C, Dm, Dm, Gm, F, Bb, A] },
  boss: { bpm: 150, chords: [Dm, Dm, Bb, Gm, Dm, Dm, F, A, Gm, Bb, Dm, Dm, Bb, Gm, Am, A] },
};

const menu: Phrase[] = [
  [[0, 12, 3], [4, 19, 2], [7, 16, 3], [11, 21, 3]],
  [[2, 19, 3], [6, 23, 2], [9, 26, 4]],
  [[0, 15, 3], [4, 19, 3], [8, 22, 2], [11, 24, 4]],
  [[0, 24, 3], [5, 19, 3], [10, 16, 4]],
  [[0, 22, 4], [6, 19, 2], [9, 15, 4]],
  [[0, 16, 3], [4, 19, 3], [8, 23, 3], [12, 24, 3]],
  [[0, 16, 5], [7, 19, 3], [12, 14, 2]],
  [[2, 19, 4], [8, 16, 3], [12, 14, 2]],
];
const menuOrder = [0, 1, 2, 3, 0, 5, 2, 7, 4, 5, 0, 3, 1, 6, 5, 7];

const motif: Phrase = [[0, 12, 3], [3, 19, 2], [6, 15, 3], [10, 12, 2], [14, 10, 2]];
const fight: Phrase[] = [
  motif,
  [[2, 12, 2], [5, 15, 2], [8, 17, 4], [13, 19, 2]],
  [[0, 16, 4], [6, 19, 2], [10, 24, 3], [14, 21, 2]],
  [[0, 19, 3], [4, 16, 3], [8, 14, 5]],
  [[0, 24, 5], [7, 19, 3], [12, 16, 3]],
  [[2, 16, 3], [6, 19, 2], [10, 26, 5]],
  [[0, 24, 3], [5, 22, 2], [8, 19, 5]],
  [[0, 19, 4], [6, 15, 3], [10, 12, 3], [14, 15, 2]],
  [[0, 16, 3], [5, 19, 3], [10, 22, 2], [13, 25, 2]],
];
const battleOrder = [0, 1, 2, 3, 0, 1, 4, 8, 4, 5, 6, 7, 7, 2, 4, 8];
const bossOrder = [0, 1, 4, 7, 0, 1, 2, 8, 7, 4, 6, 7, 4, 7, 6, 8];

const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);
const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));
let ctx: AudioContext | undefined;
let noise: AudioBuffer;
let effects: GainNode;
let musicBus: GainNode;
let volume = { music: 0.75, effects: 0.85 };
let requested: Track | null = null;
let lastTrack: Track = "menu";
let timer: number | undefined;
const voices: Voice[] = [];

function target(parameter: AudioParam, value: number, time: number, ramp: number) {
  parameter.cancelAndHoldAtTime(time);
  parameter.linearRampToValueAtTime(value, time + ramp);
}

export function setVolume(v: { music: number; effects: number }): void {
  volume = { music: clamp(v.music, 0, 1), effects: clamp(v.effects, 0, 1) };
  if (!ctx) return;
  target(musicBus.gain, volume.music, ctx.currentTime, 0.05);
  target(effects.gain, volume.effects, ctx.currentTime, 0.05);
}

export function unlock(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!ctx) {
    const Audio = window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) return;
    ctx = new Audio();
    musicBus = ctx.createGain();
    effects = ctx.createGain();
    musicBus.gain.value = volume.music;
    effects.gain.value = volume.effects;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 14;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.12;
    const subsonic = ctx.createBiquadFilter();
    subsonic.type = "highpass";
    subsonic.frequency.value = 18;
    subsonic.Q.value = -3;
    const limiter = ctx.createWaveShaper();
    limiter.curve = Float32Array.from({ length: 4097 }, (_, i) => {
      const x = (i - 2048) / 2048;
      const excess = Math.max(0, Math.abs(x) - 0.58);
      return Math.sign(x) * (Math.min(0.58, Math.abs(x)) + 0.36 * (1 - Math.exp(-excess / 0.36)));
    });
    musicBus.connect(compressor);
    effects.connect(compressor);
    compressor.connect(subsonic).connect(limiter).connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    document.addEventListener("visibilitychange", visibility);
  }
  visibility();
}

function visibility() {
  const audio = ctx!;
  if (document.hidden) {
    window.clearInterval(timer);
    timer = undefined;
    if (audio.state !== "closed") void audio.suspend().catch(() => {});
    return;
  }
  if (audio.state === "closed") return;
  // Resume even if state still says running while a suspend is queued.
  void audio.resume().then(() => {
    if (document.hidden || timer !== undefined) return;
    if (requested !== null && !voices.some(voice => voice.track === requested && voice.end === Infinity)) {
      switchTrack(audio.currentTime);
    }
    tick();
    timer = window.setInterval(tick, 100);
  }).catch(() => {});
}

function envelope(source: AudioScheduledSourceNode, input: AudioNode, out: AudioNode,
                  time: number, length: number, level: number, attack: number) {
  const gain = ctx!.createGain();
  input.connect(gain).connect(out);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(level, time + attack);
  gain.gain.exponentialRampToValueAtTime(level * 0.003, time + length - 0.004);
  gain.gain.linearRampToValueAtTime(0, time + length);
  source.onended = () => {
    source.disconnect();
    if (input !== source) input.disconnect();
    gain.disconnect();
  };
  source.stop(time + length);
}

function tone(out: AudioNode, time: number, length: number, level: number, from: number,
              to = from, shape: OscillatorType = "sine", attack = 0.005) {
  const osc = ctx!.createOscillator();
  osc.type = shape;
  osc.frequency.setValueAtTime(from, time);
  if (from !== to) osc.frequency.exponentialRampToValueAtTime(to, time + length * 0.82);
  osc.start(time);
  envelope(osc, osc, out, time, length, level, attack);
}

function air(out: AudioNode, time: number, length: number, level: number, from: number,
             to = from, attack = 0.004, q = 0.75) {
  const source = ctx!.createBufferSource();
  const filter = ctx!.createBiquadFilter();
  source.buffer = noise;
  filter.type = "bandpass";
  filter.Q.value = q;
  filter.frequency.setValueAtTime(from, time);
  filter.frequency.exponentialRampToValueAtTime(to, time + length);
  source.connect(filter);
  source.start(time, Math.random() * (noise.duration - length));
  envelope(source, filter, out, time, length, level, attack);
}

function mallet(out: AudioNode, t: number, length: number, level: number, f: number) {
  tone(out, t, length, level, f);
  tone(out, t, length * 0.55, level * 0.30, f * 2);
  tone(out, t, 0.055, level * 0.16, f * 3.98);
}

function brass(out: AudioNode, t: number, length: number, level: number, f: number) {
  tone(out, t, length, level, f * 0.995, f, "triangle", 0.013);
  tone(out, t + 0.006, length * 0.85, level * 0.27, f * 2.006, f * 2, "triangle", 0.021);
  tone(out, t + 0.009, length * 0.63, level * 0.13, f * 3, f * 3, "sine", 0.022);
}

function note(voice: Voice, index: number, time: number, step: number) {
  const { track, bus } = voice;
  const bar = Math.floor(index / 16) % 16;
  const at = index % 16;
  const [root, third, fifth, color] = scores[track].chords[bar];
  if (track === "menu") {
    if (at === 0 || at === 8) tone(bus, time, 0.72, 0.074, hz(root - (at === 0 ? 12 : 5)), undefined, "sine", 0.025);
    if (at === 3 || at === 7 || at === 11 || at === 15) {
      mallet(bus, time, 0.34, 0.036, hz(root + [third, fifth, color, fifth][Math.floor(at / 4)] + 12));
    }
    for (const [on, key, length] of menu[menuOrder[bar]]) {
      if (at === on) mallet(bus, time, step * length + 0.13, 0.105, hz(root + key));
    }
    if (at === 8) air(bus, time, 0.09, 0.024, 1800, 960);
    return;
  }
  const boss = track === "boss";
  if (at === 0 || at === 7 || at === 10 || (boss && at === 14)) {
    tone(bus, time, 0.18, boss ? 0.16 : 0.13, boss ? 148 : 129, 44);
    air(bus, time, 0.032, 0.033, 770, 390);
  }
  if (at === 4 || at === 12 || (bar % 4 === 3 && at === 15)) {
    air(bus, time, 0.115, at === 15 ? 0.043 : 0.09, boss ? 1450 : 1950, 870);
    tone(bus, time, 0.09, 0.054, 195, 117, "triangle");
  }
  if (at % 2 === 0) air(bus, time, at % 4 === 2 ? 0.078 : 0.037, 0.026, 4800, 3100);
  if (at === 0 || at === 3 || at === 6 || at === 8 || at === 11 || at === 14) {
    const f = hz(root - 12 + (at === 6 || at === 14 ? fifth : 0));
    tone(bus, time, step * (at === 0 ? 2.3 : 1.25), 0.095, f, f, "triangle");
    if (boss) tone(bus, time, step * 1.55, 0.038, f / 2);
  }
  if (at === 4 || (bar >= 8 && at === 12)) {
    for (const key of [third, fifth, color]) brass(bus, time, step * 2.7, 0.026, hz(root + key));
  }
  for (const [on, key, length] of fight[(boss ? bossOrder : battleOrder)[bar]]) {
    if (at === on) {
      const f = hz(root + key + (boss && bar < 8 ? -12 : 0));
      brass(bus, time, step * length * 0.93, 0.092, f);
      if (boss && on === 0) tone(bus, time, step * length, 0.036, f * 2, undefined, "triangle");
    }
  }
}

function tick() {
  const now = ctx!.currentTime;
  for (let i = voices.length - 1; i >= 0; i--) {
    const voice = voices[i];
    if (now >= voice.end) {
      voice.bus.disconnect();
      voices.splice(i, 1);
      continue;
    }
    const step = 15 / scores[voice.track].bpm;
    // Skip missed beats after a slow frame without shifting the loop's timing.
    voice.step = Math.max(voice.step, Math.ceil((now - voice.start) / step));
    while (voice.start + voice.step * step < Math.min(now + 0.165, voice.end)) {
      const index = voice.step++;
      note(voice, index, voice.start + index * step, step);
    }
  }
}

function switchTrack(now: number) {
  for (const voice of voices) {
    if (voice.end !== Infinity) continue;
    voice.end = now + 0.42;
    target(voice.bus.gain, 0, now, 0.42);
  }
  if (!requested) return;
  const bus = ctx!.createGain();
  bus.gain.value = 0;
  bus.connect(musicBus);
  const start = now + 0.025;
  bus.gain.setValueAtTime(0, start);
  bus.gain.linearRampToValueAtTime(1, start + 0.42);
  voices.push({ track: requested, bus, start, step: 0, end: Infinity });
  tick();
}

export function music(track: Track | null): void {
  if (track === requested) return;
  requested = track;
  if (track !== null) lastTrack = track;
  if (ctx) switchTrack(ctx.currentTime);
}

export function sfx(name: Sfx, strength = 1): void {
  if (!ctx || ctx.state === "closed" || document.hidden) return;
  const weight = clamp(Number.isFinite(strength) ? strength : 1, 0.5, 2);
  const pitch = 2 ** ((Math.random() - 0.5) * 0.11) / weight ** 0.24;
  const power = weight ** 0.60;
  const t = ctx.currentTime + 0.005;
  const hit = (from: number, to: number, length: number, level: number, wait = 0, shape: OscillatorType = "sine") =>
    tone(effects, t + wait, length, level * power, from * pitch, to * pitch, shape);
  const rush = (from: number, to: number, length: number, level: number, wait = 0, attack = 0.004) =>
    air(effects, t + wait, length, level * power, from * pitch, to * pitch, attack);
  const metal = (f: number, level: number, wait = 0) => {
    hit(f, f * 0.93, 0.26, level, wait);
    hit(f * 1.62, f * 1.59, 0.18, level * 0.54, wait + 0.005);
    hit(f * 2.32, f * 2.28, 0.095, level * 0.32, wait + 0.009);
  };
  const third = lastTrack === "menu" ? 4 : 3;
  const gleam = (keys: number[], gap: number, length: number, level: number, start = 0, horn = false) => {
    keys.forEach((key, i) => {
      const voice = horn ? brass : mallet;
      voice(effects, t + start + i * gap, length, level * power, hz(62 + key) * pitch ** 0.08);
    });
  };
  switch (name) {
    case "hover": rush(2100, 1350, 0.031, 0.021); hit(490, 360, 0.029, 0.008); break;
    case "press": rush(1750, 710, 0.052, 0.23); hit(395, 178, 0.113, 0.23, 0, "triangle"); break;
    case "deal": rush(2500, 1050, 0.101, 0.36); rush(1900, 720, 0.08, 0.25, 0.037); hit(260, 144, 0.091, 0.13, 0.044); break;
    case "play": rush(2200, 750, 0.095, 0.25); hit(210, 64, 0.19, 0.235, 0.024); rush(810, 430, 0.092, 0.13, 0.035); break;
    case "flip": rush(1350, 3500, 0.068, 0.27, 0, 0.017); rush(2900, 680, 0.105, 0.30, 0.053); hit(302, 153, 0.081, 0.14, 0.061); break;
    case "whoosh": rush(520, 2700, 0.22, 0.28, 0, 0.094); rush(1800, 270, 0.17, 0.19, 0.11); hit(180, 62, 0.15, 0.088, 0.11); break;
    case "blade": rush(650, 3200, 0.13, 0.24, 0, 0.048); hit(216, 77, 0.18, 0.26, 0.069); metal(936, 0.18, 0.058); break;
    case "guard": rush(2300, 750, 0.079, 0.19); hit(242, 86, 0.20, 0.27, 0, "triangle"); metal(487, 0.13, 0.012); break;
    case "spell":
      rush(510, 2900, 0.43, 0.20, 0, 0.16);
      [0, third, 7, 14].forEach((key, i) => {
        const f = hz(62 + key) * pitch;
        const wait = i * 0.044;
        hit(f * 0.78, f, 0.48, 0.115, wait, "triangle");
        hit(f * 2.01, f * 2.018, 0.41, 0.038, wait + 0.03);
      });
      break;
    case "clash": rush(3500, 720, 0.15, 0.36); hit(184, 53, 0.23, 0.35); metal(730, 0.21); metal(1118, 0.105, 0.043); break;
    case "hurt": rush(1390, 370, 0.115, 0.26); hit(226, 63, 0.24, 0.37, 0.008, "triangle"); hit(112, 53, 0.15, 0.19, 0.037); break;
    case "burn": rush(730, 1400, 0.45, 0.27, 0, 0.067); hit(160, 57, 0.31, 0.195, 0.037); rush(3900, 1800, 0.05, 0.18, 0.087); rush(3200, 900, 0.076, 0.16, 0.19); break;
    case "heal": rush(910, 2300, 0.24, 0.12, 0, 0.05); gleam([0, 7, 14, 12], 0.069, 0.34, 0.18); break;
    case "armor": rush(1500, 520, 0.11, 0.14); hit(196, 86, 0.23, 0.23); metal(618, 0.136, 0.038); metal(823, 0.09, 0.12); break;
    case "charge": rush(460, 1900, 0.37, 0.18, 0, 0.114); hit(84, 196, 0.38, 0.18, 0, "triangle"); gleam([0, 7, 12], 0.076, 0.26, 0.13, 0.046); break;
    case "ready": rush(1900, 810, 0.075, 0.13); gleam([7, 12, 19], 0.055, 0.3, 0.20); break;
    case "ultimate":
      rush(280, 2800, 1.22, 0.24, 0, 0.94);
      tone(effects, t, 1.23, 0.20 * power, 60 * pitch, 194 * pitch, "triangle", 0.96);
      gleam([0, 7, 12, 14, 19], 0.131, 0.37, 0.13, 0.36);
      rush(2800, 310, 0.40, 0.37, 1.2); hit(185, 39, 0.51, 0.44, 1.2); metal(476, 0.19, 1.22);
      break;
    case "ko": rush(1550, 400, 0.17, 0.27); hit(154, 45, 0.39, 0.36); gleam([12, 7, third, 0, -12], 0.105, 0.39, 0.16, 0.06, true); break;
    case "win": gleam([0, third, 7, 12], 0.105, 0.37, 0.21, 0, true); gleam([third, 7, 12], 0, 0.55, 0.13, 0.43); break;
    case "lose": hit(129, 71, 0.30, 0.10); gleam([12, 7, third, 0], 0.135, 0.44, 0.17, 0.02, true); break;
    case "chest": rush(1500, 460, 0.21, 0.25); hit(191, 69, 0.22, 0.18); gleam([third, 7, 12, 19], 0.07, 0.35, 0.17, 0.11); break;
    case "level": gleam([0, 7, 12, 14, 19], 0.081, 0.38, 0.19); gleam([0, third, 7, 12], 0, 0.43, 0.12, 0.38, true); break;
  }
}
