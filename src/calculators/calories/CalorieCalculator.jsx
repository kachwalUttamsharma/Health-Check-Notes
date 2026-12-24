import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { calculateCalorieTarget } from "./calorieUtils";

export default function CalorieCalculator(){
  const [tdee,setTdee]=useState("2200"),[deficit,setDeficit]=useState("300"),[result,setResult]=useState(null),[error,setError]=useState("");
  function submit(e){e.preventDefault();const t=Number(tdee),d=Number(deficit);if(!tdee.trim()||!deficit.trim()||!Number.isFinite(t)||!Number.isFinite(d)||t<1000||t>7000||d<0||d>1000||t-d<1000){setError("Enter maintenance calories from 1,000–7,000 and a deficit from 0–1,000 that leaves at least 1,000 calories.");setResult(null);return;}setError("");setResult(calculateCalorieTarget(t,d));}
  return <CalculatorPage title="Calorie deficit planner" description="Explore a moderate calorie target using your estimated maintenance calories." note="This is a planning estimate, not a prescription. Avoid aggressive restriction. Individual minimum energy needs vary; seek a registered dietitian or clinician for personalized guidance.">
    <div className="calculator-columns"><form className="panel form-panel" onSubmit={submit}><div className="panel-heading"><span className="step-index">01</span><div><h2>Your calorie estimate</h2><p>Use your TDEE result as maintenance calories.</p></div></div>
      <InputField id="maintenance" label="Maintenance calories (TDEE)" type="number" min="1000" max="7000" value={tdee} onChange={e=>setTdee(e.target.value)} unit="kcal/day"/>
      <div className="form-field activity-field"><label htmlFor="deficit">Daily calorie deficit</label><select id="deficit" value={deficit} onChange={e=>setDeficit(e.target.value)}><option value="200">200 kcal — gentle</option><option value="300">300 kcal — moderate</option><option value="500">500 kcal — larger</option><option value="750">750 kcal — aggressive</option></select></div>
      {error&&<div className="error-message">{error}</div>}<button className="button button-primary full-width">Calculate target →</button>
    </form><section className="panel result-panel"><div className="panel-heading"><span className="step-index">02</span><div><h2>Your target</h2><p>Daily calorie planning estimate.</p></div></div>
      {result?<><div className="bmi-result"><span className="result-overline">DAILY CALORIE TARGET</span><strong>{result.target.toLocaleString("en-US")}</strong><p>kcal per day</p></div><div className="result-grid"><ResultCard label="Maintenance" value={`${result.maintenance.toLocaleString("en-US")} kcal`}/><ResultCard label="Daily deficit" value={`${result.deficit} kcal`}/></div></>:<div className="empty-state"><div className="empty-symbol">−</div><h3>Your target will appear here</h3><p>Enter your TDEE and choose a deficit.</p></div>}
    </section></div>
  </CalculatorPage>;
}
