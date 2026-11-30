import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Approach', href: '#approach' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Yokesh J Home">
          <svg
            className="brand-logo-svg"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M5 7L17 19L5 31V22.5L11.5 19L5 15.5V7Z" fill="#FFFFFF" />
            <path d="M18 7H31V13H24.5L18 19.5V7Z" fill="#FFFFFF" />
            <path d="M23.5 18.5L31 26V31H18L23.5 18.5Z" fill="#7DD3FC" />
          </svg>
          <span className="brand-label">Yokesh J</span>
        </a>

        <nav className={`nav-framed ${menuOpen ? 'open' : ''}`} aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-blue btn-sm" onClick={onOpenResume}>
            <FileText size={15} />
            <span>View Resume</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
