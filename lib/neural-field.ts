export const nodes = Array.from({ length: 800 }, (_, index) => {
  const y = 1 - 2 * (index + .5) / 800;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  const ripple = 1 + .065 * Math.sin(index * 2.91);
  return [Math.cos(angle) * radius * ripple, y * ripple, Math.sin(angle) * radius * ripple];
});

export const edges: [number, number][] = [];
for (let a = 0; a < nodes.length; a++) {
  for (const step of [13, 21, 34, 55]) {
    const b = a + step;
    if (b >= nodes.length) continue;
    const distance = Math.hypot(...nodes[a].map((value, axis) => value - nodes[b][axis]));
    if (distance < .21 && (a * 19 + b * 7) % 9 < 5) edges.push([a, b]);
  }
}
