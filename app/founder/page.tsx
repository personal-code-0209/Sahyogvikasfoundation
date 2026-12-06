import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote, Star, Trophy, Heart } from "lucide-react";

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

const team = [
  {
    name: "Pawan",
    role: "Founder & Director",
    img: "/images/WhatsApp Image 2026-12-06 at 9.24.03 PM.jpeg",
    quote: "Change begins when we choose to listen.",
  },
  {
    name: "Team Member",
    role: "Programme Lead",
    img: "/images/WhatsApp Image 2026-12-06 at 9.14.15 PM.jpeg",
    quote: "Every community has the answers — we help find them.",
  },
  {
    name: "Team Member",
    role: "Community Outreach",
    img: "/images/WhatsApp Image 2026-12-06 at 9.24.03 PM (1).jpeg",
    quote: "Real change is built one relationship at a time.",
  },
];

const awards = [
  { icon: <Trophy size={20} />, title: "Community Impact Recognition", year: "2024", body: "Recognised for grassroots development work across South Delhi communities." },
  { icon: <Star size={20} />, title: "NGO Excellence Award", year: "2023", body: "Acknowledged for transparent governance and community-first approach." },
  { icon: <Heart size={20} />, title: "Social Welfare Commendation", year: "2023", body: "Commended for outreach programmes in health awareness and education." },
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
              better future. That belief begins with its founder, <strong>Pawan</strong>.
            </p>
            <div className="fd-hero-actions">
              <a className="button button-dark" href="#founder-journey">
                Read the story <ArrowRight size={16} />
              </a>
              <Link className="text-link" href="/about" style={{ color: "var(--forest)" }}>
                Our story <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="fd-hero-visual">
            <img
              src="/images/WhatsApp Image 2026-12-06 at 9.24.03 PM.jpeg"
              alt="Founder of Sahyog Vikas Foundation"
              className="fd-hero-photo-img"
            />
            <div className="fd-hero-badge">
              <span className="fd-badge-year">Est.</span>
              <span className="fd-badge-num">2022</span>
              <span className="fd-badge-label">Delhi, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Emotional Journey ── */}
      <section className="fd-journey section-pad" id="founder-journey">
        <div className="page-shell">
          <div className="fd-journey-header">
            <span className="eyebrow"><span className="label-line" />THE JOURNEY</span>
            <h2>From a single question<br />to <em>a thousand lives touched.</em></h2>
          </div>
          <div className="fd-journey-grid">
            <div className="fd-journey-story">
              <p className="fd-story-lead">
                It started not with a grand plan, but with a quiet walk through
                the lanes of Sangam Vihar — and a question that refused to leave:
                <em> "Why do some children never get the chance to dream?"</em>
              </p>
              <p>
                Growing up witnessing the invisible walls that separate
                opportunity from those who need it most, our founder carried a
                deep restlessness. Not anger — but a gentle, persistent ache to
                do something. Anything. Something real.
              </p>
              <p>
                The early days were humbling. There was no office, no funding,
                no roadmap. Just a notebook, a phone and the willingness to sit
                with families, listen to their stories and ask — not tell —
                what they needed. Those conversations became the foundation of
                everything Sahyog Vikas stands for today.
              </p>
              <p>
                In 2022, what had begun as a personal mission became a
                registered organisation. But the founder never let the paperwork
                change the spirit. Every programme, every focus area, every
                decision still begins the same way it always has — by listening
                first.
              </p>
              <p>
                Today, Sahyog Vikas Foundation works across nine areas of
                community development. But for the founder, the measure of
                success has never been numbers. It is the child who now goes to
                school. The woman who started her own small business. The
                elderly man who finally received the healthcare he deserved.
              </p>
              <p className="fd-story-closing">
                <em>
                  "I did not build this foundation. The communities did.
                  I just had the privilege of walking alongside them."
                </em>
              </p>
            </div>
            <div className="fd-journey-photos">
              <div className="fd-journey-photo-main">
                <img
                  src="/images/WhatsApp Image 2026-12-06 at 9.14.15 PM.jpeg"
                  alt="Founder in the community"
                />
              </div>
              <div className="fd-journey-photo-secondary">
                <img
                  src="/images/WhatsApp Image 2026-12-06 at 9.24.03 PM (1).jpeg"
                  alt="Founder with community members"
                />
                <div className="fd-journey-stat">
                  <span className="fd-stat-num">9</span>
                  <span className="fd-stat-label">Focus Areas<br />of Impact</span>
                </div>
              </div>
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
                <strong>Pawan</strong>
                <span>Founder, Sahyog Vikas Foundation · New Delhi, India</span>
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
            <div className="fd-message-contact">
              <a href="mailto:info@sahyogvikas.org">info@sahyogvikas.org</a>
              <a href="tel:+918368739942">+91 83687 39942</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="fd-team section-pad">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="label-line" />THE PEOPLE</span>
              <h2>The hearts behind<br /><em>the work.</em></h2>
            </div>
            <p>Every person on this team chose to be here — not for a title, but for a purpose.</p>
          </div>
          <div className="fd-team-grid">
            {team.map((member) => (
              <article className="fd-team-card" key={member.name + member.role}>
                <div className="fd-team-photo-wrap">
                  <img src={member.img} alt={member.name} className="fd-team-photo" />
                </div>
                <div className="fd-team-body">
                  <span className="fd-team-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p className="fd-team-quote">&ldquo;{member.quote}&rdquo;</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards ── */}
      <section className="fd-awards section-pad">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="label-line" />RECOGNITION</span>
              <h2>Acknowledged for<br /><em>making a difference.</em></h2>
            </div>
            <p>Recognition that belongs not to us, but to every community that trusted us.</p>
          </div>
          <div className="fd-awards-grid">
            {awards.map((award) => (
              <article className="fd-award-card" key={award.title}>
                <div className="fd-award-icon">{award.icon}</div>
                <span className="fd-award-year">{award.year}</span>
                <h3>{award.title}</h3>
                <p>{award.body}</p>
              </article>
            ))}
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
