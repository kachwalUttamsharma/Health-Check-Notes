export function calculateProtein(weightKg, goal) {
  const ranges = { general: [0.8, 1.2], active: [1.2, 1.6], muscle: [1.6, 2.2] };
  const [low, high] = ranges[goal];
  return { low: Math.round(weightKg * low), high: Math.round(weightKg * high), lowFactor: low, highFactor: high };
}
