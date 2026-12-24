import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark">+</span>
        <span>Wellness<span className="brand-light">Lab</span></span>
      </Link>
      <nav className="top-nav">
        <Link to="/">Home</Link>
        <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noreferrer">Health resources ↗</a>
      </nav>
    </header>
  );
}
