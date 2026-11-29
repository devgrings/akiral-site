import { site } from "@/content/site";
import { Logo } from "./Logo";

/** Botão que abre o WhatsApp de agendamento em nova aba. */
function BookingButton({ label, arrow = false }: { label: string; arrow?: boolean }) {
  return (
    <a className="btn btn-ink" href={site.bookingUrl} target="_blank" rel="noopener">
      {label}{arrow && " →"}
    </a>
  );
}

export function Nav() {
  return (
    <nav className="nav" aria-label="Principal">
      <div className="wrap">
        <Logo />
        <div className="nav-links">
          {site.nav.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>
        <BookingButton label={site.hero.primaryCta} />
      </div>
    </nav>
  );
}

function AgentLog() {
  const { agentLog } = site;
  return (
    <div className="log" role="img" aria-label="Exemplo ilustrativo de um agente de IA atendendo um lead">
      <div className="log-head">
        <span>{agentLog.title}</span>
        <span className="log-live">{agentLog.status}</span>
      </div>
      {agentLog.lines.map((l, i) => (
        <div key={l.time} className="log-line" style={{ animationDelay: `${0.2 + i * 0.35}s` }}>
          <span className="log-time">{l.time}</span>{" "}
          {l.tag === "ok" ? (
            <span className="log-ok">✓ {l.text}</span>
          ) : (
            <>
              <span className="log-tag">{l.tag}</span> {l.text}
            </>
          )}
        </div>
      ))}
      <div className="log-note">{agentLog.note}</div>
    </div>
  );
}

export function Hero() {
  const { hero } = site;
  return (
    <header className="wrap hero">
      <div>
        <div className="eyebrow mono"><span className="dot" />{hero.eyebrow}</div>
        <h1>
          {hero.titleStart}<em>{hero.titleAccent}</em>{hero.titleEnd}
        </h1>
        <p className="lede">{hero.lede}</p>
        <div className="cta-row">
          <BookingButton label={hero.primaryCta} arrow />
          <a className="btn btn-line" href="#processo">{hero.secondaryCta}</a>
        </div>
      </div>
      <AgentLog />
    </header>
  );
}

function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="sec-head">
      <span className="mono">{label}</span>
      <h2>{title}</h2>
    </div>
  );
}

export function Services() {
  const { services } = site;
  return (
    <section className="section" id="servicos">
      <div className="wrap">
        <SectionHead label={services.label} title={services.title} />
        <div className="services">
          {services.items.map((s) => (
            <div className="svc" key={s.title}>
              <span className="mono">{s.kicker}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const { process } = site;
  return (
    <section className="section" id="processo">
      <div className="wrap">
        <SectionHead label={process.label} title={process.title} />
        <ol className="steps" style={{ listStyle: "none" }}>
          {process.steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FeaturedCase() {
  const f = site.projects.featured;
  const host = f.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a className="featured" href={f.url} target="_blank" rel="noopener">
      <div className="featured-info">
        <span className="featured-badge mono"><span className="dot" />Destaque</span>
        <h3>{f.name}</h3>
        <span className="mono">{f.kind} · {f.market}</span>
        <p>{f.text}</p>
        <ul>{f.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <span className="featured-link">Ver o site no ar ↗</span>
      </div>
      <div className="browser">
        <div className="browser-bar">
          <i /><i /><i />
          <span>{host}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.image} alt={`Página inicial do site ${f.name}`} width={800} height={499} loading="lazy" />
      </div>
    </a>
  );
}

export function Projects() {
  const { projects } = site;
  const showPlaceholder = projects.items.length % 2 === 1;
  return (
    <section className="section" id="projetos">
      <div className="wrap">
        <SectionHead label={projects.label} title={projects.title} />
        <FeaturedCase />
        {projects.items.length > 0 && (
        <div className="cases">
          {projects.items.map((p) => {
            const body = (
              <>
                <div className="case-visual">{p.name}</div>
                <div className="case-body">
                  <div>
                    <span className="mono">{p.kind}</span>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                  </div>
                  {p.url && <span aria-hidden="true">↗</span>}
                </div>
              </>
            );
            return p.url ? (
              <a className="case" key={p.name} href={p.url} target="_blank" rel="noopener">{body}</a>
            ) : (
              <article className="case" key={p.name}>{body}</article>
            );
          })}
          {showPlaceholder && (
            <article className="case case-empty">
              <div className="case-visual">Próximo projeto</div>
              <div className="case-body">
                <div>
                  <span className="mono">{projects.placeholder.kind}</span>
                  <h3>{projects.placeholder.title}</h3>
                  <p>{projects.placeholder.text}</p>
                </div>
              </div>
            </article>
          )}
        </div>
        )}
      </div>
    </section>
  );
}

export function Faq() {
  const { faq } = site;
  return (
    <section className="section" id="duvidas">
      <div className="wrap">
        <SectionHead label={faq.label} title={faq.title} />
        <div className="faq">
          {faq.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { finalCta } = site;
  return (
    <section className="final" id="contato">
      <div className="wrap">
        <div className="final-row">
          <h2>
            {finalCta.titleStart}<em>{finalCta.titleAccent}</em>{finalCta.titleEnd}
          </h2>
          <BookingButton label={finalCta.cta} arrow />
        </div>
        <div className="final-meta mono">
          {finalCta.meta.map((m) => (
            <div key={m.label}>{m.label}<b>{m.value}</b></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo />
        <a href={site.bookingUrl} target="_blank" rel="noopener">WhatsApp {site.whatsappDisplay}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>© {new Date().getFullYear()} Akiral</span>
      </div>
    </footer>
  );
}
