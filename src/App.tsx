import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Mail,
  MapPin,
  Menu,
  Terminal,
  X,
} from 'lucide-react';

type ProjectCategory = 'All' | 'Web' | 'Cloud' | 'AI';

interface Project {
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  metric: string;
  stack: string[];
}

const SERVICES = [
  {
    icon: Code2,
    title: 'Agentic Full-Stack Delivery',
    description:
      'High-performance web and mobile applications shipped at 3x speed using AI-assisted engineering with senior human review.',
  },
  {
    icon: BrainCircuit,
    title: 'Multi-Agent & LLM Systems',
    description:
      'Autonomous tool-calling agents, RAG pipelines, and evaluation harnesses engineered for reliability in production.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps Automation',
    description:
      'Resilient Kubernetes clusters, infrastructure-as-code, automated CI/CD, and self-healing observability pipelines.',
  },
  {
    icon: Layers,
    title: 'Product Design & Rapid Prototyping',
    description:
      'Design systems and interactive prototypes turned into production UI in days instead of months.',
  },
];

const PROJECTS: Project[] = [
  {
    title: 'PulseGrid Telemetry Platform',
    category: 'Cloud',
    description:
      'Distributed observability pipeline processing 1.2M events/sec with sub-second alerting and multi-region failover.',
    metric: '99.99% uptime SLA',
    stack: ['Go', 'Kafka', 'ClickHouse', 'Kubernetes'],
  },
  {
    title: 'FinLedger Core Portal',
    category: 'Web',
    description:
      'Enterprise treasury and reconciliation dashboard with real-time ledgering, role-based access, and audit trails.',
    metric: '4x faster monthly close',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'DocuSense AI Copilot',
    category: 'AI',
    description:
      'Domain-specific retrieval and summarization engine for legal and compliance teams with citation verification.',
    metric: '68% reduction in review time',
    stack: ['Python', 'FastAPI', 'pgvector', 'React'],
  },
  {
    title: 'SwiftCart Headless Commerce',
    category: 'Web',
    description:
      'Edge-rendered storefront and inventory sync engine built for high-traffic flash-sale events.',
    metric: '180ms median TTFB',
    stack: ['Next.js', 'TypeScript', 'Redis', 'Stripe'],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scope',
    description:
      'Define product goals, constraints, and acceptance criteria so humans and agents share a crisp specification.',
  },
  {
    step: '02',
    title: 'Orchestrate',
    description:
      'Pair senior architects with specialized coding, testing, and review agents to parallelize implementation.',
  },
  {
    step: '03',
    title: 'Build & Verify',
    description:
      'Ship daily to staging with automated test suites, static analysis, and human-in-the-loop code review.',
  },
  {
    step: '04',
    title: 'Ship & Scale',
    description:
      'Deploy to production with real-time telemetry, automated rollbacks, and continuous optimization.',
  },
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full-Stack Web & Mobile',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">
              <Cpu size={18} />
            </span>
            <span>LogicForgeLabs</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#services" className="nav-link" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#work" className="nav-link" onClick={() => setMenuOpen(false)}>
              Work
            </a>
            <a href="#process" className="nav-link" onClick={() => setMenuOpen(false)}>
              Process
            </a>
            <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Start a Project
            </a>
          </nav>

          <button
            type="button"
            className="mobile-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <Terminal size={14} /> Forged by Agents. Verified by Engineers.
              </span>
              <h1 className="hero-title">
                We ship <span className="gradient-text">resilient software</span> faster with agentic engineering.
              </h1>
              <p className="hero-desc">
                LogicForgeLabs pairs senior systems engineers with autonomous AI agent workflows to
                architect, build, and deploy production web platforms, cloud systems, and AI
                products at 3x speed.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Start a Project <ArrowRight size={17} />
                </a>
                <a href="#work" className="btn btn-secondary">
                  View Our Work
                </a>
              </div>
            </div>

            <div className="terminal-card" aria-label="Architecture preview">
              <div className="terminal-bar">
                <div className="terminal-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="terminal-file">logicforge.config.ts</span>
              </div>
              <pre className="terminal-body">
                <code>
                  <span className="code-cm">// Agentic delivery, human-verified</span>
                  {'\n'}
                  <span className="code-kw">export const</span> studio = {'{\n'}
                  {'  '}name: <span className="code-str">'LogicForgeLabs'</span>,{'\n'}
                  {'  '}agents: [<span className="code-str">'Architect'</span>,{' '}
                  <span className="code-str">'Builder'</span>,{' '}
                  <span className="code-str">'Verifier'</span>],{'\n'}
                  {'  '}delivery: <span className="code-fn">shipDaily</span>({'{\n'}
                  {'    '}speed: <span className="code-str">'3x faster'</span>,{'\n'}
                  {'    '}uptime: <span className="code-str">'99.99%'</span>,{'\n'}
                  {'  }'}),{'\n'}
                  {'};'}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Capabilities</span>
              <h2 className="section-title">End-to-end engineering, zero handoff friction.</h2>
              <p className="section-subtitle">
                From initial architecture to production operations, our senior engineers own the
                entire lifecycle.
              </p>
            </div>

            <div className="grid-2">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="card">
                    <div className="icon-box">
                      <Icon size={22} />
                    </div>
                    <h3 className="card-title">{service.title}</h3>
                    <p className="card-text">{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Selected Work</span>
              <h2 className="section-title">Systems shipped with measurable impact.</h2>
              <p className="section-subtitle">
                Filter by discipline to explore how we solve complex engineering challenges.
              </p>
            </div>

            <div className="filter-row" role="tablist" aria-label="Filter projects">
              {(['All', 'Web', 'Cloud', 'AI'] as ProjectCategory[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid-2">
              {filteredProjects.map((project) => (
                <article key={project.title} className="card">
                  <span className="eyebrow">{project.category}</span>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-text">{project.description}</p>
                  <span className="metric-badge">{project.metric}</span>
                  <div className="tag-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">How We Work</span>
              <h2 className="section-title">Predictable delivery in four clear stages.</h2>
            </div>

            <div className="grid-4">
              {PROCESS_STEPS.map((item) => (
                <article key={item.step} className="card">
                  <div className="step-num">{item.step}</div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About & Metrics */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">About LogicForgeLabs</span>
              <h2 className="section-title">Built by engineers who care about craft.</h2>
              <p className="section-subtitle">
                We keep teams small, senior, and deeply aligned with your product outcomes.
              </p>
            </div>

            <div className="stats-band">
              <div>
                <div className="stat-value">3x</div>
                <div className="stat-label">Faster time-to-production</div>
              </div>
              <div>
                <div className="stat-value">99.98%</div>
                <div className="stat-label">Average client uptime</div>
              </div>
              <div>
                <div className="stat-value">Daily</div>
                <div className="stat-label">Staging release cadence</div>
              </div>
              <div>
                <div className="stat-value">94%</div>
                <div className="stat-label">Long-term client retention</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">Get in Touch</span>
              <h2 className="section-title">Ready to build something enduring?</h2>
              <p className="section-subtitle" style={{ marginBottom: '28px' }}>
                Tell us about your product, timeline, and technical goals. We respond within one
                business day.
              </p>

              <div style={{ display: 'grid', gap: '14px', color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Mail size={18} color="var(--accent)" />
                  <span>hello@logicforgelabs.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={18} color="var(--accent)" />
                  <span>Remote-first • Global Engineering Team</span>
                </div>
              </div>
            </div>

            <div className="form-card">
              {submitted ? (
                <div className="form-success">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', fontWeight: 600 }}>
                    <CheckCircle2 size={20} />
                    Inquiry received
                  </div>
                  <p>
                    Thanks, {formData.name}. Our engineering lead will reach out to{' '}
                    <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ marginTop: '16px' }}
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        service: 'Full-Stack Web & Mobile',
                        message: '',
                      });
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Alex Rivera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Work Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">
                      Area of Interest
                    </label>
                    <select
                      id="service"
                      className="form-select"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option>Full-Stack Web &amp; Mobile</option>
                      <option>Cloud &amp; DevOps Architecture</option>
                      <option>AI &amp; Data Engineering</option>
                      <option>Product Design &amp; UX</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Project Brief
                    </label>
                    <textarea
                      id="message"
                      required
                      className="form-textarea"
                      placeholder="Share your goals, timeline, and current stack..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Send Inquiry <ArrowRight size={17} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} LogicForgeLabs — Forged by Agents. Verified by Engineers.
          </span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
