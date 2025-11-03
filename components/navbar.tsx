'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'scrolled navbar-small' : 'navbar-large'}`}>
      <div className="container">
        <Link href="/" className="navbar-brand">Frederick A.J</Link>
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link href="#home" className="nav-link">Home</Link></li>
            <li className="nav-item"><Link href="#skills" className="nav-link">Skills</Link></li>
            <li className="nav-item"><Link href="#projects" className="nav-link">Projects</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
