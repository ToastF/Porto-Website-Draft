export default function CTASection() {
  return (
    <section className="py-5 text-center" style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-bg-light)' }}>
      <div className="container">
        <h2 className="mb-4">Want to see my work?</h2>
        <p className="mb-4 lead">Check out my GitHub or connect with me on LinkedIn</p>
        <div className="d-flex justify-content-center gap-3">
          <a href="https://github.com/ToastF" target="_blank" className="btn btn-dark btn-lg d-flex align-items-center gap-2">
            <i className="bx bxl-github"></i> GitHub
          </a>
          <a href="https://www.linkedin.com/in/frederick-andy-junior-2a234432a/" target="_blank" className="btn btn-dark btn-lg d-flex align-items-center gap-2">
            <i className="bx bxl-linkedin"></i> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
