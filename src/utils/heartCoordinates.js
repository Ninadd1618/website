/*
  Heart equation:
  x = 16 sin^3(t)
  y = 13 cos(t) - 5 cos(2t) - 2 cos(3t) - cos(4t)

  We normalize and scale coordinates.
*/

export function generateHeartCoordinates(count) {
  const points = [];

  for (let i = 0; i < count; i++) {
    const t = (Math.PI * 2 * i) / count;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    points.push({
      x: x * 22,
      y: -y * 22,
    });
  }

  return points;
}