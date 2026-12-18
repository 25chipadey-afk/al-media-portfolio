// Coordinates are relative to the upper-body crop of the original 1672 x 941 poster.
function drawFabric(ctx, t) {
  const sin = Math.sin,
    cos = Math.cos;
  const breeze =
    0.74 * sin(1.52 * t) + 0.19 * sin(2.46 * t + 0.8) + 0.07 * sin(3.1 * t);
  // Pin the lapels at the collar and let the two open edges catch the gust in sequence.
  for (const side of [-1, 1]) {
    const ripple = 10 * breeze + 4 * sin(2.55 * t - side);
    const left = side < 0;
    ctx.save();
    ctx.translate(left ? 322 : 444, 427);
    if (left) ctx.scale(-1, 1);
    const edge = new Path2D();
    edge.moveTo(0, 0);
    edge.bezierCurveTo(-3, 99, -13 + ripple, 142, 2 + ripple * 0.75, 215);
    edge.bezierCurveTo(5 + ripple, 277, 21 + ripple, 337, 60 + ripple, 366);
    edge.lineTo(83, 362);
    edge.bezierCurveTo(28, 252, 14, 85, 0, 0);
    const fold = ctx.createLinearGradient(0, 0, 0, 366);
    fold.addColorStop(0, "rgba(17,12,11,0)");
    fold.addColorStop(0.43, "rgba(25,18,17,.75)");
    fold.addColorStop(0.72, "rgba(13,10,9,.78)");
    fold.addColorStop(1, "rgba(16,9,6,0)");
    ctx.fillStyle = fold;
    ctx.fill(edge);
    ctx.clip(edge);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(235,151,85," + (0.07 + 0.035 * breeze) + ")";
    ctx.stroke(edge);
    ctx.restore();

    // Cloth anchored just under the pocket. The lower seam trails the lapel.
    const flutter =
      0.72 * sin(1.52 * t - 0.74 - side * 0.23) + 0.28 * sin(2.46 * t - 1.1);
    const lift = (1 + flutter) / 2;
    ctx.save();
    ctx.translate(left ? 191 : 556, 895);
    ctx.scale(side, 1);
    const reach = left ? 32 + 10 * (1 - lift) : 46 + 24 * lift;
    const hem = new Path2D();
    hem.moveTo(1, 1);
    hem.bezierCurveTo(14, 14, 24, 6, left ? 26 : 30, 9);
    hem.quadraticCurveTo(31, 36, reach, 61 - 13 * lift);
    hem.quadraticCurveTo(reach * 0.5, 70 - 5 * lift, 0, 68);
    hem.quadraticCurveTo(-3, 41, 1, 1);
    const lining = ctx.createLinearGradient(0, 0, reach, 0);
    lining.addColorStop(0, "#100908");
    lining.addColorStop(0.48 + 0.12 * flutter, "#27130e");
    lining.addColorStop(0.9, "#421c0b");
    lining.addColorStop(1, "#ef8932");
    ctx.fillStyle = lining;
    ctx.fill(hem);
    ctx.restore();
  }
  // Integrate constant-length sections from the knot. Gusts travel toward the tip.
  let x = 383,
    y = 468;
  const upper = [],
    lower = [],
    light = [];
  const gust = 0.87 + 0.13 * sin(0.92 * t);
  for (let j = 0; j <= 96; j++) {
    const u = j / 96,
      phase = 6.5 * u - 1.86 * t;
    const fall = 1.52 - 0.64 * (1 - Math.exp(-u * 5)) + 0.28 * u ** 3;
    const angle =
      fall +
      gust * (0.155 * sin(phase) + 0.035 * sin(phase * 1.65 + 0.3)) * u +
      0.08 * breeze * (1 - Math.exp(-u * 6));
    const twist = 0.38 * sin(phase + 0.58) * u ** 0.55 + 0.07 * cos(phase * 2);
    const width = (10 + 18 * u) * cos(twist) * Math.min(1, (1 - u) * 13);
    const skew = angle;
    const dx = sin(skew) * width,
      dy = cos(skew) * width;
    upper.push([x + dx, y - dy]);
    lower.push([x - dx, y + dy]);
    light.push(0.5 + 0.5 * sin(phase + 0.48 + twist * 0.7));
    x += 3.55 * cos(angle);
    y += 3.55 * sin(angle);
  }
  const points = upper.concat(lower.slice().reverse());
  const fabric = new Path2D();
  for (const [a, b] of points) fabric.lineTo(a, b);
  fabric.closePath();
  ctx.save();
  ctx.shadowColor = "#210c0590";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 9;
  ctx.fillStyle = "#170f0e";
  ctx.fill(fabric);
  ctx.restore();
  ctx.save();
  ctx.clip(fabric);
  for (let i = 0; i < 96; i++) {
    const [a, b] = upper[i],
      [c, d] = lower[i],
      f = light[i],
      u = i / 96;
    const grad = ctx.createLinearGradient(a, b, c, d);
    const glint = f ** 3 * u;
    grad.addColorStop(
      0,
      "rgb(" + (72 + 130 * glint) + "," + (43 + 62 * glint) + ",23)",
    );
    grad.addColorStop(
      0.08,
      "rgb(" + (18 + 43 * f) + "," + (12 + 29 * f) + "," + (11 + 22 * f) + ")",
    );
    grad.addColorStop(
      0.28 + 0.36 * f,
      "rgb(" +
        (24 + 100 * glint) +
        "," +
        (17 + 39 * glint) +
        "," +
        (15 + 9 * glint) +
        ")",
    );
    grad.addColorStop(
      0.86,
      "rgb(" +
        (14 + 24 * (1 - f)) +
        "," +
        (9 + 15 * (1 - f)) +
        "," +
        (8 + 13 * (1 - f)) +
        ")",
    );
    grad.addColorStop(1, "#140907");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(a - 0.5, b - 1);
    ctx.lineTo(upper[i + 1][0] + 0.5, upper[i + 1][1] + 1);
    ctx.lineTo(lower[i + 1][0] + 0.5, lower[i + 1][1] + 1);
    ctx.lineTo(c - 0.5, d - 1);
    ctx.fill();
  }
  // A narrow reflected highlight follows the changing tangent along the silk.
  const sheen = ctx.createLinearGradient(383, 468, 545, 765);
  for (let k = 0; k <= 40; k++) {
    const v = k / 40;
    const amount = Math.pow(0.5 + 0.5 * cos(11 * v - 1.86 * t), 6);
    sheen.addColorStop(v, "rgba(255,188,118," + 0.075 * amount + ")");
  }
  ctx.fillStyle = sheen;
  ctx.fill(fabric);
  ctx.restore();
}
