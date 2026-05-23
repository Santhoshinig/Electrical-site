import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero_substation.png';

const team = [
    { name: 'Dr. Andrew Clarke', role: 'Managing Director & Principal Engineer', qual: 'PhD, CEng, FIET', desc: 'Over 25 years in power systems analysis, grid code compliance, and HV network design across the UK and Europe.' },
    { name: 'Sarah Patel', role: 'Senior Electrical Engineer', qual: 'MEng, CEng, MIET', desc: 'Specialist in protection coordination, arc flash studies, and offshore electrical design for oil & gas installations.' },
    { name: 'James Okafor', role: 'Power Systems Analyst', qual: 'BEng, AMIElecE', desc: 'Expert in DIgSILENT PowerFactory and ETAP modelling, with extensive BESS and renewable energy project experience.' },
    { name: 'Emily Watson', role: 'Project Manager', qual: 'MSc, PMP, MAPM', desc: 'Manages complex multi-discipline projects from concept to completion, ensuring on-time, on-budget delivery.' },
];

const values = [
    { title: 'Technical Excellence', desc: 'We apply the highest standards of engineering rigour to every project, backed by accredited qualifications and proven methodology.', icon: '⚡' },
    { title: 'Independence', desc: 'As a wholly independent consultancy, we provide objective advice free from supplier or contractor commercial bias.', icon: '🎯' },
    { title: 'Client Partnership', desc: 'We work as an extension of your team, building lasting relationships based on trust, transparency, and consistent delivery.', icon: '🤝' },
    { title: 'Sustainability', desc: 'We actively support the energy transition, with deep expertise in renewable energy, BESS, and low-carbon power systems.', icon: '🌱' },
];

const About = () => (
    <>
        <div className="page-header">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="bc-sep">›</span>
                    <span>About Us</span>
                </div>
                <h1>About VoltGrid Engineering</h1>
                <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '10px', maxWidth: '600px' }}>
                    Independent electrical engineering consultants with over two decades of expertise across the UK energy and infrastructure landscape.
                </p>
            </div>
        </div>

        {/* Story */}
        <section className="section">
            <div className="container">
                <div className="intro-grid">
                    <div className="intro-image-wrap">
                        <img src={heroImg} alt="VoltGrid Engineering team at work" />
                        <div className="intro-badge">
                            <div className="badge-number">20+</div>
                            <div className="badge-label">Years in Business</div>
                        </div>
                    </div>
                    <div className="intro-content">
                        <span className="intro-tag">Our Story</span>
                        <h2>Specialist Expertise Since 2004</h2>
                        <p>VoltGrid Engineering was founded by chartered engineers who recognised a gap in the market for independent, technically rigorous electrical consultancy. Since our founding, we have grown into a respected firm trusted by major utilities, developers, and industrial operators.</p>
                        <p>We work on projects ranging from small industrial installations to large-scale grid infrastructure, bringing the same commitment to quality and accuracy to every engagement.</p>
                        <div className="check-list">
                            {[
                                ['UK-Wide Coverage', 'Offices in Birmingham, with active projects across England, Scotland, and Wales.'],
                                ['Diverse Portfolio', 'Over 150 projects completed across 6+ sectors and 10+ countries.'],
                                ['Qualified Team', 'Every engineer holds recognised professional qualifications and sector experience.'],
                            ].map(([title, text]) => (
                                <div className="check-item" key={title}>
                                    <div className="check-icon">
                                        <svg viewBox="0 0 24 24" fill="none"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <p><strong>{title}</strong> — {text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Values */}
        <section className="section section-alt">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Our Values</span>
                    <h2>What Drives Us</h2>
                    <p className="section-subtitle">Our culture is built on a foundation of engineering integrity, commercial awareness, and a genuine commitment to our clients' success.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '26px' }}>
                    {values.map(v => (
                        <div key={v.title} style={{
                            background: 'white', border: '1px solid var(--clr-border)',
                            borderRadius: 'var(--radius-lg)', padding: '34px 28px',
                            boxShadow: 'var(--shadow-xs)', transition: 'var(--trans-normal)'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{v.icon}</div>
                            <h4 style={{ color: 'var(--clr-primary)', marginBottom: '10px', fontFamily: 'var(--ff-heading)' }}>{v.title}</h4>
                            <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.88rem', lineHeight: '1.6' }}>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Team */}
        <section className="section">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Our Team</span>
                    <h2>Meet the Engineers</h2>
                    <p className="section-subtitle">Our team of chartered engineers and technical specialists brings deep expertise across all aspects of electrical engineering.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '26px' }}>
                    {team.map(m => (
                        <div key={m.name} style={{
                            background: 'white', border: '1px solid var(--clr-border)',
                            borderRadius: 'var(--radius-lg)', padding: '34px 28px',
                            boxShadow: 'var(--shadow-xs)', transition: 'var(--trans-normal)'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; }}
                        >
                            <div style={{
                                width: '58px', height: '58px', borderRadius: '50%',
                                background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.4rem', fontWeight: 800, color: 'var(--clr-accent)',
                                fontFamily: 'var(--ff-heading)', marginBottom: '18px',
                                border: '2px solid rgba(59,130,246,0.12)'
                            }}>
                                {m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <h4 style={{ color: 'var(--clr-primary)', fontFamily: 'var(--ff-heading)', fontSize: '1.05rem', marginBottom: '4px' }}>{m.name}</h4>
                            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--clr-accent)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{m.role}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--clr-text-muted)', marginBottom: '12px', fontWeight: 600 }}>{m.qual}</div>
                            <p style={{ fontSize: '0.86rem', color: 'var(--clr-text-muted)', lineHeight: '1.55' }}>{m.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Accreditations */}
        <section className="section section-alt">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Quality Assurance</span>
                    <h2>Accreditations & Standards</h2>
                    <p className="section-subtitle">Our quality management systems and professional memberships underpin every project we deliver.</p>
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

        {/* CTA */}
        <div className="cta-band">
            <div className="container">
                <div>
                    <h3>Want to Work With Our Team?</h3>
                    <p>We're always interested in discussing new projects and opportunities. Get in touch to arrange an initial consultation.</p>
                </div>
                <Link to="/contact" className="btn-white">Contact Us →</Link>
            </div>
        </div>
    </>
);

export default About;
