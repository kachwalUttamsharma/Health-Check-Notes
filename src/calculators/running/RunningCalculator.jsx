import { useState } from "react";
import CalculatorPage from "../../components/common/CalculatorPage";
import InputField from "../../components/common/InputField";
import ResultCard from "../../components/common/ResultCard";
import { calculateRunning, formatPace } from "./runningUtils";

export default function RunningCalculator(){
  const [distance,setDistance]=useState("5"),[hours,setHours]=useState("0"),[minutes,setMinutes]=useState("30"),[seconds,setSeconds]=useState("0"),[result,setResult]=useState(null),[error,setError]=useState("");
  function submit(e){e.preventDefault();const d=Number(distance),h=Number(hours),m=Number(minutes),s=Number(seconds);if(!distance.trim()||!Number.isFinite(d)||d<=0||d>500||h<0||h>48||m<0||m>59||s<0||s>59||(h*3600+m*60+s)<=0){setError("Enter a positive distance and a valid time.");setResult(null);return;}setError("");setResult(calculateRunning({distanceKm:d,hours:h,minutes:m,seconds:s}));}
  return <CalculatorPage title="Running calculator" description="Calculate your average pace and speed from a distance and finish time.">
    <div className="calculator-columns"><form className="panel form-panel" onSubmit={submit}><div className="panel-heading"><span className="step-index">01</span><div><h2>Your run</h2><p>Enter distance and elapsed time.</p></div></div>
      <InputField id="run-distance" label="Distance" type="number" min="0.1" max="500" step="0.01" value={distance} onChange={e=>setDistance(e.target.value)} unit="km"/>
      <div className="time-grid"><InputField id="run-hours" label="Hours" type="number" min="0" max="48" value={hours} onChange={e=>setHours(e.target.value)}/><InputField id="run-minutes" label="Minutes" type="number" min="0" max="59" value={minutes} onChange={e=>setMinutes(e.target.value)}/><InputField id="run-seconds" label="Seconds" type="number" min="0" max="59" value={seconds} onChange={e=>setSeconds(e.target.value)}/></div>
      {error&&<div className="error-message">{error}</div>}<button className="button button-primary full-width">Calculate pace →</button>
    </form><section className="panel result-panel"><div className="panel-heading"><span className="step-index">02</span><div><h2>Your performance</h2><p>Average pace and speed.</p></div></div>
      {result?<><div className="bmi-result"><span className="result-overline">AVERAGE PACE</span><strong>{formatPace(result.paceSeconds)}</strong><p>minutes per kilometer</p></div><div className="result-grid"><ResultCard label="Average speed" value={`${result.speedKmh.toFixed(2)} km/h`}/><ResultCard label="Distance" value={`${distance} km`}/></div></>:<div className="empty-state"><div className="empty-symbol">⌁</div><h3>Your pace will appear here</h3><p>Enter a distance and finish time.</p></div>}
    </section></div>
  </CalculatorPage>;
}
