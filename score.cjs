// AL Media. 12 bars at 96 bpm. Render a stereo score to ffmpeg.
const rate = 48000,
  n = rate * 30,
  beat = 0.625,
  tau = 2 * Math.PI;
const tracks = [new Float32Array(n), new Float32Array(n)];
function note(at, key, level, kind, pan = 0) {
  const w = tau * 440 * 2 ** ((key - 69) / 12),
    pad = kind === "pad",
    drum = kind === "kick";
  const start = Math.round(at * rate),
    count = Math.min(n - start, rate * (drum ? 0.8 : pad ? 4.2 : 3.5));
  for (let j = 0; j < count; j++) {
    const t = j / rate,
      x = t * w;
    let v = drum
      ? Math.sin(310 * t + 13 * (1 - Math.exp(-38 * t))) * Math.exp(-t * 7)
      : pad
        ? Math.min(1, t * 2.4) *
          Math.min(1, (4.2 - t) / 1.9) *
          (0.6 * Math.sin(x + 0.18 * Math.sin(t * 4)) +
            0.27 * Math.sin(x * 1.004) +
            0.13 * Math.sin(x * 2.001))
        : (1 - Math.exp(-t * 120)) *
          (Math.sin(x) * Math.exp(-1.65 * t) +
            0.42 * Math.sin(x * 2.001) * Math.exp(-3 * t) +
            0.17 * Math.sin(x * 3.014) * Math.exp(-4 * t));
    tracks[0][start + j] += v * level * (1 - pan);
    tracks[1][start + j] += v * level * (1 + pan);
  }
}
const chords = [
  [50, 57, 61, 66],
  [45, 52, 59, 64],
  [47, 54, 57, 62],
  [43, 50, 57, 59],
  [50, 57, 62, 66],
  [45, 52, 59, 61],
  [47, 54, 62, 66],
  [43, 50, 59, 62],
  [40, 47, 55, 62],
  [45, 52, 57, 64],
  [43, 50, 57, 59],
  [38, 50, 57, 66],
];
const melody = [78, 76, 74, 71, 74, 76, 81, 78, 79, 76, 74, 74];
chords.forEach((c, i) => {
  const t = i * 2.5;
  c.forEach((k, j) => note(t, k, 0.079, "pad", (j - 1.5) * 0.18));
  note(t, c[0] - 12, 0.16, "keys");
  note(t, melody[i], 0.108, "keys", 0.12);
  if (i < 11) {
    [1, 2, 3].forEach((j) =>
      note(t + j * beat, c[j] + 12, 0.064, "keys", j === 2 ? 0.27 : -0.22),
    );
    if (i >= 3 && i < 10)
      for (let j of [1.5, 2.5, 3.5])
        note(t + j * beat, c[2] + 12, 0.037, "keys", 0.3);
  }
  if (i > 1) note(t, 0, 0.24, "kick");
  if (i >= 4 && i < 10) note(t + 2 * beat, 0, 0.15, "kick");
});
const pcm = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++)
  for (let ch = 0; ch < 2; ch++) {
    const a = tracks[ch];
    for (const delay of [3641, 7193, 14999])
      if (i > delay) a[i] += 0.145 * tracks[1 - ch][i - delay];
    pcm.writeInt16LE(
      Math.round(
        31000 * Math.tanh(a[i] * 1.48) * Math.min(1, (n - i) / rate / 1.3),
      ),
      i * 4 + ch * 2,
    );
  }
process.stdout.write(pcm);
