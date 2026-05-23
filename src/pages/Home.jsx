import React from 'react';
import { Link } from 'react-router-dom';
import WindmillAnimation from '../components/WindmillAnimation';
import StatsCounter from '../components/StatsCounter';
import Testimonials from '../components/Testimonials';
import heroImg from '../assets/hero_substation.png';

const sectors = [
    {
        name: 'Transmission & Distribution',
        desc: 'High-voltage network planning, power flow analysis, and substation design for grid operators.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>
    },
    {
        name: 'Data Centres',
        desc: 'Resilient power system design, UPS coordination, and fault level assessment for critical facilities.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
    },
    {
        name: 'BESS & Renewables',
        desc: 'Grid connection studies, protection coordination, and compliance reviews for wind, solar, and battery storage.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    },
    {
        name: 'Offshore Oil & Gas',
        desc: 'Offshore platform power systems, hazardous area classification, and marine electrical design.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>
    },
    {
        name: 'Heavy Industry',
        desc: 'Motor load studies, harmonic analysis, and power quality assessments for manufacturing plants.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 20h20M4 20V10l4-4 4 4V6l4-2v16"/></svg>
    },
    {
        name: 'Infrastructure',
        desc: 'Rail traction power systems, tunnel ventilation, and transport electrification projects.',
        icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v16M4 17l2-2m12 2l-2-2"/></svg>
    },
];

const services = [
    {
        title: 'Power System Studies',
        desc: 'Load flow, fault level, dynamic stability, and motor starting studies using industry-standard software.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    },
    {
        title: 'HV/LV Electrical Design',
        desc: 'Full electrical design packages from concept to IFC drawings, including single line diagrams and protection schemes.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
    },
    {
        title: 'Earthing & Lightning',
        desc: 'Site earthing modelling, touch and step voltage assessments, and BS EN 62305 lightning risk evaluations.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    },
    {
        title: 'Grid Code Compliance',
        desc: 'Connection applications, G99 compliance reviews, and reactive power capability assessments for generators.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
    },
    {
        title: 'Arc Flash Studies',
        desc: 'IEEE 1584 and IEC 62271 arc flash hazard analysis, PPE categorisation, and incident energy labelling.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    },
    {
        title: 'Protection Coordination',
        desc: 'Relay grading studies, time/current characteristic curves, and settings schedules for switchgear protection.',
        icon: <svg className="svc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    },
];

const Home = () => (
    <>
        {/* ── HERO ── */}
        <section className="hero" aria-label="Hero">
            <WindmillAnimation />
            <div className="container">
                <div className="hero-left">
                    <div className="hero-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                        Electrical Engineering Specialists
                    </div>
                    <h1 className="hero-title">
                        Power Solutions<br />
                        <span>Built to Last</span>
                    </h1>
                    <p className="hero-desc">
                        VoltGrid Engineering delivers expert power system studies, HV/LV design, and grid code compliance services to the UK energy and infrastructure sectors.
                    </p>
                    <div className="hero-actions">
                        <Link to="/services" className="btn btn-primary">Explore Services</Link>
                        <Link to="/contact" className="btn btn-outline">Get a Quote</Link>
                    </div>
                </div>

                <div className="hero-stats-card">
                    <StatsCounter target={150} label="Projects Completed" unit="+" />
                    <StatsCounter target={20} label="Years Experience" unit="+" />
                    <StatsCounter target={98} label="Client Satisfaction" unit="%" />
                    <StatsCounter target={35} label="Sector Clients" unit="+" />
                </div>
            </div>
        </section>

        {/* ── INTRO ── */}
        <section className="section" aria-label="About Introduction">
            <div className="container">
                <div className="intro-grid">
                    <div className="intro-image-wrap">
                        <img src={heroImg} alt="Electrical substation" />
                        <div className="intro-badge">
                            <div className="badge-number">ISO</div>
                            <div className="badge-label">9001 Certified</div>
                        </div>
                    </div>
                    <div className="intro-content">
                        <span className="intro-tag">Who We Are</span>
                        <h2>Independent Electrical Engineering, Delivered with Precision</h2>
                        <p>
                            VoltGrid Engineering is a specialist electrical engineering consultancy serving the UK energy, infrastructure, and industrial sectors. We combine deep technical expertise with practical, commercially aware solutions.
                        </p>
                        <p>
                            From initial concept through to construction and commissioning, our engineers provide comprehensive power system analysis and design services tailored to your project's specific requirements.
                        </p>
                        <div className="check-list">
                            {[
                                ['Chartered Engineers', 'All lead engineers are fully chartered (CEng, MIET).'],
                                ['Independent Advice', 'No commercial ties — objective, impartial recommendations.'],
                                ['Full Project Support', 'From feasibility to commissioning and beyond.'],
                            ].map(([title, text]) => (
                                <div className="check-item" key={title}>
                                    <div className="check-icon">
                                        <svg viewBox="0 0 24 24" fill="none"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <p><strong>{title}</strong> — {text}</p>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: '32px' }}>
                            <Link to="/about" className="btn btn-primary">Learn About Us</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* ── SECTORS ── */}
        <section className="section section-dark" aria-label="Sectors We Serve">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Sectors</span>
                    <h2>Industries We Serve</h2>
                    <p className="section-subtitle">From offshore platforms to onshore renewables, our engineers have deep sector knowledge across a broad range of industries.</p>
                </div>
                <div className="sectors-grid">
                    {sectors.map(s => (
                        <div className="sector-card" key={s.name}>
                            <div className="sector-icon-wrap">{s.icon}</div>
                            <div className="sector-name">{s.name}</div>
                            <p className="sector-desc-text">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ── SERVICES PREVIEW ── */}
        <section className="section" aria-label="Our Services">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">What We Do</span>
                    <h2>Our Engineering Services</h2>
                    <p className="section-subtitle">Comprehensive power system and electrical engineering consultancy services, delivered by experienced chartered engineers.</p>
                </div>
                <div className="services-home-grid">
                    {services.map((s, i) => (
                        <div className="service-card-home" key={s.title}>
                            <span className="svc-num">0{i + 1}</span>
                            {s.icon}
                            <h3 className="svc-title">{s.title}</h3>
                            <p className="svc-desc">{s.desc}</p>
                            <Link to="/services" className="svc-link">
                                Learn More
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                            </Link>
                        </div>
                    ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                    <Link to="/services" className="btn btn-primary">View All Services</Link>
                </div>
            </div>
        </section>

        {/* ── WHY US ── */}
        <section className="section section-alt" aria-label="Why Choose VoltGrid">
            <div className="container">
                <div className="why-grid">
                    <div className="why-content">
                        <span className="section-label">Why VoltGrid</span>
                        <h2>The Right Partner for Your Power Project</h2>
                        <p className="why-sub">We pride ourselves on delivering technically rigorous, commercially practical solutions that stand up to scrutiny. Our team brings the expertise, independence, and commitment your project demands.</p>
                        <div className="why-points">
                            {[
                                ['Accredited Expertise', 'CIBSE, IET, and ISO 9001 accredited. All senior engineers are CEng chartered.'],
                                ['Software-Led Analysis', 'ETAP, DIgSILENT PowerFactory, and CDEGS for accurate, bankable results.'],
                                ['Rapid Turnaround', 'Committed to efficient delivery without compromising technical quality.'],
                                ['Clear Deliverables', 'Professional reports and drawings accepted by DNOs, TSOs, and lenders worldwide.'],
                            ].map(([title, text], i) => (
                                <div className="why-point" key={title}>
                                    <div className="why-num">0{i + 1}</div>
                                    <div className="why-info">
                                        <h4>{title}</h4>
                                        <p>{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="why-image-mosaic">
                        <div className="mosaic-img tall">
                            <img src={heroImg} alt="Engineering work" style={{ height: '100%', minHeight: '220px' }} />
                        </div>
                        <div className="mosaic-img">
                            <div style={{ height: '100%', minHeight: '160px', background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0' }}>
                                <div style={{ textAlign: 'center', padding: '20px' }}>
                                    <div style={{ fontSize: '2.6rem', fontWeight: 800, color: 'var(--clr-accent)', fontFamily: 'var(--ff-heading)' }}>CEng</div>
                                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--clr-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Chartered Engineers</div>
                                </div>
                            </div>
                        </div>
                        <div className="mosaic-img">
                            <div style={{ height: '100%', minHeight: '160px', background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0' }}>
                                <div style={{ textAlign: 'center', padding: '20px' }}>
                                    <div style={{ fontSize: '2.6rem', fontWeight: 800, color: '#22c55e', fontFamily: 'var(--ff-heading)' }}>ISO</div>
                                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--clr-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>9001 Quality</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <Testimonials />

        {/* ── ACCREDITATIONS ── */}
        <section className="section" aria-label="Accreditations">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Credentials</span>
                    <h2>Accreditations & Memberships</h2>
                    <p className="section-subtitle">Our quality, expertise, and professional standing are verified by leading industry bodies.</p>
                </div>
                <div className="accred-strip">
                    {[
                        { title: 'IET', sub: 'Institution of Engineering & Technology' },
                        { title: 'CIBSE', sub: 'Chartered Institution of Building Services' },
                        { title: 'ISO', sub: '9001:2015 Quality Management System' },
                        { title: 'CEng', sub: 'Chartered Engineer — Engineering Council' },
                    ].map(a => (
                        <div className="accred-tile" key={a.title}>
                            <div className="accred-title">{a.title}</div>
                            <div className="accred-sub">{a.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ── CTA ── */}
        <div className="cta-band">
            <div className="container">
                <div>
                    <h3>Ready to Discuss Your Project?</h3>
                    <p>Contact our engineering team today for an initial consultation and proposal. We respond to all enquiries within one business day.</p>
                </div>
                <Link to="/contact" className="btn-white">Get in Touch →</Link>
            </div>
        </div>
    </>
);

export default Home;
