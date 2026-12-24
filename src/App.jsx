import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Home from "./pages/Home";
import BMICalculator from "./calculators/bmi/BMICalculator";
import BMRCalculator from "./calculators/bmr/BMRCalculator";
import TDEECalculator from "./calculators/tdee/TDEECalculator";
import ProteinCalculator from "./calculators/protein/ProteinCalculator";
import CalorieCalculator from "./calculators/calories/CalorieCalculator";
import RunningCalculator from "./calculators/running/RunningCalculator";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculators/bmi" element={<BMICalculator />} />
          <Route path="/calculators/bmr" element={<BMRCalculator />} />
          <Route path="/calculators/tdee" element={<TDEECalculator />} />
          <Route path="/calculators/protein" element={<ProteinCalculator />} />
          <Route path="/calculators/calories" element={<CalorieCalculator />} />
          <Route path="/calculators/running" element={<RunningCalculator />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
