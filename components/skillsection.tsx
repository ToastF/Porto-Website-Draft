export default function SkillsSection() {
  const skills = [
    { name: 'JavaScript', icon: 'bx bxl-javascript' },
    { name: 'TypeScript', icon: 'bx bxl-typescript' },
    { name: 'React', icon: 'bx bxl-react' },
    { name: 'Next.js', icon: 'bx bxl-typescript' },
    { name: 'Bootstrap', icon: 'bx bxl-bootstrap' },
    { name: 'Node.js', icon: 'bx bxl-nodejs' },
    { name: 'Flutter', icon: 'bx bxl-flutter' },
    { name: 'Dart', icon: 'bx bxl-flutter' },
  ];

  return (
    <section id="skills" className="py-5" style={{ height: '60vh' }}>
      <div className="container text-center">
        <h2 className="mb-5 fade-in-up delay-1">Skills & Programming Languages</h2>
        <div className="row justify-content-center g-4 fade-in-up delay-2">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="col-6 col-md-3 col-lg-2 d-flex flex-column align-items-center"
            >
              <div
                className="p-3 rounded shadow-sm mb-2 d-flex align-items-center justify-content-center skill-box"
                style={{
                  backgroundColor: 'var(--color-bg-light)',
                  width: '80px',
                  height: '80px',
                  transition: 'transform 0.3s ease',
                }}
              >
                <i
                  className={`${skill.icon}`}
                  style={{ fontSize: '2rem', color: 'var(--color-accent)' }}
                ></i>
              </div>
              <span style={{ color: 'var(--color-text)', fontWeight: 600 }}>
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
