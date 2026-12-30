import Effects from "./effects";

const features = [
  ["整", "Organize", "Projects, clients and tasks live in one quiet place, so nothing hides in a chat thread."],
  ["観", "Track", "See what moved this week, what is stuck and what is due, on a single screen."],
  ["育", "Grow", "Spot your best clients and your slowest steps, then decide where to put your time."],
];
const gallery = [["enso", "Focus view"], ["sand", "Weekly flow"], ["hills", "Progress over time"], ["bamboo", "Team boards"]];
const plans = ["Seed", "Bamboo", "Forest"];
const rows = [
  ["Per month", "$0", "$12", "$29"],
  ["People", "1", "1", "Up to 10"],
  ["Active projects", "3", "Unlimited", "Unlimited"],
  ["Progress reports", "—", "✓", "✓"],
  ["Shared team boards", "—", "—", "✓"],
];
const team = [["創", "Youcef", "Founder"], ["匠", "Your designer", "Product design"], ["道", "Your guide", "Customer care"]];
const faqs = [
  ["Who is Youveth for?", "Freelancers and small teams who want less admin and a clearer view of their work."],
  ["Can I start for free?", "Yes. The Seed plan costs nothing and holds three active projects."],
  ["Can I change plans later?", "Yes. Move up or down whenever your workload changes."],
  ["Is there a dark theme?", "Yes, and a light one. Use the round button at the top."],
];

export default function Home() {
  return (
    <>
      <header>
        <a href="#top" className="logo">youveth</a>
        <nav><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav>
        <Effects />
      </header>

      <main id="top">
        <section className="hero">
          <div className="moon" />
          {/* Add public/hero.mp4 (slow mist, water or bamboo). The painted scene shows without it. */}
          <video autoPlay muted loop playsInline aria-hidden="true"><source src="/hero.mp4" type="video/mp4" /></video>
          <div className="ridge far" /><div className="ridge near" />
          <p className="vertical" lang="ja" aria-hidden="true">静かに、前へ</p>
          <div className="intro">
            <h1>Do your work with a quiet mind.</h1>
            <p>Youveth helps freelancers and small teams organize work, track progress and grow with less effort.</p>
            <a className="button" href="#pricing">Start for free</a>
          </div>
        </section>

        <section className="about">
          <h2>Make room for the work itself</h2>
          <p>In a Japanese garden, empty space is part of the design. Youveth follows the same idea: show what matters today and let the rest wait.</p>
        </section>

        <section id="features" className="features">
          {features.map(([k, t, d]) => (
            <article key={t}><span lang="ja" aria-hidden="true">{k}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </section>

        <section>
          <h2>A look around</h2>
          <div className="gallery">
            {gallery.map(([art, label]) => (
              <figure key={art}><div className={`art ${art}`} /><figcaption>{label}</figcaption></figure>
            ))}
          </div>
        </section>

        <section id="pricing">
          <h2>Grow at your own pace</h2>
          <div className="scroll">
            <table>
              <thead><tr><th />{plans.map((p) => <th key={p} scope="col">{p}</th>)}</tr></thead>
              <tbody>
                {rows.map(([name, ...v]) => (
                  <tr key={name}><th scope="row">{name}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>
                ))}
                <tr><th />{plans.map((p) => <td key={p}><a href={`mailto:hello@youveth.example?subject=${p} plan`}>Choose {p}</a></td>)}</tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>The people tending it</h2>
          <div className="team">
            {team.map(([k, n, r]) => (
              <div key={n}><span lang="ja" aria-hidden="true">{k}</span><h3>{n}</h3><p>{r}</p></div>
            ))}
          </div>
        </section>

        <section id="faq">
          <h2>Questions, answered</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </main>

      <footer>
        <p className="logo">youveth</p>
        <p><a href="mailto:hello@youveth.example">hello@youveth.example</a></p>
        <p><a href="https://instagram.com">Instagram</a> <a href="https://x.com">X</a> <a href="https://linkedin.com">LinkedIn</a></p>
      </footer>
    </>
  );
}
