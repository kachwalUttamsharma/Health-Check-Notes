import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppLayout({ children }) {
  return (
    <div className="site-shell">
      <Header />
      <div className="main-layout">
        <Sidebar />
        <div className="main-panel">{children}</div>
      </div>
      <footer className="site-footer">WellnessLab · Practical tools for informed health decisions</footer>
    </div>
  );
}
