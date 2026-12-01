const departments = [
  "Home & living",
  "Fashion",
  "Phones",
  "Computers",
  "TV & entertainment",
  "Home appliances",
  "Kitchen & dining",
  "Beauty & care",
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="NEXORA home">
          NEXORA<span>®</span>
        </a>
        <p className="header-note">THE WORLD IN ONE PLACE</p>
        <a className="contact-link" href="mailto:hello@nexora.example">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A marketplace in the making</p>
          <h1 id="hero-title">
            Good things,
            <br />
            <em>all in one place.</em>
          </h1>
          <p className="intro">
            NEXORA is building a thoughtful way to discover home, fashion,
            technology, and everyday essentials from one place.
          </p>
          <a className="primary-link" href="#departments">
            Explore our departments <span aria-hidden="true">↓</span>
          </a>
          <p className="launch-note">We’re getting ready. Check back soon.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-disc">
            <span className="disc-letter">N</span>
            <span className="disc-caption">A LITTLE OF EVERYTHING</span>
          </div>
          <span className="spark spark-one">✳</span>
          <span className="spark spark-two">✳</span>
          <span className="art-label">MADE FOR WHAT’S NEXT</span>
        </div>
      </section>

      <section className="departments" id="departments" aria-labelledby="dept-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A world of possibilities</p>
            <h2 id="dept-title">Something for every side of life.</h2>
          </div>
          <p className="section-note">
            Our departments are taking shape. Product listings will appear once
            supplier availability and details are verified.
          </p>
        </div>
        <ul className="department-grid">
          {departments.map((department, index) => (
            <li className="department-card" key={department}>
              <span className="department-number">0{index + 1}</span>
              <span>{department}</span>
              <span className="department-arrow" aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
        <p className="catalogue-note">
          Catalogue not live yet — no products are currently offered for sale.
        </p>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">NEXORA<span>®</span></a>
        <p>Home · Fashion · Technology · Lifestyle</p>
        <p>© {new Date().getFullYear()} NEXORA</p>
      </footer>
    </main>
  );
}
