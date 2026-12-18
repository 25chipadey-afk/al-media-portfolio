const { execFileSync: run } = require("node:child_process");
const ff = (...a) =>
  run("ffmpeg", ["-loglevel", "error", "-y", ...a], { stdio: "inherit" });
const source = (i) =>
  "edits/" + (i === 3 ? "john" : i === 13 ? "river" : "v" + i) + ".mp4";
const orient = (i) => ([0, 1, 6, 9, 11].includes(i) ? "transpose=cclock," : "");
const shots = [
  [13, 14.65, 60],
  [16, 12.2, 30],
  [1, 7.7, 30],
  [16, 20.35, 30],
  [3, 27.9, 30],
  [0, 28.6, 30],
  [14, 1.9, 30],
  [13, 18.25, 60],
  [6, 5.4, 30],
  [7, 1.0, 30],
  [14, 7.1, 30],
  [14, 12.9, 30],
  [13, 22.2, 60],
  [8, 6.2, 30],
  [5, 4.1, 30],
  [5, 9.8, 60],
  [3, 29.5, 60],
  [13, 25.35, 60],
];
const input = [],
  filters = [];
shots.forEach(([i, t, n], j) => {
  input.push(
    "-threads",
    "2",
    "-ss",
    String(t),
    "-t",
    String(n / 24 + 0.25),
    "-i",
    source(i),
  );
  filters.push(
    "[" +
      j +
      ":v]" +
      orient(i) +
      "fps=24,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,format=yuv420p,trim=end_frame=" +
      n +
      ",setpts=PTS-STARTPTS[s" +
      j +
      "]",
  );
});
const title =
  "drawtext=fontfile='C\\:/Windows/Fonts/georgia.ttf':text='A L   M E D I A':fontcolor=white:fontsize=76:x=(w-tw)/2:y=(h-th)/2-20:alpha='clip((t-27.55)*2,0,1)*clip((30-t)*2,0,1)'";
filters.push(
  shots.map((_, j) => "[s" + j + "]").join("") +
    "concat=n=" +
    shots.length +
    ":v=1:a=0,drawbox=y=0:w=iw:h=65:color=black:t=fill,drawbox=y=ih-65:w=iw:h=65:color=black:t=fill,fade=in:d=0.65,fade=out:st=27.5:d=1.6," +
    title +
    "[out]",
);
ff(
  ...input,
  "-i",
  "edits/score.wav",
  "-filter_complex_threads",
  "3",
  "-filter_complex",
  filters.join(";"),
  "-map",
  "[out]",
  "-map",
  shots.length + ":a",
  "-c:v",
  "libx264",
  "-preset",
  "veryfast",
  "-crf",
  "19",
  "-threads",
  "5",
  "-c:a",
  "aac",
  "-b:a",
  "192k",
  "-movflags",
  "+faststart",
  "site/assets/showreel.mp4",
);
