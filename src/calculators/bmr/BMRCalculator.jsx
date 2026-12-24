import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { calculateBMR } from "./bmrUtils";

export default function BMRCalculator() {
  const [sex, setSex] = useState("male"), [age, setAge] = useState("29"), [height, setHeight] = useState("180"), [weight, setWeight] = useState("80");
  const [result, setResult] = useState(null), [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    const a=Number(age), h=Number(height), w=Number(weight);
    if (!age.trim() || !height.trim() || !weight.trim() || a<18 || a>120 || h<100 || h>250 || w<20 || w>350) { setError("Check your age, height, and weight values."); setResult(null); return; }
    setError(""); setResult(Math.round(calculateBMR({sex, age:a, heightCm:h, weightKg:w})));
  }
  return <CalculatorPage title="BMR calculator" description="Estimate your basal metabolic rate: the energy your body uses at rest.">
    <div className="calculator-columns">
      <form className="panel form-panel" onSubmit={submit}>
        <div className="panel-heading"><span className="step-index">01</span><div><h2>Your details</h2><p>Used by the Mifflin–St Jeor equation.</p></div></div>
        <div className="form-grid">
          <div className="form-field"><label htmlFor="bmr-sex">Sex</label><select id="bmr-sex" value={sex} onChange={e=>setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></div>
          <InputField id="bmr-age" label="Age" type="number" value={age} onChange={e=>setAge(e.target.value)} unit="years" />
          <InputField id="bmr-height" label="Height" type="number" value={height} onChange={e=>setHeight(e.target.value)} unit="cm" />
          <InputField id="bmr-weight" label="Weight" type="number" value={weight} onChange={e=>setWeight(e.target.value)} unit="kg" />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button className="button button-primary full-width">Calculate BMR →</button>
      </form>
      <section className="panel result-panel"><div className="panel-heading"><span className="step-index">02</span><div><h2>Your estimate</h2><p>Resting energy expenditure.</p></div></div>
        {result ? <><div className="bmi-result"><span className="result-overline">ESTIMATED BMR</span><strong>{result.toLocaleString("en-US")}</strong><p>calories per day at rest</p></div><ResultCard label="Daily resting energy" value={`${result.toLocaleString("en-US")} kcal`} detail="Estimate using Mifflin–St Jeor" /></> : <div className="empty-state"><div className="empty-symbol">◌</div><h3>Your estimate will appear here</h3><p>Enter your details to calculate your BMR.</p></div>}
      </section>
    </div>
  </CalculatorPage>;
}
