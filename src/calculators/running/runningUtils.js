export function calculateRunning({ distanceKm, hours, minutes, seconds }) {
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const paceSeconds = totalSeconds / distanceKm;
  return { totalSeconds, paceSeconds, speedKmh: distanceKm / (totalSeconds / 3600) };
}
export function formatPace(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")} /km`;
}
