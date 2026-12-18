
import { useState } from "react";
import "./App.css";

const getBMICategory = (bmi) => {
  if (bmi < 18.5) {
    return {
      label: "Underweight",
      description: "Your weight is below the recommended range.",
      color: "blue",
      min: 0,
      max: 18.5,
    };
  }

  if (bmi < 25) {
    return {
      label: "Healthy Weight",
      description: "Your BMI is within the healthy range.",
      color: "green",
      min: 18.5,
      max: 25,
    };
  }

  if (bmi < 30) {
    return {
      label: "Overweight",
      description: "Your BMI is above the healthy range.",
      color: "orange",
      min: 25,
      max: 30,
    };
  }

  return {
    label: "Obesity",
    description: "Your BMI is in the obesity range.",
    color: "red",
    min: 30,
    max: Infinity,
  };
};

function InputField({ label, id, value, onChange, unit, ...props }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>

      <div className="input-wrapper">
        <input
          id={id}
          value={value}
          onChange={onChange}
          {...props}
        />
        {unit && <span className="input-unit">{unit}</span>}
      </div>
    </div>
  );
}

function PersonalInformation({
  sex,
  setSex,
  age,
  setAge,
  height,
  setHeight,
  weight,
  setWeight,
}) {
  return (
    <section className="card">
      <div className="section-heading">
        <span className="section-number">01</span>
        <div>
          <h2>Personal Information</h2>
          <p>Enter your basic details and measurements.</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="sex">Sex</label>
          <select
            id="sex"
            value={sex}
            onChange={(event) => setSex(event.target.value)}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <InputField
          id="age"
          label="Age"
          type="number"
          min="18"
          max="120"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          unit="Years"
        />

        <InputField
          id="height"
          label="Height"
          type="number"
          min="100"
          max="250"
          step="0.1"
          value={height}
          onChange={(event) => setHeight(event.target.value)}
          unit="cm"
        />

        <InputField
          id="weight"
          label="Weight"
          type="number"
          min="20"
          max="350"
          step="0.1"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          unit="kg"
        />
      </div>

      <p className="field-note">
        Sex and age are recorded as profile information. Standard adult
        BMI calculation and category thresholds are the same for men
        and women.
      </p>
    </section>
  );
}

function BMIResults({ result }) {
  if (!result) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📊</div>
        <h3>Your results will appear here</h3>
        <p>
          Enter your measurements above and calculate your BMI
          to see your results.
        </p>
      </div>
    );
  }

  const { bmi, category, healthyMin, healthyMax, weight, height, age, sex } =
    result;

  return (
    <div className="results-content">
      <div className="result-main">
        <p className="result-label">YOUR BODY MASS INDEX</p>

        <div className="bmi-number">{bmi.toFixed(1)}</div>

        <span className={`category-badge ${category.color}`}>
          {category.label}
        </span>

        <p className="result-description">{category.description}</p>
      </div>

      <div className="result-details">
        <div className="detail-box">
          <p>Healthy weight range</p>
          <strong>
            {healthyMin.toFixed(1)} – {healthyMax.toFixed(1)} kg
          </strong>
        </div>

        <div className="detail-box">
          <p>Current weight</p>
          <strong>{weight} kg</strong>
        </div>
      </div>

      <div className="bmi-scale">
        <h3>BMI Classification</h3>

        <div className="scale-bar">
          <span className="scale-blue" />
          <span className="scale-green" />
          <span className="scale-orange" />
          <span className="scale-red" />
        </div>

        <div className="scale-legend">
          <span>Underweight</span>
          <span>Healthy</span>
          <span>Overweight</span>
          <span>Obesity</span>
        </div>
      </div>

      <div className="profile-summary">
        <strong>Profile analyzed</strong>
        <p>
          {sex === "male" ? "Male" : "Female"} · {age} years · {height} cm ·{" "}
          {weight} kg
        </p>
      </div>
    </div>
  );
}

function App() {
  const [sex, setSex] = useState("male");
  const [age, setAge] = useState("29");
  const [height, setHeight] = useState("180");
  const [weight, setWeight] = useState("80");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = (event) => {
    event.preventDefault();

    const h = Number(height);
    const w = Number(weight);
    const a = Number(age);

    if (
      !age.trim() ||
      !height.trim() ||
      !weight.trim() ||
      !Number.isFinite(a) ||
      !Number.isFinite(h) ||
      !Number.isFinite(w) ||
      a < 18 ||
      a > 120 ||
      h < 100 ||
      h > 250 ||
      w < 20 ||
      w > 350
    ) {
      setError("Please enter valid measurements and an adult age.");
      setResult(null);
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / heightInMeters ** 2;

    setError("");

    setResult({
      bmi,
      category: getBMICategory(bmi),
      healthyMin: 18.5 * heightInMeters ** 2,
      healthyMax: 24.9 * heightInMeters ** 2,
      age: a,
      sex,
      height: h,
      weight: w,
    });
  };

  const resetCalculator = () => {
    setSex("male");
    setAge("29");
    setHeight("180");
    setWeight("80");
    setResult(null);
    setError("");
  };

  return (
    <main className="app">
      <div className="container">
        <header className="header">
          <div className="logo">⚖</div>
          <span className="eyebrow">HEALTH & WELLNESS</span>
          <h1>BMI Calculator</h1>
          <p>
            Understand your body mass index and explore your
            healthy weight range.
          </p>
        </header>

        <form onSubmit={calculateBMI}>
          <PersonalInformation
            sex={sex}
            setSex={setSex}
            age={age}
            setAge={setAge}
            height={height}
            setHeight={setHeight}
            weight={weight}
            setWeight={setWeight}
          />

          {error && <div className="error-message">{error}</div>}

          <button className="primary-button" type="submit">
            Calculate My BMI →
          </button>

          <button
            className="reset-button"
            type="button"
            onClick={resetCalculator}
          >
            Reset all values
          </button>
        </form>

        <section className="card results-card">
          <div className="section-heading">
            <span className="section-number">02</span>
            <div>
              <h2>Your Results</h2>
              <p>Your BMI analysis and recommended weight range.</p>
            </div>
          </div>

          <BMIResults result={result} />
        </section>

        <footer className="disclaimer">
          BMI is a screening tool, not a medical diagnosis. It does not
          directly measure body fat or distinguish between muscle and fat.
          Consult a healthcare professional for a complete assessment.
        </footer>
      </div>
    </main>
  );
}

export default App;
