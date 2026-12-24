import { Link } from "react-router-dom";

const calculators = [
  { number: "01", title: "BMI Calculator", text: "Understand your body mass index and healthy weight range.", path: "/calculators/bmi", tag: "Body composition" },
  { number: "02", title: "BMR Calculator", text: "Estimate the calories your body uses at rest.", path: "/calculators/bmr", tag: "Metabolism" },
  { number: "03", title: "TDEE Calculator", text: "Estimate your daily calorie needs based on activity.", path: "/calculators/tdee", tag: "Energy needs" },
  { number: "04", title: "Protein Calculator", text: "Get a practical daily protein intake estimate.", path: "/calculators/protein", tag: "Nutrition" },
  { number: "05", title: "Calorie Deficit", text: "Explore a measured calorie target for weight loss.", path: "/calculators/calories", tag: "Weight management" },
  { number: "06", title: "Running Calculator", text: "Calculate pace, speed, distance, and finish time.", path: "/calculators/running", tag: "Performance" },
];

export default function Home() {
  return (
    <main className="page-content home-page">
      <section className="hero">
        <span className="eyebrow">YOUR PERSONAL WELLNESS TOOLKIT</span>
        <h1>Make your health goals<br /><span>measurable.</span></h1>
        <p>Simple calculators to help you understand your body, nutrition, and activity. Start with a question, then make a more informed plan.</p>
        <Link className="button button-primary hero-button" to="/calculators/bmi">Explore BMI calculator <span>→</span></Link>
        <div className="hero-orbit"><div className="orbit-core">✳</div><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /></div>
      </section>
      <div className="section-title-row">
        <div><span className="eyebrow">TOOLS & ESTIMATES</span><h2>Explore calculators</h2></div>
        <span className="tool-count">06 TOOLS</span>
      </div>
      <section className="calculator-grid">
        {calculators.map((item) => (
          <Link className="calculator-tile" to={item.path} key={item.path}>
            <div className="tile-top"><span className="tile-number">{item.number}</span><span className="tile-arrow">↗</span></div>
            <span className="tile-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="tile-cta">Open calculator <span>→</span></span>
          </Link>
        ))}
      </section>
      <div className="home-disclaimer">These tools provide general estimates, not medical advice or a diagnosis.</div>
    </main>
  );
}
