const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const times = {
  0: 2,
  1: 8,
  3: 30,
  5: 6,
  6: 6,
  7: 22,
  8: 7,
  9: 15,
  10: 6,
  11: 19,
  12: 4,
  13: 18.8,
  14: 13.4,
  15: 55,
  16: 20.5,
  17: 40,
  18: 6,
  19: 7.7,
  20: 18,
  21: 22,
  22: 7,
  23: 5,
  24: 1.3,
};
function still(i, t, name, op = "") {
  const input =
    "edits/" + (i === 3 ? "john" : i === 13 ? "river" : "v" + i) + ".mp4";
  const dest = "site/assets/" + name + ".jpg";
  const orientation = [0, 1, 6, 9, 11, 23].includes(i)
    ? "transpose=cclock,"
    : i === 12
      ? "crop=iw:606:0:657,"
      : "";
  execFileSync("ffmpeg", [
    "-loglevel",
    "error",
    "-y",
    "-ss",
    String(t),
    "-i",
    input,
    "-vf",
    orientation + op + "scale=1280:-2",
    "-frames:v",
    "1",
    "-q:v",
    "2",
    dest,
  ]);
  if (!fs.existsSync(dest)) throw Error(dest);
}
for (const id of Object.keys(times)) still(+id, times[id], "c" + id);
still(3, 27.7, "john1");
still(3, 18.9, "john2");
still(13, 16, "river1");
still(13, 23, "river2");
still(5, 10.8, "fire2");
still(16, 13, "detail");
still(15, 20, "bouquet");
still(15, 47, "ride");
still(19, 16, "lane");
still(17, 3, "palms");
still(18, 17, "entrance");
still(24, 11.5, "dance");
still(24, 3.7, "chair");
still(22, 18, "payal");
still(22, 28, "flowers");
still(7, 1, "friends");
still(6, 24, "yellow");
still(9, 29, "family");
still(10, 9, "quiet");
still(20, 25, "bike");
