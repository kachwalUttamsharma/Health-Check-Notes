import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { ACTIVITY_LEVELS, calculateTDEE } from "./tdeeUtils";

export default function TDEECalculator() {
  const [sex,setSex]=useState("male"),[age,setAge]=useState("29"),[height,setHeight]=useState("180"),[weight,setWeight]=useState("80"),[activity,setActivity]=useState("1.55");
  const [result,setResult]=useState(null),[error,setError]=useState("");
  function submit(e){e.preventDefault();const a=Number(age),h=Number(height),w=Number(weight);if(!age.trim()||!height.trim()||!weight.trim()||a<18||a>120||h<100||h>250||w<20||w>350){setError("Check your age, height, and weight values.");setResult(null);return;}setError("");setResult(calculateTDEE({sex,age:a,heightCm:h,weightKg:w,activity}));}
  return <CalculatorPage title="TDEE calculator" description="Estimate how many calories you burn in a typical day, including activity." note="Activity multipliers are broad estimates. Your actual energy needs can differ; compare the estimate with weight trends over several weeks.">
    <div className="calculator-columns">
      <form className="panel form-panel" onSubmit={submit}><div className="panel-heading"><span className="step-index">01</span><div><h2>Your profile</h2><p>Include your typical activity level.</p></div></div>
        <div className="form-grid">
          <div className="form-field"><label htmlFor="tdee-sex">Sex</label><select id="tdee-sex" value={sex} onChange={e=>setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></div>
          <InputField id="tdee-age" label="Age" type="number" value={age} onChange={e=>setAge(e.target.value)} unit="years"/>
          <InputField id="tdee-height" label="Height" type="number" value={height} onChange={e=>setHeight(e.target.value)} unit="cm"/>
          <InputField id="tdee-weight" label="Weight" type="number" value={weight} onChange={e=>setWeight(e.target.value)} unit="kg"/>
        </div>
        <div className="form-field activity-field"><label htmlFor="activity">Activity level</label><select id="activity" value={activity} onChange={e=>setActivity(e.target.value)}>{ACTIVITY_LEVELS.map(x=><option key={x.value} value={x.value}>{x.label} — {x.description}</option>)}</select></div>
        {error&&<div className="error-message">{error}</div>}<button className="button button-primary full-width">Calculate TDEE →</button>
      </form>
      <section className="panel result-panel"><div className="panel-heading"><span className="step-index">02</span><div><h2>Your daily needs</h2><p>Estimated energy expenditure.</p></div></div>
        {result?<><div className="bmi-result"><span className="result-overline">ESTIMATED TDEE</span><strong>{Math.round(result.tdee).toLocaleString("en-US")}</strong><p>calories per day to maintain weight</p></div><div className="result-grid"><ResultCard label="BMR" value={`${Math.round(result.bmr).toLocaleString("en-US")} kcal`}/><ResultCard label="TDEE" value={`${Math.round(result.tdee).toLocaleString("en-US")} kcal`}/></div></>:<div className="empty-state"><div className="empty-symbol">◷</div><h3>Your estimate will appear here</h3><p>Complete your profile to estimate daily energy needs.</p></div>}
      </section>
    </div>
  </CalculatorPage>;
}
