import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero_substation.png';

const services = [
    {
        num: '01',
        label: 'Analysis',
        title: 'Power System Studies',
        desc: 'Our power system studies provide comprehensive analysis of electrical networks to ensure safe, reliable, and efficient operation. We deliver bankable results accepted by DNOs, TSOs, and independent lenders.',
        features: [
            'Load flow and voltage profile studies',
            'Fault level and short-circuit analysis',
            'Dynamic stability and transient studies',
            'Motor starting and harmonic analysis',
            'Power quality and reactive power assessments',
        ],
        software: 'ETAP, DIgSILENT PowerFactory',
    },
    {
        num: '02',
        label: 'Design',
        title: 'HV/LV Electrical Design',
        desc: 'We provide full electrical design packages from concept through to IFC-quality construction drawings. Our designs comply with BS 7671, IEC 60364, and relevant DNO standards.',
        features: [
            'Single line diagram preparation',
            'HV switchgear and transformer sizing',
            'Cable sizing and routing design',
            'Protection relay specification',
            'Battery and UPS system design',
        ],
        software: 'AutoCAD, Amtech, ProDesign',
    },
    {
        num: '03',
        label: 'Earthing',
        title: 'Earthing & Lightning Protection',
        desc: 'Accurate earthing system design is critical to personnel safety and equipment protection. We use advanced simulation tools to model complex earthing systems and assess touch and step voltage risks.',
        features: [
            'Site earthing grid modelling and design',
            'Touch and step voltage assessments',
            'Earth potential rise (EPR) studies',
            'BS EN 62305 lightning risk assessment',
            'Bonding and equipotential zone design',
        ],
        software: 'CDEGS, SES Software',
    },
    {
        num: '04',
        label: 'Compliance',
        title: 'Grid Code Compliance',
        desc: 'Navigating grid code requirements can be complex. Our team has extensive experience with the Grid Code, Distribution Code, Engineering Recommendation G99, and equivalent standards.',
        features: [
            'G99 / G100 compliance applications',
            'Reactive power capability assessments',
            'Frequency response capability studies',
            'Connection impact assessments',
            'Distributed generation compliance reviews',
        ],
        software: 'PowerFactory, PSSE',
    },
    {
        num: '05',
        label: 'Safety',
        title: 'Arc Flash Studies',
        desc: 'Arc flash incidents are one of the most serious electrical hazards. We carry out IEEE 1584-compliant arc flash hazard studies to protect your personnel and meet your statutory safety obligations.',
        features: [
            'IEEE 1584:2018 incident energy calculations',
            'Arc flash boundary determination',
            'PPE category recommendations',
            'Equipment labelling schedules',
            'Working practices and safety advice',
        ],
        software: 'SKM Power*Tools, ETAP',
    },
    {
        num: '06',
        label: 'Protection',
        title: 'Protection Coordination',
        desc: 'A well-coordinated protection scheme minimises fault damage and system downtime. We produce detailed relay grading studies and settings schedules to ensure your protection operates correctly.',
        features: [
            'Overcurrent and earth fault grading',
            'Time-current characteristic curves',
            'Relay settings schedules',
            'Differential and distance protection design',
            'Protection philosophy development',
        ],
        software: 'ETAP, PowerFactory, Ecodial',
    },
];

const Services = () => (
    <>
        <div className="page-header">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="bc-sep">›</span>
                    <span>Services</span>
                </div>
                <h1>Our Engineering Services</h1>
                <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '10px', maxWidth: '600px' }}>
                    Comprehensive power system and electrical engineering consultancy, delivered by experienced chartered engineers.
                </p>
            </div>
        </div>

        <section className="section">
            <div className="container">
                <div className="services-list">
                    {services.map((s, i) => (
                        <div className="service-row" key={s.title}>
                            <div className="service-row-content">
                                <span className="section-label">{s.num} — {s.label}</span>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                                <ul className="feat-list">
                                    {s.features.map(f => (
                                        <li className="feat-item" key={f}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.14)',
                                    borderRadius: 'var(--radius-md)', padding: '8px 16px',
                                    fontSize: '0.8rem', fontWeight: 600, color: 'var(--clr-text-muted)',
                                    marginBottom: '26px'
                                }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                                    Software: {s.software}
                                </div>
                                <br />
                                <Link to="/contact" className="btn btn-primary">Enquire About This Service</Link>
                            </div>
                            <div className="service-row-img">
                                <img src={heroImg} alt={s.title} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <div className="cta-band">
            <div className="container">
                <div>
                    <h3>Need a Bespoke Engineering Solution?</h3>
                    <p>Our team can tailor a scope of work to your exact requirements. Contact us to discuss your project in detail.</p>
                </div>
                <Link to="/contact" className="btn-white">Start a Conversation →</Link>
            </div>
        </div>
    </>
);

export default Services;
