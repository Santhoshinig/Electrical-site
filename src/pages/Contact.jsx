import React from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';

const Contact = () => (
    <>
        <div className="page-header">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="bc-sep">›</span>
                    <span>Contact</span>
                </div>
                <h1>Get In Touch</h1>
                <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '10px', maxWidth: '550px' }}>
                    We respond to all enquiries within one business day. Tell us about your project and we'll put together a tailored proposal.
                </p>
            </div>
        </div>

        <section className="section">
            <div className="container">
                <div className="contact-layout">
                    {/* Info Panel */}
                    <div className="contact-panel">
                        <h3>Contact Information</h3>
                        <p>Our engineering team is available Monday to Friday, 08:30–17:30. For urgent matters, please call us directly.</p>

                        <div className="contact-items">
                            <div className="contact-item">
                                <div className="ci-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                        <circle cx="12" cy="10" r="3"/>
                                    </svg>
                                </div>
                                <div className="ci-text">
                                    <h4>Our Office</h4>
                                    <p>Innovation House, Technology Park<br />Birmingham, B15 2GR<br />United Kingdom</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="ci-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.76-.76a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                                    </svg>
                                </div>
                                <div className="ci-text">
                                    <h4>Telephone</h4>
                                    <p><a href="tel:+441234567890">+44 (0) 1234 567890</a></p>
                                    <p style={{ marginTop: '4px', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>Mon–Fri 08:30–17:30</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="ci-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                        <polyline points="22,6 12,13 2,6"/>
                                    </svg>
                                </div>
                                <div className="ci-text">
                                    <h4>Email</h4>
                                    <p><a href="mailto:info@voltgrid-engineering.co.uk">info@voltgrid-engineering.co.uk</a></p>
                                    <p style={{ marginTop: '4px' }}><a href="mailto:projects@voltgrid-engineering.co.uk">projects@voltgrid-engineering.co.uk</a></p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="ci-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                </div>
                                <div className="ci-text">
                                    <h4>Office Hours</h4>
                                    <p>Monday – Friday: 08:30 – 17:30</p>
                                    <p>Weekend: Closed</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-row">
                            <h4>Follow Us</h4>
                            <div className="social-icons">
                                <a href="#" className="social-btn" aria-label="LinkedIn">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                                        <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                                    </svg>
                                </a>
                                <a href="#" className="social-btn" aria-label="Twitter">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                                    </svg>
                                </a>
                                <a href="#" className="social-btn" aria-label="Email">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                        <polyline points="22,6 12,13 2,6"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="form-card">
                        <ContactForm />
                    </div>
                </div>

                {/* Map */}
                <div className="map-area">
                    <div className="map-inner">
                        {/* Grid lines background for map feel */}
                        <div className="map-pin" />
                        <div className="map-text">VoltGrid Engineering Ltd</div>
                        <div className="map-sub">Innovation House, Birmingham, B15 2GR</div>
                        <div style={{
                            marginTop: '16px', fontSize: '0.8rem', color: 'var(--clr-text-muted)',
                            display: 'flex', alignItems: 'center', gap: '6px'
                        }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                            Near Birmingham New Street · 5 min walk
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Quick contact methods strip */}
        <section className="section section-alt" style={{ paddingTop: '0', paddingBottom: '70px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                    {[
                        { label: 'Response Time', value: '< 1 Business Day', icon: '⚡' },
                        { label: 'Free Consultation', value: 'Initial Call Free', icon: '📞' },
                        { label: 'Quote Turnaround', value: '2–3 Working Days', icon: '📋' },
                        { label: 'UK-Wide Service', value: 'We Travel to You', icon: '🇬🇧' },
                    ].map(item => (
                        <div key={item.label} style={{
                            background: 'white', border: '1px solid var(--clr-border)',
                            borderRadius: 'var(--radius-lg)', padding: '28px 24px',
                            textAlign: 'center', boxShadow: 'var(--shadow-xs)'
                        }}>
                            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{item.icon}</div>
                            <div style={{ fontFamily: 'var(--ff-heading)', fontWeight: 700, color: 'var(--clr-primary)', fontSize: '1.05rem', marginBottom: '4px' }}>{item.value}</div>
                            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--clr-text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{item.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </>
);

export default Contact;
