import { useState } from "react";
import { Link } from "react-router-dom";
// @ts-ignore CSS side-effect imports are resolved by the bundler.
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Ideas", href: "/ideas" },
    { name: "Recycling", href: "/recycling" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Quiz", href: "/quiz" },
  ];

  return (
    <header className="eco-navbar">
      <Link to="/" className="eco-logo">
        <span>✿</span> EcoBloom
      </Link>

      <button
        className="eco-menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        ☰
      </button>

      <nav className={open ? "eco-links open" : "eco-links"}>
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
