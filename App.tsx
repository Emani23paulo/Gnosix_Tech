import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Globe2,
  Smartphone,
  Palette,
  BrainCircuit,
  Workflow,
  ChevronDown,
  MessageCircle,
  Play,
  CheckCircle2,
  Boxes,
  Lightbulb,
  Target,
  Users,
  Layers3,
  Send,
  Sparkles,
  ShieldCheck,
  Gauge,
  MoveUpRight,
  MousePointer2,
  Tag,
  Info,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    text: "Custom software, business applications and digital platforms designed around the way your organisation works.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    tag: "ENGINEERED FOR BUSINESS",
  },
  {
    icon: Globe2,
    title: "Web Development",
    text: "Professional websites, e-commerce platforms and web applications built for clarity, performance and growth.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    tag: "DIGITAL EXPERIENCES",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    text: "Android and iOS applications that connect your customers, services and business processes.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=85",
    tag: "CONNECTED ON THE GO",
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Solutions",
    text: "Practical AI features and intelligent integrations that help teams work smarter and make better use of information.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
    tag: "INTELLIGENCE THAT WORKS",
  },
  {
    icon: Workflow,
    title: "Technology Integration & Automation",
    text: "Connected systems and automated workflows that reduce friction and improve everyday operations.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    tag: "SYSTEMS THAT CONNECT",
  },
  {
    icon: Palette,
    title: "Digital Branding & Identity",
    text: "Digital identity and brand experiences that help businesses communicate consistently across their platforms.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
    tag: "A DISTINCT DIGITAL PRESENCE",
  },
];

const pricingTiers = [
  {
    service: "Business Website - Front-end",
    ngn: "₦350,000",
    usd: "approx. $250",
    category: "Web",
    note: "Responsive corporate presentation site built for speed and clarity.",
  },
  {
    service: "Business Website - Full-stack",
    ngn: "₦800,000",
    usd: "approx. $572",
    category: "Web",
    note: "Dynamic business website with custom backend, CMS and admin controls.",
  },
  {
    service: "E-commerce Website",
    ngn: "₦1,000,000",
    usd: "approx. $715",
    category: "Commerce",
    note: "Online store with product catalogue, checkout flow and payment integration.",
  },
  {
    service: "Web Application",
    ngn: "₦600,000",
    usd: "approx. $429",
    category: "Software",
    note: "Custom browser-based platform, portal or workflow management tool.",
  },
  {
    service: "Mobile App Development",
    ngn: "₦2,000,000",
    usd: "approx. $1,431",
    category: "Mobile",
    note: "Cross-platform or native Android & iOS applications built for real users.",
  },
  {
    service: "UI/UX & Digital Product Design",
    ngn: "₦150,000",
    usd: "approx. $107",
    category: "Design",
    note: "User research, wireframes, interactive prototypes and design systems.",
  },
  {
    service: "Technology Integration & Automation",
    ngn: "₦250,000",
    usd: "approx. $179",
    category: "Automation",
    note: "API connections, internal tool syncing and automated business workflows.",
  },
  {
    service: "AI & Intelligent Solutions",
    ngn: "Custom quotation",
    usd: "Scoped to requirements",
    category: "AI",
    note: "Tailored AI assistants, data workflows and intelligent automations.",
    isCustom: true,
  },
  {
    service: "Custom Branding & Identity",
    ngn: "₦100,000",
    usd: "approx. $72",
    category: "Branding",
    note: "Visual identity, logo system, brand guidelines and digital assets.",
  },
];

const solutions = [
  {
    no: "01",
    title: "Improve business operations",
    text: "Bring information, people and processes into more organised digital workflows.",
  },
  {
    no: "02",
    title: "Create better customer experiences",
    text: "Make it easier for customers to discover, understand and interact with your business.",
  },
  {
    no: "03",
    title: "Build new digital opportunities",
    text: "Turn business ideas into useful websites, applications, platforms and products.",
  },
];

const steps = [
  {
    no: "01",
    title: "Discovery",
    text: "We understand your idea, needs and objectives.",
    icon: Target,
  },
  {
    no: "02",
    title: "Planning",
    text: "We define the scope, requirements and project direction.",
    icon: Layers3,
  },
  {
    no: "03",
    title: "Design & Development",
    text: "We design and build the proposed solution.",
    icon: Code2,
  },
  {
    no: "04",
    title: "Testing & Deployment",
    text: "We test the product and prepare it for release.",
    icon: ShieldCheck,
  },
  {
    no: "05",
    title: "Support & Improvement",
    text: "We discuss maintenance, updates and future improvements.",
    icon: Gauge,
  },
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="GnosixTech home">
      <img
        src="/logo.png"
        alt="GnosixTech Technology"
        className="logo-img logo-img--light-plate"
      />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Our Work", "#work"],
    ["Solutions", "#solutions"],
    ["Pricing", "#pricing"],
    ["Products", "#products"],
  ];
  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="container nav">
        <Logo />
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "navlinks show" : "navlinks"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
              {["Services", "Solutions", "Products"].includes(label) && (
                <ChevronDown size={12} />
              )}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Start a project <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function DeviceShowcase() {
  return (
    <div className="showcase">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="device laptop">
        <div className="screen">
          <div className="screen-top">
            <b>
              gnosix<span>tech</span>
            </b>
            <i />
            <i />
            <i />
          </div>
          <div className="dash">
            <aside />
            <div className="dash-main">
              <b>Business overview</b>
              <div className="metric-row">
                <i />
                <i />
                <i />
              </div>
              <div className="chart">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="device tablet">
        <div className="tablet-screen">
          <b>Digital solutions</b>
          <div className="tablet-hero" />
          <div className="tablet-lines">
            <i />
            <i />
            <i />
          </div>
          <div className="tablet-cards">
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="device phone">
        <div className="phone-screen">
          <b>g.</b>
          <i />
          <i />
          <div className="phone-graph" />
          <i />
          <i />
        </div>
      </div>
      <div className="float-label label-software">
        <Code2 />
        Software
      </div>
      <div className="float-label label-web">
        <Globe2 />
        Web
      </div>
      <div className="float-label label-mobile">
        <Smartphone />
        Mobile
      </div>
      <div className="float-label label-brand">
        <Palette />
        Branding
      </div>
      <div className="orbit-core">
        <span>G</span>
        <i />
      </div>
      <div className="showcase-caption">
        IDEAS · ENGINEERING · DIGITAL PROGRESS
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-grid" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow">
            <i />A TECHNOLOGY PARTNER FOR BUSINESS READY TO BUILD, CONNECT AND
            GROW
          </div>
          <h1>
            YOUR VISION
            <br />
            <span>MADE REAL.</span>
          </h1>
          <div className="gold-line" />
          <p>
            We bring software development, web and mobile applications,
            technology integration and digital branding together to build
            practical solutions that help business move forward.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#services">
              Explore our services <ArrowRight size={16} />
            </a>
            <a className="story-link" href="#pricing">
              <span>
                <Play size={13} fill="currentColor" />
              </span>{" "}
              View starting prices
            </a>
          </div>
          <div className="hero-proof">
            <span>BUSINESS-FOCUSED</span>
            <i />
            <span>TECHNOLOGY-DRIVEN</span>
            <i />
            <span>BUILT FOR PROGRESS</span>
          </div>
        </div>
        <DeviceShowcase />
      </div>
      <div className="container hero-bottom">
        <span>01 — GNOSIXTECH</span>
        <span className="scroll-line" />
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="container about-grid">
        <div className="reveal">
          <div className="kicker">01 / ABOUT GNOSIXTECH</div>
          <h2>
            Technology that works
            <br />
            for <em>your business.</em>
          </h2>
        </div>
        <div className="about-copy reveal">
          <p className="lead">
            GnosixTech is a business technology and digital solutions company
            helping SMEs and emerging businesses solve problems through
            practical technology.
          </p>
          <p>
            We bring business needs, technology and product development together
            to create solutions designed for how African businesses actually
            operate — improving operations, strengthening customer experiences
            and opening new digital opportunities.
          </p>
          <div className="about-signature">
            <span>OUR BELIEF</span>
            <b>
              Build technology that solves real problems and creates lasting
              value.
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="kicker">02 / WHAT WE DO</div>
            <h2>
              Technology capabilities.
              <br />
              <em>Connected around your needs.</em>
            </h2>
          </div>
          <p>
            We bring the right expertise together to help businesses move from
            an idea or challenge to a practical digital solution.
          </p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text, image, tag }, i) => (
            <article
              className="service-card reveal"
              key={title}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="service-image">
                <img src={image} alt={`${title} visual`} loading="lazy" />
                <span>{tag}</span>
                <div className="service-image-shade" />
              </div>
              <div className="service-content">
                <div className="service-top">
                  <span>0{i + 1}</span>
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a
                  href="#pricing"
                  aria-label={`View starting prices for ${title}`}
                >
                  <span>View starting prices</span>
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const projects = [
    {
      number: "01",
      type: "INDEPENDENT CONCEPT REDESIGN",
      title: "Oida Energy",
      description:
        "A proposed modernisation concept exploring how an energy company website could communicate its services through a clearer digital experience.",
      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1100&q=85",
      status: "Concept study",
      icon: Globe2,
    },
    {
      number: "02",
      type: "EDUCATIONAL PRODUCT DEMO",
      title: "Real-Time Flight Simulator",
      description:
        "An educational portfolio concept exploring live simulation, interactive dashboards and real-time application architecture. Not a commercial aviation product.",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1100&q=85",
      status: "Demo project",
      icon: Gauge,
    },
    {
      number: "03",
      type: "COMPANY-OWNED DIGITAL EXPERIENCE",
      title: "GnosixTech Digital Platform",
      description:
        "Our own digital experience, bringing together our technology capabilities, service information and project enquiry journey in one place.",
      image: "/images/gnosixtech-hero.png",
      status: "In-house project",
      icon: Boxes,
    },
  ];
  return (
    <section className="work section" id="work">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="kicker">03 / SELECTED WORK & EXPLORATIONS</div>
            <h2>
              Ideas in progress.
              <br />
              <em>Solutions taking shape.</em>
            </h2>
          </div>
          <p>
            A look at selected demonstrations, independent concept work and
            GnosixTech's own digital development. Each item is labelled clearly
            so visitors can distinguish concepts from client engagements.
          </p>
        </div>
        <div className="work-grid">
          {projects.map(
            (
              { number, type, title, description, image, status, icon: Icon },
              i,
            ) => (
              <article
                className="work-card reveal"
                key={title}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="work-image">
                  <img
                    src={image}
                    alt={`${title} project visual`}
                    loading="lazy"
                  />
                  <span className="work-number">{number}</span>
                  <span className="work-status">
                    <Icon size={13} />
                    {status}
                  </span>
                </div>
                <div className="work-copy">
                  <span className="work-type">{type}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact">
                    Discuss a similar project <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ),
          )}
        </div>
        <div className="work-note reveal">
          <ShieldCheck />
          <p>
            <b>Client confidentiality matters.</b> We publish client names,
            logos and project outcomes only when the engagement is confirmed and
            we have permission to share them.
          </p>
        </div>
      </div>
    </section>
  );
}

function MotionFeature() {
  return (
    <section className="motion-section" id="motion">
      <div className="container motion-grid">
        <div className="motion-copy reveal">
          <div className="kicker light">03 / TECHNOLOGY IN MOTION</div>
          <h2>
            Ideas become powerful when <em>everything connects.</em>
          </h2>
          <p>
            From software and mobile experiences to intelligent workflows, we
            bring the moving parts of a business together through purposeful
            technology.
          </p>
          <div className="motion-points">
            <span>
              <CheckCircle2 /> Designed around real needs
            </span>
            <span>
              <CheckCircle2 /> Built for practical use
            </span>
            <span>
              <CheckCircle2 /> Ready to evolve with you
            </span>
          </div>
          <a className="text-link" href="#contact">
            Discuss your next project <ArrowUpRight />
          </a>
        </div>
        <div className="motion-frame reveal">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/gnosixtech-hero.png"
            aria-label="Animated GnosixTech digital technology visual"
          >
            <source src="/media/gnosix-tech-motion.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay">
            <span className="video-mark">G.</span>
            <span className="video-caption">
              GNOSIXTECH / CONNECTED DIGITAL PROGRESS
            </span>
          </div>
          <div className="video-corner">MOTION STUDY · 001</div>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="solutions section" id="solutions">
      <div className="container solutions-grid">
        <div className="solutions-intro reveal">
          <div className="kicker light">04 / BUSINESS SOLUTIONS</div>
          <h2>
            Technology should move your business <em>forward.</em>
          </h2>
          <p>
            Our work starts with understanding what needs to improve. We then
            connect the right technology, design and development capabilities to
            make progress practical.
          </p>
          <a href="#contact" className="text-link">
            Talk to us about your needs <ArrowUpRight />
          </a>
        </div>
        <div className="solution-list">
          {solutions.map((s, i) => (
            <article
              className="reveal"
              key={s.no}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span>{s.no}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <ArrowUpRight />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing({
  onSelectService,
}: {
  onSelectService: (serviceName: string) => void;
}) {
  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="kicker">05 / SERVICE STARTING PRICES</div>
            <h2>
              Transparent starting points.
              <br />
              <em>Scoped around your goals.</em>
            </h2>
          </div>
          <p>
            Technology solutions designed around business needs. Use these
            baseline figures to plan your project budget before we prepare a
            tailored quotation.
          </p>
        </div>

        <div
          className="pricing-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.25rem",
            marginTop: "2.5rem",
          }}
        >
          {pricingTiers.map((item, i) => (
            <article
              key={item.service}
              className="reveal"
              style={{
                transitionDelay: `${i * 55}ms`,
                border: "1px solid rgba(15, 23, 42, 0.1)",
                borderRadius: "14px",
                padding: "1.5rem",
                background: "#ffffff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1.25rem",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      opacity: 0.65,
                    }}
                  >
                    {item.category}
                  </span>
                  <Tag size={15} style={{ opacity: 0.5 }} />
                </div>
                <h3 style={{ fontSize: "1.12rem", marginBottom: "0.5rem" }}>
                  {item.service}
                </h3>
                <p
                  style={{ fontSize: "0.9rem", opacity: 0.78, lineHeight: 1.5 }}
                >
                  {item.note}
                </p>
              </div>

              <div
                style={{
                  borderTop: "1px solid rgba(15, 23, 42, 0.08)",
                  paddingTop: "1rem",
                }}
              >
                <div
                  style={{
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    opacity: 0.6,
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.isCustom ? "Pricing model" : "Starting from"}
                </div>
                <div
                  style={{
                    fontSize: "1.45rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.ngn}
                </div>
                <div
                  style={{
                    fontSize: "0.84rem",
                    opacity: 0.7,
                    marginTop: "0.15rem",
                  }}
                >
                  {item.usd}
                </div>
                <a
                  href="#contact"
                  onClick={() => onSelectService(item.service)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    marginTop: "1rem",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Request a quote</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          className="reveal"
          style={{
            marginTop: "2rem",
            padding: "1.35rem 1.5rem",
            borderRadius: "12px",
            background: "rgba(15, 23, 42, 0.04)",
            border: "1px solid rgba(15, 23, 42, 0.08)",
            display: "flex",
            gap: "0.9rem",
            alignItems: "flex-start",
          }}
        >
          <Info
            size={20}
            style={{ flexShrink: 0, marginTop: "0.15rem", opacity: 0.75 }}
          />
          <div style={{ fontSize: "0.86rem", lineHeight: 1.6, opacity: 0.85 }}>
            <p style={{ margin: "0 0 0.45rem 0" }}>
              <b>Pricing notes:</b> All amounts are starting prices, not fixed
              quotations for every project. Final pricing depends on project
              scope, features, integrations, delivery requirements and agreed
              timelines. Third-party subscriptions, hosting, domains,
              payment-provider fees and other external costs may be quoted
              separately.
            </p>
            <p style={{ margin: 0 }}>
              USD figures are indicative equivalents calculated at{" "}
              <b>₦1,398.01 per US$1</b> on 24 December 2026. They are not fixed
              exchange-rate commitments; the applicable rate will be confirmed
              when a project is quoted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="products section" id="products">
      <div className="container products-grid">
        <div className="product-photo reveal">
          <img
            src="/images/gnosixtech-hero.png"
            alt="GnosixTech digital product and connected technology visual"
            loading="lazy"
          />
          <div className="product-photo-label">
            <span>GNX / DIGITAL PRODUCTS</span>
            <b>Building beyond the brief.</b>
          </div>
          <div className="product-photo-icon">
            <Sparkles />
          </div>
        </div>
        <div className="reveal">
          <div className="kicker">06 / DIGITAL PRODUCTS</div>
          <h2>
            We build beyond
            <br />
            <em>client projects.</em>
          </h2>
          <p>
            GnosixTech is also building its own digital products — exploring
            practical market needs and developing tools that can serve
            businesses and users at scale.
          </p>
          <p>
            Our product thinking is grounded in real problems, useful
            experiences and technology designed for the way people work.
          </p>
          <a className="text-link dark-link" href="#contact">
            Explore a product conversation <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach section" id="insights">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="kicker">07 / HOW WE WORK</div>
            <h2>
              Clear thinking.
              <br />
              <em>Purposeful execution.</em>
            </h2>
          </div>
          <p>
            Every project follows a considered process that keeps the business
            objective, user experience and technical delivery connected.
          </p>
        </div>
        <div className="steps">
          {steps.map(({ no, title, text, icon: Icon }, i) => (
            <article
              className="reveal"
              key={no}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="step-icon">
                <Icon />
              </div>
              <span>{no}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="commitment reveal">
          <Lightbulb />
          <p>
            Technology should do more than look impressive. It should solve
            problems, improve experiences and create meaningful opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    {
      icon: Target,
      title: "Business-focused solutions",
      text: "We consider your objectives and challenges before recommending a solution.",
    },
    {
      icon: Layers3,
      title: "Purposeful development",
      text: "We focus on building products with clear functions and practical value.",
    },
    {
      icon: Users,
      title: "Collaborative approach",
      text: "We encourage clear communication and client involvement throughout a project.",
    },
    {
      icon: CheckCircle2,
      title: "User-centred experiences",
      text: "We prioritise usability, accessibility and intuitive digital experiences.",
    },
  ];
  return (
    <section className="why section">
      <div className="container why-grid">
        <div className="reveal">
          <div className="kicker">08 / WHY GNOSIXTECH</div>
          <h2>
            Practical by purpose.
            <br />
            <em>Thoughtful by design.</em>
          </h2>
          <p>
            We approach every project with a commitment to thoughtful planning,
            clear communication and purposeful execution.
          </p>
        </div>
        <div className="why-points">
          {items.map(({ icon: Icon, title, text }, i) => (
            <article
              className="reveal"
              key={title}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <Icon />
              <div>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ selectedService }: { selectedService: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const change = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      "GnosixTech project enquiry — " + form.name,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`,
    );
    window.location.href = `mailto:gnosixtech@gmail.com?subject=${subject}&body=${body}`;
  };
  return (
    <section className="contact section" id="contact">
      <div className="container contact-grid">
        <div className="reveal">
          <div className="kicker light">09 / START A CONVERSATION</div>
          <h2>
            Let's build what
            <br />
            moves you <em>forward.</em>
          </h2>
          <p>
            Have an idea, a business challenge or a project to discuss? Tell us
            what you are working towards.
          </p>
          <div className="contact-info">
            <span>
              <MessageCircle /> Port Harcourt, Nigeria
            </span>
            <span>
              <ArrowUpRight /> Serving businesses across Nigeria and Africa
            </span>
            <span>
              <MoveUpRight /> Your Vision. Our Technology. Shared Progress.
            </span>
          </div>
        </div>
        <form className="reveal" onSubmit={submit}>
          <div className="form-heading">
            <b>PROJECT ENQUIRY</b>
            <span>LET'S GET STARTED</span>
          </div>
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={change}
              required
              placeholder="Enter your name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              value={form.email}
              onChange={change}
              type="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            What do you need?
            <select
              name="service"
              value={form.service}
              onChange={change}
              required
            >
              <option value="">Select a service</option>
              {pricingTiers.map((tier) => (
                <option key={tier.service} value={tier.service}>
                  {tier.service} ({tier.ngn})
                </option>
              ))}
            </select>
          </label>
          <label>
            Tell us about your project
            <textarea
              name="message"
              value={form.message}
              onChange={change}
              rows={4}
              required
              placeholder="Share a little about your idea or challenge..."
            />
          </label>
          <button className="button submit" type="submit">
            Send project enquiry <Send size={15} />
          </button>
          <small>
            Opens your email application. Submissions are not stored on this
            website.
          </small>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Logo />
          <p>Your Vision. Our Technology. Shared Progress.</p>
          <span className="footer-location">
            Business Technology & Digital Solutions
            <br />
            Port Harcourt, Nigeria · Serving Africa
            <br />
            <br />
            Tel: +234 805 883 8814 I +234 707 234 1145
          </span>
        </div>
        <div>
          <b>EXPLORE</b>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#products">Products</a>
        </div>
        <div>
          <b>CONNECT</b>
          <a href="#contact">
            Start a project <ArrowUpRight size={14} />
          </a>
          <a href="mailto:info@gnosixtech.online">info@gnosixtech.online</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} GnosixTech. All rights reserved.
        </span>
        <span>
          Business Technology & Digital Solutions · Port Harcourt, Nigeria Tel:
          +234 805 883 8814 I +234 707 234 1145
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

function ScrollEffects() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      ".reveal:not(.is-visible)",
    );
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -45px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <>
      <ScrollEffects />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <MotionFeature />
        <Solutions />
        <Pricing onSelectService={setSelectedService} />
        <Products />
        <Approach />
        <Why />
        <Contact selectedService={selectedService} />
      </main>
      <Footer />
      <a className="back-top" href="#home" aria-label="Back to top">
        <MousePointer2 size={17} />
      </a>
    </>
  );
}
