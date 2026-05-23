import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero_substation.png';

const sectors = [
    {
        name: 'Transmission & Distribution',
        desc: 'We support national grid operators, DNOs, and IDNOs with power flow studies, network planning, and substation design. From 11kV distribution networks to 400kV transmission infrastructure, our engineers deliver technically rigorous analysis that meets regulatory and grid code requirements.',
        tags: ['Load Flow Studies', 'Substation Design', 'Protection Grading', 'Cable Route Surveys'],
    },
    {
        name: 'Data Centres',
        desc: 'Data centres demand absolute power resilience. We specialise in N+1 and 2N power system design, UPS coordination, fault level assessment, and switchgear protection for critical facilities. Our studies ensure compliance with Tier III and Tier IV infrastructure requirements.',
        tags: ['UPS & Battery Design', 'Fault Level Studies', 'Resilience Analysis', 'Arc Flash Studies'],
    },
    {
        name: 'BESS & Renewables',
        desc: 'The energy transition demands specialist expertise. We support wind, solar, and battery energy storage projects from grid connection feasibility through to G99 compliance, protection design, and commissioning engineering. We have experience with projects from 1MW to over 500MW.',
        tags: ['Grid Connection Studies', 'G99 Compliance', 'BESS Integration', 'Harmonic Studies'],
    },
    {
        name: 'Offshore Oil & Gas',
        desc: 'Offshore electrical systems operate in some of the most challenging environments on earth. Our engineers have extensive experience in platform power system design, hazardous area classification, marine electrical safety assessments, and offshore installation analysis.',
        tags: ['Platform Power Systems', 'Hazardous Area', 'ATEX Compliance', 'UPS & Critical Power'],
    },
    {
        name: 'Heavy Industry',
        desc: 'Industrial facilities place unique demands on electrical infrastructure. We deliver motor starting studies, harmonic analysis, power factor correction design, and power quality assessments for manufacturing, processing, and mining clients worldwide.',
        tags: ['Motor Starting Studies', 'Harmonic Analysis', 'Power Factor Correction', 'Power Quality'],
    },
    {
        name: 'Rail & Infrastructure',
        desc: 'Electrified transport infrastructure requires specialist electrical engineering. Our team has delivered traction power studies, tunnel ventilation system design, and signalling power supply assessments for rail operators and transport authorities.',
        tags: ['Traction Power Studies', 'Tunnel Ventilation', 'Signalling Power', 'EMC Studies'],
    },
];

const Sectors = () => (
    <>
        <div className="page-header">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="bc-sep">›</span>
                    <span>Sectors</span>
                </div>
                <h1>Sectors We Serve</h1>
                <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '10px', maxWidth: '600px' }}>
                    Deep sector expertise across energy, infrastructure, and industry — delivering solutions that work in the real world.
                </p>
            </div>
        </div>

        <section className="section">
            <div className="container">
                <div className="section-title-wrap">
                    <span className="section-label">Our Sectors</span>
                    <h2>Industry-Specific Expertise</h2>
                    <p className="section-subtitle">We don't just understand electrical engineering — we understand the industries we work in and the specific challenges each sector presents.</p>
                </div>

                <div className="sectors-page-grid">
                    {sectors.map(s => (
                        <div className="sector-card-page" key={s.name}>
                            <div className="sector-img-wrap">
                                <img src={heroImg} alt={s.name} />
                            </div>
                            <div className="sector-body">
                                <h3>{s.name}</h3>
                                <p>{s.desc}</p>
                                <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {s.tags.map(tag => (
                                        <span key={tag} style={{
                                            fontSize: '0.73rem', fontWeight: 700,
                                            background: 'rgba(59,130,246,0.07)',
                                            border: '1px solid rgba(59,130,246,0.14)',
                                            color: 'var(--clr-accent)',
                                            padding: '4px 12px',
                                            borderRadius: 'var(--radius-full)',
                                            letterSpacing: '0.3px'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Why our sector knowledge matters */}
        <section className="section section-alt">
            <div className="container">
                <div className="intro-grid">
                    <div className="intro-content">
                        <span className="intro-tag">Sector Knowledge</span>
                        <h2>Understanding Your World Makes Better Engineering</h2>
                        <p>Generic electrical engineering advice is rarely sufficient for complex sector-specific projects. Our consultants develop genuine expertise in the industries they serve, allowing us to anticipate challenges, apply relevant standards, and communicate effectively with your project team.</p>
                        <p>We actively invest in continuing professional development and industry engagement so our sector knowledge stays current — particularly important in fast-moving sectors like BESS and offshore wind.</p>
                        <div style={{ marginTop: '28px' }}>
                            <Link to="/contact" className="btn btn-primary">Discuss Your Sector Project</Link>
                        </div>
                    </div>
                    <div className="intro-image-wrap">
                        <img src={heroImg} alt="Sector expertise" />
                        <div className="intro-badge">
                            <div className="badge-number">6+</div>
                            <div className="badge-label">Sectors Served</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div className="cta-band">
            <div className="container">
                <div>
                    <h3>Working in a Specialist Sector?</h3>
                    <p>Tell us about your project and we'll explain how our sector-specific expertise can benefit your team.</p>
                </div>
                <Link to="/contact" className="btn-white">Get in Touch →</Link>
            </div>
        </div>
    </>
);

export default Sectors;
