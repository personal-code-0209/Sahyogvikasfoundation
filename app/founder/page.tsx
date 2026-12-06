import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Founder",
  description: "Meet the founder of Sahyog Vikas Foundation — the vision, values and journey behind the organisation.",
};

const milestones = [
  { year: "2022", title: "Foundation Registered", desc: "Sahyog Vikas Foundation incorporated under CIN U85500DL2022NPL404054 in Delhi." },
  { year: "2023", title: "Community Outreach Begins", desc: "First grassroots programmes launched across South Delhi neighbourhoods." },
  { year: "2024", title: "Nine Focus Areas Defined", desc: "Strategic focus areas formalised spanning education, health, environment and more." },
  { year: "2025", title: "Growing Together", desc: "Expanding partnerships, volunteers and community reach across India." },
];

const values = [
  { label: "Compassion", desc: "Every decision begins with empathy for the people we serve." },
  { label: "Integrity", desc: "Transparent, accountable and honest in all our actions." },
  { label: "Community First", desc: "Solutions shaped by the people who live them, not imposed from outside." },
  { label: "Long-term Thinking", desc: "Building foundations that outlast any single programme or initiative." },
];

export default function FounderPage() {
  return (
    <div className="founder-page">

      {/* ── Hero ── */}
      <section className="fd-hero">
        <div className="page-shell fd-hero-grid">
          <div className="fd-hero-copy">
            <span className="eyebrow"><span className="label-line" />OUR FOUNDER</span>
            <h1>A vision rooted in<br /><em>people and purpose.</em></h1>
            <p>
              Sahyog Vikas Foundation was built on a simple belief — that every
              person deserves the opportunity, dignity and support to shape a
              better future. That belief begins with its founder.
            </p>
            <div className="fd-hero-actions">
              <a className="button button-dark" href="#founder-message">
                Read the message <ArrowRight size={16} />
              </a>
              <Link className="text-link" href="/about" style={{ color: "var(--forest)" }}>
                Our story <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="fd-hero-visual">
            <div className="fd-hero-photo" role="img" aria-label="Founder of Sahyog Vikas Foundation" />
            <div className="fd-hero-badge">
              <span className="fd-badge-year">Est.</span>
              <span className="fd-badge-num">2022</span>
              <span className="fd-badge-label">Delhi, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder intro ── */}
      <section className="fd-intro section-pad">
        <div className="page-shell fd-intro-grid">
          <div className="fd-intro-label">
            <span className="section-label"><span className="label-line" />THE PERSON</span>
          </div>
          <div className="fd-intro-copy">
            <h2>Driven by the belief that<br /><em>change starts with listening.</em></h2>
            <p>
              The founder of Sahyog Vikas Foundation brings together a deep
              commitment to community welfare, social equity and sustainable
              development. With a background rooted in grassroots engagement,
              the foundation was established to create a structured, accountable
              and compassionate platform for meaningful change.
            </p>
            <p>
              The name itself reflects the founding philosophy — <em>Sahyog</em>,
              meaning cooperation and support, and <em>Vikas</em>, meaning growth
              and development. Together, they describe not just an organisation
              but a way of working with people.
            </p>
            <div className="fd-intro-reg">
              <span>CIN: U85500DL2022NPL404054</span>
              <span>Registered NGO · Delhi, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder message ── */}
      <section className="fd-message" id="founder-message">
        <div className="fd-message-inner page-shell">
          <div className="fd-message-quote-wrap">
            <Quote size={38} className="fd-quote-icon" />
            <blockquote className="fd-quote">
              Change happens when we stand together — not above communities,
              but within them. Our role is to listen, to support and to walk
              alongside the people who are already working to build something
              better.
            </blockquote>
            <div className="fd-quote-attr">
              <div className="fd-quote-line" />
              <div>
                <strong>Founder, Sahyog Vikas Foundation</strong>
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
          <div className="fd-message-body">
            <span className="eyebrow eyebrow-light"><span className="label-line" />FOUNDER&apos;S MESSAGE</span>
            <p>
              When we started Sahyog Vikas Foundation, we did not begin with a
              blueprint. We began with questions — what do communities actually
              need? Who is already doing the work? How can we support without
              overriding?
            </p>
            <p>
              Those questions still guide everything we do. Our nine focus areas
              are not programmes designed in a boardroom. They are reflections of
              real needs heard directly from the people we work with — in rural
              villages, urban neighbourhoods, schools, health centres and homes.
            </p>
            <p>
              We are a young organisation with a long road ahead. We are
              committed to walking it with honesty, humility and an unwavering
              belief that every person deserves the chance to thrive.
            </p>
            <Link className="fd-message-link" href="/contact">
              Get in touch <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="fd-values section-pad">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="label-line" />FOUNDING VALUES</span>
              <h2>What guides every<br /><em>decision we make.</em></h2>
            </div>
            <p>These are not aspirational statements — they are the principles the foundation was built on from day one.</p>
          </div>
          <div className="fd-values-grid">
            {values.map((v, i) => (
              <article className="fd-value-card" key={v.label}>
                <span className="fd-value-num">0{i + 1}</span>
                <h3>{v.label}</h3>
                <p>{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="fd-timeline section-pad">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="label-line" />OUR JOURNEY</span>
              <h2>From a vision to<br /><em>a growing foundation.</em></h2>
            </div>
          </div>
          <div className="fd-timeline-list">
            {milestones.map((m, i) => (
              <div className="fd-timeline-row" key={m.year}>
                <div className="fd-timeline-year">{m.year}</div>
                <div className="fd-timeline-dot">
                  <span className="fd-dot-inner" />
                  {i < milestones.length - 1 && <span className="fd-dot-line" />}
                </div>
                <div className="fd-timeline-content">
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="fd-cta section-pad">
        <div className="page-shell fd-cta-inner">
          <div>
            <span className="eyebrow"><span className="label-line" />JOIN THE MISSION</span>
            <h2>Be part of something<br /><em>that matters.</em></h2>
            <p>Whether you want to volunteer, partner or simply learn more — we would love to hear from you.</p>
          </div>
          <div className="fd-cta-actions">
            <Link className="button button-dark" href="/get-involved">Get involved <ArrowUpRight size={16} /></Link>
            <Link className="button button-outline-dark" href="/donate">Support our work <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

    </div>
  );
}
