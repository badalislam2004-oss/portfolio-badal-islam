import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/services';

interface ServiceDetailPageProps {
    theme: 'light' | 'dark';
}

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ theme }) => {
    const { slug } = useParams<{ slug: string }>();
    const service = servicesData.find((s) => s.slug === slug);

    useEffect(() => {
        if (!service) return;
        document.title = service.seoTitle;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', service.seoDescription);
        }
    }, [service]);

    if (!service) {
        return <Navigate to="/services" replace />;
    }

    const relatedServices = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.seoDescription,
        provider: {
            '@type': 'Person',
            name: 'Md Badal Islam',
            url: 'https://portfolio-badal-islam.vercel.app'
        },
        areaServed: 'Worldwide',
        serviceType: service.category
    };

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
                minHeight: '100vh',
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                paddingTop: '130px'
            }}
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 clamp(20px, 5vw, 48px) 100px' }}>
                {/* Breadcrumb */}
                <Link
                    to="/services"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        color: 'var(--accent-color)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '28px'
                    }}
                >
                    <span aria-hidden="true">←</span>
                    <span>All Services</span>
                </Link>

                {/* Hero */}
                <header style={{ marginBottom: '48px' }}>
                    <span style={{
                        display: 'inline-block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-color)',
                        marginBottom: '12px',
                        fontWeight: 600
                    }}>
                        {service.category}
                    </span>

                    <h1 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: 'clamp(36px, 6vw, 64px)',
                        fontWeight: 700,
                        lineHeight: 1.02,
                        letterSpacing: '-0.03em',
                        margin: '0 0 18px 0'
                    }}>
                        {service.title}
                    </h1>

                    <p style={{
                        fontSize: 'clamp(16px, 2vw, 20px)',
                        lineHeight: 1.6,
                        opacity: 0.82,
                        margin: '0 0 28px 0',
                        maxWidth: '760px'
                    }}>
                        {service.summary}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                        <Link
                            to="/contact"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '14px 28px',
                                borderRadius: '999px',
                                backgroundColor: 'var(--accent-color)',
                                color: theme === 'dark' ? '#050806' : '#ffffff',
                                textDecoration: 'none',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '12px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase'
                            }}
                        >
                            <span>Get Growth Audit</span>
                            <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </header>

                {/* Metrics */}
                <section style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '16px',
                    marginBottom: '56px'
                }}>
                    {service.metrics.map((m) => (
                        <div
                            key={m.label}
                            style={{
                                padding: '20px 22px',
                                borderRadius: '14px',
                                border: '1px solid var(--border-color)',
                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'
                            }}
                        >
                            <div style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11px',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                opacity: 0.6,
                                marginBottom: '6px'
                            }}>
                                {m.label}
                            </div>
                            <div style={{
                                fontFamily: 'var(--font-primary)',
                                fontSize: '22px',
                                fontWeight: 700,
                                color: 'var(--accent-color)'
                            }}>
                                {m.value}
                            </div>
                        </div>
                    ))}
                </section>

                {/* Deliverables */}
                <section style={{ marginBottom: '56px' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '26px',
                        fontWeight: 700,
                        marginBottom: '20px'
                    }}>
                        What&apos;s Included
                    </h2>
                    <div style={{ display: 'grid', gap: '12px' }}>
                        {service.deliverables.map((item) => (
                            <div
                                key={item}
                                style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '12px',
                                    padding: '14px 18px',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border-color)'
                                }}
                            >
                                <span aria-hidden="true" style={{ color: 'var(--accent-color)', flexShrink: 0, fontWeight: 700 }}>✓</span>
                                <span style={{ fontSize: '15px', lineHeight: 1.5 }}>{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Process */}
                <section style={{ marginBottom: '56px' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '26px',
                        fontWeight: 700,
                        marginBottom: '20px'
                    }}>
                        Execution Process
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '16px'
                    }}>
                        {service.process.map((p) => (
                            <div
                                key={p.step}
                                style={{
                                    padding: '22px',
                                    borderRadius: '14px',
                                    border: '1px solid var(--border-color)'
                                }}
                            >
                                <div style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '12px',
                                    fontWeight: 700,
                                    color: 'var(--accent-color)',
                                    marginBottom: '8px'
                                }}>
                                    {p.step}
                                </div>
                                <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.8, margin: 0 }}>
                                    {p.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQs */}
                <section style={{ marginBottom: '64px' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '26px',
                        fontWeight: 700,
                        marginBottom: '20px'
                    }}>
                        Frequently Asked Questions
                    </h2>
                    <div style={{ display: 'grid', gap: '14px' }}>
                        {service.faqs.map((faq) => (
                            <div
                                key={faq.q}
                                style={{
                                    padding: '20px 22px',
                                    borderRadius: '14px',
                                    border: '1px solid var(--border-color)'
                                }}
                            >
                                <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 8px 0' }}>
                                    {faq.q}
                                </h3>
                                <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.78, margin: 0 }}>
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Related Services */}
                <section>
                    <h2 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '22px',
                        fontWeight: 700,
                        marginBottom: '18px'
                    }}>
                        Explore Other Services
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '16px'
                    }}>
                        {relatedServices.map((rel) => (
                            <Link
                                key={rel.slug}
                                to={`/services/${rel.slug}`}
                                style={{
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    padding: '18px 20px',
                                    borderRadius: '14px',
                                    border: '1px solid var(--border-color)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                <div>
                                    <div style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '10px',
                                        color: 'var(--accent-color)',
                                        textTransform: 'uppercase',
                                        marginBottom: '4px'
                                    }}>
                                        {rel.category}
                                    </div>
                                    <div style={{ fontWeight: 600, fontSize: '15px' }}>{rel.title}</div>
                                </div>
                                <span aria-hidden="true" style={{ color: 'var(--accent-color)' }}>↗</span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

        </motion.main>
    );
};

export default ServiceDetailPage;
