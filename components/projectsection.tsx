export default function ProjectsSection() {
  const projects = [
    { name: 'Convention Wishlist App', link: '#' },
    { name: 'Social Marketing App', link: '#' },
    { name: 'Banking Clone App', link: 'https://github.com/ToastF/VaultBank' },
  ];

  return (
    <section id="projects" className="py-5" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container text-center">
        <h2 className="mb-4 fade-in-up delay-1">Projects</h2>
        <div className="row justify-content-center">
            {projects.map((project, idx) => (
                <div key={idx} className="col-md-4 mb-4">
                <a
                    href={project.link}
                    target="_blank"
                    className="project-card fade-in-up delay-2 text-decoration-none"
                >
                    <h5>{project.name}</h5>
                </a>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
