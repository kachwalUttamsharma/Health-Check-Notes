import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { calculateProtein } from "./proteinUtils";

export default function ProteinCalculator(){
  const [weight,setWeight]=useState("80"),[goal,setGoal]=useState("active"),[result,setResult]=useState(null),[error,setError]=useState("");
  function submit(e){e.preventDefault();const w=Number(weight);if(!weight.trim()||!Number.isFinite(w)||w<20||w>350){setError("Enter a weight between 20 and 350 kg.");setResult(null);return;}setError("");setResult(calculateProtein(w,goal));}
  return <CalculatorPage title="Protein calculator" description="Estimate a daily protein range based on your body weight and activity goal." note="Protein needs vary with health status, age, training, and medical conditions. People with kidney disease or other relevant conditions should seek individualized clinical advice.">
    <div className="calculator-columns"><form className="panel form-panel" onSubmit={submit}><div className="panel-heading"><span className="step-index">01</span><div><h2>Your goal</h2><p>Choose the description that best fits you.</p></div></div>
      <InputField id="protein-weight" label="Body weight" type="number" min="20" max="350" step="0.1" value={weight} onChange={e=>setWeight(e.target.value)} unit="kg"/>
      <div className="form-field activity-field"><label htmlFor="protein-goal">Activity and goal</label><select id="protein-goal" value={goal} onChange={e=>setGoal(e.target.value)}><option value="general">General health</option><option value="active">Regularly active</option><option value="muscle">Muscle gain / intensive training</option></select></div>
      {error&&<div className="error-message">{error}</div>}<button className="button button-primary full-width">Calculate protein needs →</button>
    </form><section className="panel result-panel"><div className="panel-heading"><span className="step-index">02</span><div><h2>Your daily range</h2><p>Estimated grams of protein per day.</p></div></div>
      {result?<><div className="bmi-result"><span className="result-overline">DAILY PROTEIN TARGET</span><strong>{result.low}–{result.high}</strong><p>grams per day</p></div><div className="result-grid"><ResultCard label="Lower estimate" value={`${result.low} g`} detail={`${result.lowFactor} g per kg`}/><ResultCard label="Upper estimate" value={`${result.high} g`} detail={`${result.highFactor} g per kg`}/></div></>:<div className="empty-state"><div className="empty-symbol">⌁</div><h3>Your range will appear here</h3><p>Enter your weight and select a goal.</p></div>}
    </section></div>
  </CalculatorPage>;
}
