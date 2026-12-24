export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", description: "Your BMI is below the standard healthy range.", color: "blue" };
  if (bmi < 25) return { label: "Healthy weight", description: "Your BMI is within the standard healthy range.", color: "green" };
  if (bmi < 30) return { label: "Overweight", description: "Your BMI is above the standard healthy range.", color: "orange" };
  return { label: "Obesity", description: "Your BMI is in the obesity range.", color: "red" };
}
export function calculateBMI(heightCm, weightKg) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM ** 2);
  return { bmi, healthyMin: 18.5 * heightM ** 2, healthyMax: 24.9 * heightM ** 2, category: getBMICategory(bmi) };
}
