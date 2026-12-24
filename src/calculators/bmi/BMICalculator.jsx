import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { calculateBMI } from "./bmiUtils";

export default function BMICalculator() {
  const [sex, setSex] = useState("male");
  const [age, setAge] = useState("29");
  const [height, setHeight] = useState("180");
  const [weight, setWeight] = useState("80");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const a = Number(age), h = Number(height), w = Number(weight);
    if (!age.trim() || !height.trim() || !weight.trim() || !Number.isFinite(a) || !Number.isFinite(h) || !Number.isFinite(w) || a < 18 || a > 120 || h < 100 || h > 250 || w < 20 || w > 350) {
      setError("Enter an adult age (18–120), height (100–250 cm), and weight (20–350 kg).");
      setResult(null);
      return;
    }
    setError("");
    setResult({ ...calculateBMI(h, w), age: a, height: h, weight: w, sex });
  }

  function reset() {
    setSex("male"); setAge("29"); setHeight("180"); setWeight("80"); setResult(null); setError("");
  }

  return (
    <CalculatorPage title="BMI calculator" description="Understand your body mass index and explore a standard healthy weight range." note="BMI is a screening measure, not a diagnosis. It does not directly measure body fat or distinguish muscle from fat.">
      <div className="calculator-columns">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="panel-heading"><span className="step-index">01</span><div><h2>Your measurements</h2><p>Enter your basic details.</p></div></div>
          <div className="form-grid">
            <div className="form-field"><label htmlFor="sex">Sex</label><select id="sex" value={sex} onChange={e => setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></div>
            <InputField id="age" label="Age" type="number" min="18" max="120" value={age} onChange={e => setAge(e.target.value)} unit="years" />
            <InputField id="height" label="Height" type="number" min="100" max="250" step="0.1" value={height} onChange={e => setHeight(e.target.value)} unit="cm" />
            <InputField id="weight" label="Weight" type="number" min="20" max="350" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} unit="kg" />
          </div>
          <p className="field-note">Standard adult BMI categories are the same for men and women.</p>
          {error && <div className="error-message" role="alert">{error}</div>}
          <button className="button button-primary full-width" type="submit">Calculate BMI <span>→</span></button>
          <button className="text-button" type="button" onClick={reset}>Reset values</button>
        </form>
        <section className="panel result-panel">
          <div className="panel-heading"><span className="step-index">02</span><div><h2>Your results</h2><p>Your BMI analysis.</p></div></div>
          {!result ? <div className="empty-state"><div className="empty-symbol">◉</div><h3>Your result will appear here</h3><p>Enter your measurements and calculate your BMI.</p></div> : <>
            <div className="bmi-result"><span className="result-overline">YOUR BODY MASS INDEX</span><strong>{result.bmi.toFixed(1)}</strong><span className={`category-pill ${result.category.color}`}>{result.category.label}</span><p>{result.category.description}</p></div>
            <div className="result-grid">
              <ResultCard label="Healthy weight range" value={`${result.healthyMin.toFixed(1)}–${result.healthyMax.toFixed(1)} kg`} />
              <ResultCard label="Current weight" value={`${result.weight} kg`} />
            </div>
            <div className="profile-line">Profile: {result.sex} · {result.age} years · {result.height} cm · {result.weight} kg</div>
          </>}
        </section>
      </div>
    </CalculatorPage>
  );
}
