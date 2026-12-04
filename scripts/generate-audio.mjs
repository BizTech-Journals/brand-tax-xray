import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const ASSETS_BGM = path.join(ROOT, 'assets', 'bgm.mp3');
const OUT_DIR = path.join(ROOT, 'video-reel', 'public', 'audio');
const FFMPEG_BIN = path.join(ROOT, 'bin', 'ffmpeg.exe');

const SAMPLE_RATE = 48000;
const DURATION_SEC = 24.70;
const TOTAL_SAMPLES = Math.round(SAMPLE_RATE * DURATION_SEC);
const BPM = 117.5;
const BEAT_SEC = 60 / BPM;

fs.mkdirSync(OUT_DIR, { recursive: true });

function writeStereoWav(filePath, left, right) {
  const numSamples = left.length;
  const dataBytes = numSamples * 4; // 2 channels * 2 bytes
  const buffer = Buffer.alloc(44 + dataBytes);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // AudioFormat 1
  buffer.writeUInt16LE(2, 22); // NumChannels 2
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 4, 28); // ByteRate
  buffer.writeUInt16LE(4, 32); // BlockAlign
  buffer.writeUInt16LE(16, 34); // BitsPerSample
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataBytes, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-0.98, Math.min(0.98, left[i]));
    const r = Math.max(-0.98, Math.min(0.98, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buffer);
}

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Deterministic pseudo-random for silky analog noise / hi-hats
function prng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function generateBgm() {
  const bgmMp3Out = path.join(OUT_DIR, 'bgm_118bpm.mp3');
  if (fs.existsSync(ASSETS_BGM)) {
    console.log('Found ./assets/bgm.mp3 — normalizing to 24.70s...');
    execFileSync(
      FFMPEG_BIN,
      [
        '-y',
        '-i',
        ASSETS_BGM,
        '-t',
        DURATION_SEC.toFixed(2),
        '-af',
        'afade=t=out:st=23.9:d=0.8',
        '-ar',
        '48000',
        '-b:a',
        '256k',
        bgmMp3Out,
      ],
      { stdio: 'inherit' }
    );
    return;
  }

  console.log('Synthesizing 117.5 BPM F-major lush atmospheric track...');
  const left = new Float32Array(TOTAL_SAMPLES);
  const right = new Float32Array(TOTAL_SAMPLES);
  const rand = prng(20261204);

  // F-major emotional progression:
  // Intro (0 - 4.30s): Fmaj9
  // Main (4.30s - 19.70s): Dm9 -> Bbmaj7 -> Fmaj9 -> C6/9 (4 beats per chord)
  // Outro (19.70s - 24.70s): Bbmaj7 -> Fmaj9 (warm starry resolve)
  const mainChords = [
    { bass: 38, notes: [50, 57, 60, 64, 65] }, // Dm9
    { bass: 34, notes: [46, 53, 57, 60, 62] }, // Bbmaj7
    { bass: 41, notes: [53, 60, 64, 67, 69] }, // Fmaj9
    { bass: 36, notes: [48, 55, 57, 62, 64] }, // C6/9
  ];
  const introChord = { bass: 41, notes: [53, 60, 64, 67, 69] }; // Fmaj9
  const outroChords = [
    { bass: 46, notes: [58, 65, 69, 72] }, // Bbmaj7
    { bass: 41, notes: [53, 60, 64, 67, 69] }, // Fmaj9
  ];

  // Build lush warm pad + sub-bass sample by sample
  // Using smooth phase accumulators so chord changes never click
  const padPhasesL = new Float64Array(5);
  const padPhasesR = new Float64Array(5);
  let bassPhase = 0;

  // Pluck arp notes in F major pentatonic/lydian sparkle
  const arpScale = [65, 69, 72, 74, 76, 77, 81, 84]; // F4, A4, C5, D5, E5, F5, A5, C6
  const arpEvents = [];
  const stepSec = BEAT_SEC / 2; // 8th notes
  for (let t = 0.0; t < 23.6; t += stepSec) {
    const stepIdx = Math.round(t / stepSec);
    // Syncopated hypnotic pattern
    if (stepIdx % 4 === 3 && t < 4.3) continue;
    const noteMidi = arpScale[(stepIdx * 3 + (stepIdx >> 2)) % arpScale.length];
    const vel = t < 4.3 ? 0.22 + (t / 4.3) * 0.25 : t < 19.7 ? 0.52 : 0.30;
    arpEvents.push({ time: t, freq: midiToHz(noteMidi), vel, pan: stepIdx % 2 === 0 ? -0.35 : 0.35 });
  }

  // Drum hit schedules (4.30s -> 19.70s primarily, plus subtle intro pulse)
  const kickTimes = [];
  const snareTimes = [];
  const hatTimes = [];

  for (let b = 0; b * BEAT_SEC < 19.7; b++) {
    const t = b * BEAT_SEC;
    if (t >= 4.25) {
      if (b % 2 === 0) kickTimes.push(t);
      if (b % 4 === 1 || b % 4 === 3) snareTimes.push(t);
    } else if (t >= 2.0 && b % 2 === 0) {
      // Gentle lead-in pulse
      kickTimes.push(t);
    }
    if (t >= 4.25) {
      hatTimes.push(t);
      hatTimes.push(t + BEAT_SEC * 0.5);
    }
  }

  // Render continuous pad + sub-bass
  let lpPadL = 0;
  let lpPadR = 0;
  let vinylState = 0;

  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const t = i / SAMPLE_RATE;

    // Master section envelope
    let masterEnv = 1.0;
    if (t < 0.25) masterEnv = t / 0.25;
    if (t > DURATION_SEC - 0.9) masterEnv = Math.max(0, (DURATION_SEC - t) / 0.9);

    // Determine active chord
    let chord = introChord;
    let chordAge = t;
    if (t >= 4.30 && t < 19.70) {
      const localT = t - 4.30;
      const chordDur = BEAT_SEC * 4; // 4 beats per chord (~2.04s)
      const cIdx = Math.floor(localT / chordDur) % mainChords.length;
      chord = mainChords[cIdx];
      chordAge = localT % chordDur;
    } else if (t >= 19.70) {
      const localT = t - 19.70;
      const cIdx = localT < 2.2 ? 0 : 1;
      chord = outroChords[cIdx];
      chordAge = cIdx === 0 ? localT : localT - 2.2;
    }

    // Swell into 4.30s drop
    let padBright = 0.045;
    let bassGain = 0.08;
    if (t < 4.30) {
      const p = t / 4.30;
      padBright = 0.025 + Math.pow(p, 2.2) * 0.14;
      bassGain = 0.04 + Math.pow(p, 2.0) * 0.12;
    } else if (t < 19.70) {
      // Peak hypnotic lushness + sidechain pump on quarter beats
      const beatPhase = ((t - 4.30) % BEAT_SEC) / BEAT_SEC;
      const duck = 0.72 + 0.28 * Math.min(1, beatPhase * 2.2);
      padBright = 0.12 * duck;
      bassGain = 0.28 * (0.65 + 0.35 * duck);
    } else {
      padBright = 0.075;
      bassGain = 0.12;
    }

    // Chord cross-envelope to soften note transitions
    const chordEnv = Math.min(1, chordAge / 0.08);

    let padL = 0;
    let padR = 0;
    for (let n = 0; n < chord.notes.length; n++) {
      const f = midiToHz(chord.notes[n]);
      const detune = 1 + (n % 2 === 0 ? 0.0022 : -0.0022);
      padPhasesL[n] += (2 * Math.PI * f * detune) / SAMPLE_RATE;
      padPhasesR[n] += (2 * Math.PI * f / detune) / SAMPLE_RATE;

      const sL = Math.sin(padPhasesL[n]) + 0.28 * Math.sin(padPhasesL[n] * 2) + 0.12 * Math.sin(padPhasesL[n] * 3);
      const sR = Math.sin(padPhasesR[n]) + 0.28 * Math.sin(padPhasesR[n] * 2) + 0.12 * Math.sin(padPhasesR[n] * 3);
      padL += sL;
      padR += sR;
    }
    padL = (padL / chord.notes.length) * chordEnv;
    padR = (padR / chord.notes.length) * chordEnv;

    // One-pole low-pass warmth on pad
    lpPadL += padBright * (padL - lpPadL);
    lpPadR += padBright * (padR - lpPadR);

    // Sub-bass
    const bassF = midiToHz(chord.bass);
    bassPhase += (2 * Math.PI * bassF) / SAMPLE_RATE;
    const subBass = (Math.sin(bassPhase) + 0.25 * Math.sin(bassPhase * 2)) * bassGain * chordEnv;

    // Subtle warm tape room texture
    const noise = (rand() * 2 - 1) * 0.004;
    vinylState += 0.05 * (noise - vinylState);

    left[i] = (lpPadL * 0.38 + subBass + vinylState) * masterEnv;
    right[i] = (lpPadR * 0.38 + subBass + vinylState) * masterEnv;
  }

  // Overlay Electric Piano / Celesta Plucks with stereo delay
  for (const ev of arpEvents) {
    const startIdx = Math.floor(ev.time * SAMPLE_RATE);
    const len = Math.floor(0.95 * SAMPLE_RATE);
    const panL = Math.cos(((ev.pan + 1) * Math.PI) / 4);
    const panR = Math.sin(((ev.pan + 1) * Math.PI) / 4);

    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 4.5);
      const tone =
        Math.sin(2 * Math.PI * ev.freq * dt) +
        0.32 * Math.sin(2 * Math.PI * ev.freq * 2 * dt) * Math.exp(-dt * 8) +
        0.12 * Math.sin(2 * Math.PI * ev.freq * 3 * dt) * Math.exp(-dt * 12);
      const val = tone * env * ev.vel * 0.16;

      left[idx] += val * panL;
      right[idx] += val * panR;

      // Dotted-8th stereo echo
      const delayIdx = idx + Math.floor(BEAT_SEC * 0.75 * SAMPLE_RATE);
      if (delayIdx < TOTAL_SAMPLES) {
        left[delayIdx] += val * panR * 0.36;
        right[delayIdx] += val * panL * 0.36;
      }
    }
  }

  // Overlay warm lo-fi kick
  for (const kt of kickTimes) {
    const startIdx = Math.floor(kt * SAMPLE_RATE);
    const len = Math.floor(0.28 * SAMPLE_RATE);
    const gain = kt < 4.2 ? 0.14 : 0.34;
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const freq = 46 + 98 * Math.exp(-dt * 38);
      const env = Math.min(1, dt / 0.004) * Math.exp(-dt * 12);
      const s = Math.sin(2 * Math.PI * freq * dt) * env * gain;
      left[idx] += s;
      right[idx] += s;
    }
  }

  // Overlay soft brushed rim/snare
  for (const st of snareTimes) {
    const startIdx = Math.floor(st * SAMPLE_RATE);
    const len = Math.floor(0.14 * SAMPLE_RATE);
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const env = Math.exp(-dt * 26);
      const body = Math.sin(2 * Math.PI * 195 * dt) * 0.4;
      const brush = (rand() * 2 - 1) * 0.6;
      const s = (body + brush) * env * 0.11;
      left[idx] += s * 0.95;
      right[idx] += s * 1.05;
    }
  }

  // Overlay silky hi-hats
  for (const ht of hatTimes) {
    const startIdx = Math.floor(ht * SAMPLE_RATE);
    const len = Math.floor(0.055 * SAMPLE_RATE);
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const env = Math.exp(-dt * 65);
      const n = (rand() * 2 - 1) * env * 0.045;
      left[idx] += n * 0.85;
      right[idx] += n * 1.15;
    }
  }

  // Soft-clip limiter pass for lush analog headroom
  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    left[i] = Math.tanh(left[i] * 1.15) * 0.88;
    right[i] = Math.tanh(right[i] * 1.15) * 0.88;
  }

  const tempWav = path.join(OUT_DIR, '_bgm_temp.wav');
  writeStereoWav(tempWav, left, right);
  execFileSync(
    FFMPEG_BIN,
    ['-y', '-i', tempWav, '-codec:a', 'libmp3lame', '-b:a', '256k', bgmMp3Out],
    { stdio: 'inherit' }
  );
  fs.unlinkSync(tempWav);
  console.log('Generated:', bgmMp3Out);
}

function generateSfxMix() {
  console.log('Synthesizing 3 crisp UI SFX into sfx_mix.wav...');
  const left = new Float32Array(TOTAL_SAMPLES);
  const right = new Float32Array(TOTAL_SAMPLES);
  const rand = prng(99117);

  // 1. 4.30s (frame 129): Soft digital shimmer / whoosh as ASCII brand logo locks in
  {
    const startIdx = Math.floor(4.30 * SAMPLE_RATE);
    const len = Math.floor(0.90 * SAMPLE_RATE);
    const chordFreqs = [698.46, 880.0, 1046.5, 1318.51]; // F5, A5, C6, E6
    let lp = 0;
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const airEnv = Math.sin(Math.min(1, dt / 0.35) * (Math.PI / 2)) * Math.exp(-Math.max(0, dt - 0.12) * 5.2);
      const rawNoise = rand() * 2 - 1;
      lp += (0.04 + Math.min(0.45, dt * 1.1)) * (rawNoise - lp);
      const whoosh = lp * airEnv * 0.28;

      let shimmer = 0;
      for (let k = 0; k < chordFreqs.length; k++) {
        const f = chordFreqs[k];
        shimmer += Math.sin(2 * Math.PI * f * dt) * Math.exp(-dt * (3.2 + k * 0.7));
      }
      shimmer *= Math.min(1, dt / 0.04) * 0.09;

      left[idx] += whoosh * 0.9 + shimmer * 1.05;
      right[idx] += whoosh * 1.1 + shimmer * 0.95;
    }
  }

  // 2. 21.10s (frame 633): Clean pop SFX when BRAND appears in comment bubble
  {
    const startIdx = Math.floor(21.10 * SAMPLE_RATE);
    const len = Math.floor(0.22 * SAMPLE_RATE);
    let phase = 0;
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      const freq = 340 + 780 * Math.min(1, dt / 0.045);
      phase += (2 * Math.PI * freq) / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.004) * Math.exp(-dt * 24);
      const pop = (Math.sin(phase) + 0.35 * Math.sin(phase * 2.1)) * env * 0.42;
      left[idx] += pop;
      right[idx] += pop;
    }
  }

  // 3. 23.55s (frame 707): Tactile click/chime when + follow snaps to following
  {
    const startIdx = Math.floor(23.55 * SAMPLE_RATE);
    const len = Math.floor(0.55 * SAMPLE_RATE);
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const dt = j / SAMPLE_RATE;
      // Tactile micro-click at t=0
      const click =
        dt < 0.025
          ? Math.sin(2 * Math.PI * 1900 * dt) * Math.exp(-dt * 180) * 0.45
          : 0;
      // Bright two-note emerald confirmation chime: C6 (0ms) -> F6 (55ms)
      const note1 =
        Math.sin(2 * Math.PI * 1046.5 * dt) * Math.min(1, dt / 0.005) * Math.exp(-dt * 11) * 0.18;
      const dt2 = dt - 0.055;
      const note2 =
        dt2 > 0
          ? (Math.sin(2 * Math.PI * 1396.91 * dt2) + 0.25 * Math.sin(2 * Math.PI * 2793.82 * dt2)) *
            Math.min(1, dt2 / 0.005) *
            Math.exp(-dt2 * 7.5) *
            0.22
          : 0;

      left[idx] += click + note1 * 1.05 + note2 * 0.95;
      right[idx] += click + note1 * 0.95 + note2 * 1.05;
    }
  }

  const sfxOut = path.join(OUT_DIR, 'sfx_mix.wav');
  writeStereoWav(sfxOut, left, right);
  console.log('Generated:', sfxOut);
}

generateBgm();
generateSfxMix();
