const stats = [
  { label: "Catalogue", value: "0", detail: "Verified products" },
  { label: "Categories", value: "8", detail: "Planned departments" },
  { label: "Orders", value: "0", detail: "No order system" },
  { label: "Payments", value: "Not live", detail: "No provider configured" },
];

const navItems = [
  ["Overview", "/"],
  ["Products", "/products"],
  ["Orders", "/orders"],
  ["Customers", "/customers"],
];

export default function AdminDashboard() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <p className="admin-kicker">NEXORA</p>
          <strong className="admin-brand">Administration</strong>
        </div>
        <nav aria-label="Administration navigation">
          {navItems.map(([label, href], index) => (
            <a className={index === 0 ? "active" : ""} href={href} key={href}>{label}</a>
          ))}
        </nav>
        <p className="admin-boundary">UI preview · Authentication required before deployment</p>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div>
            <p className="admin-kicker">Operations overview</p>
            <h1>Good morning</h1>
          </div>
          <span className="admin-status"><i aria-hidden="true" /> Pre-launch</span>
        </header>

        <div className="stat-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
              <span>{stat.detail}</span>
            </article>
          ))}
        </div>

        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <p className="admin-kicker">Launch readiness</p>
              <h2>Operational checklist</h2>
            </div>
          </div>
          <ul className="checklist">
            <li><span>1</span><div><strong>Verify supplier catalogue</strong><p>Add approved products, prices, inventory, and delivery eligibility.</p></div><b>Blocked</b></li>
            <li><span>2</span><div><strong>Configure administrator access</strong><p>Connect an identity provider and enforce server-side authorization.</p></div><b>Blocked</b></li>
            <li><span>3</span><div><strong>Connect commerce operations</strong><p>Set up secure order, payment, fulfilment, and customer flows.</p></div><b>Blocked</b></li>
          </ul>
        </section>

        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <p className="admin-kicker">Recent activity</p>
              <h2>System activity</h2>
            </div>
          </div>
          <div className="empty-admin">No operational activity has been recorded.</div>
        </section>
      </section>
    </main>
  );
}
