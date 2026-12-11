/**
 * Tạo file âm thanh mẫu nhẹ nhàng (WAV) lưu tại public/media/gioi-thieu-kidskill.wav
 * để minh họa tính năng phát âm thanh miễn phí 100% không cần dịch vụ ngoài.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'public', 'media');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'gioi-thieu-kidskill.wav');

const sampleRate = 22050;
const durationSeconds = 8;
const numSamples = sampleRate * durationSeconds;
const buffer = Buffer.alloc(44 + numSamples * 2);

// WAV Header (PCM 16-bit mono)
buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + numSamples * 2, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(numSamples * 2, 40);

// Giai điệu vui tươi nhẹ nhàng (C major pentatonic arpeggio)
const notes = [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25, 523.25];
const noteLen = durationSeconds / notes.length;

for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  const noteIdx = Math.min(Math.floor(t / noteLen), notes.length - 1);
  const localT = t - noteIdx * noteLen;
  const freq = notes[noteIdx];

  // Soft piano-like envelope
  const attack = Math.min(1, localT / 0.03);
  const decay = Math.exp(-localT * 3.8);
  const masterFade = t > durationSeconds - 0.8 ? (durationSeconds - t) / 0.8 : 1;

  const wave =
    0.55 * Math.sin(2 * Math.PI * freq * t) +
    0.25 * Math.sin(2 * Math.PI * freq * 2 * t) +
    0.12 * Math.sin(2 * Math.PI * (freq * 0.5) * t);

  const sample = Math.max(-1, Math.min(1, wave * attack * decay * masterFade * 0.35));
  buffer.writeInt16LE(Math.round(sample * 32767), 44 + i * 2);
}

fs.writeFileSync(outFile, buffer);
console.log(`✓ Created sample audio: ${outFile} (${Math.round(buffer.length / 1024)} KB)`);
