export function calculateCalorieTarget(tdee, deficit) {
  return { maintenance: Math.round(tdee), target: Math.round(tdee - deficit), deficit: Math.round(deficit) };
}
