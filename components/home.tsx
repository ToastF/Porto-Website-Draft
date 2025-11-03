'use client';

import { useEffect, useState } from 'react';

export default function HomeSection() {
  const roles = [
    { title: 'Frontend Developer', logos: ['bx bxl-javascript', 'bx bxl-react'] },
    { title: 'Backend Developer', logos: ['bx bxl-nodejs', 'bx bxl-javascript'] },
    { title: 'Flutter Developer', logos: ['bx bxl-flutter'] },
  ];

  const [currentRole, setCurrentRole] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let charIndex = typedText.length;
    const fullText = roles[currentRole].title;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayAfterFullText = 1000;

    const handleTyping = () => {
      if (!isDeleting) {
        if (charIndex < fullText.length) {
          setTypedText(fullText.slice(0, charIndex + 1));
        } else {
          setTimeout(() => setIsDeleting(true), delayAfterFullText);
        }
      } else {
        if (charIndex > 0) {
          setTypedText(fullText.slice(0, charIndex - 1));
        } else {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const interval = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(interval);
  }, [typedText, isDeleting, currentRole, roles]);

  return (
    <section
      id="home"
      className="hero-illustration-section d-flex align-items-center"
      style={{ color: 'var(--color-text)', height: '100vh', backgroundColor: 'var(--color-primary)' }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left: Logos */}
          <div className="col-md-5 d-flex flex-wrap justify-content-center justify-content-md-start gap-3 mb-4 mb-md-0">
            {roles[currentRole].logos.map((icon, idx) => (
              <div
                key={idx}
                className="p-4 rounded shadow-sm d-flex align-items-center justify-content-center skill-box"
                style={{
                  backgroundColor: 'var(--color-bg-light)',
                  width: '100px',
                  height: '100px',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  animation: 'float 3s ease-in-out infinite',
                }}
              >
                <i className={`${icon}`} style={{ fontSize: '2.5rem', color: 'var(--color-accent)' }}></i>
              </div>
            ))}
          </div>

          {/* Right: Name + Typing */}
          <div className="col-md-7 text-center text-md-start">
            <h1 className="display-4 fade-in-up delay-1">Hi, I'm Fred</h1>
            <h2 className="lead fade-in-up delay-2">
              <span className="typing-text">{typedText}</span>
              <span className="cursor">|</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
