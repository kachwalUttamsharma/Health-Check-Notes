import { calculateBMR } from "../bmr/bmrUtils";
export const ACTIVITY_LEVELS = [
  { value: "1.2", label: "Sedentary", description: "Little or no structured exercise" },
  { value: "1.375", label: "Lightly active", description: "Light exercise 1–3 days/week" },
  { value: "1.55", label: "Moderately active", description: "Moderate exercise 3–5 days/week" },
  { value: "1.725", label: "Very active", description: "Hard exercise 6–7 days/week" },
  { value: "1.9", label: "Extra active", description: "Very hard training or physical job" },
];
export function calculateTDEE(profile) {
  const bmr = calculateBMR(profile);
  return { bmr, tdee: bmr * Number(profile.activity) };
}
