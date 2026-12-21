import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const ContactSection = lazy(() => import('../sections/Contact'));
const Footer = lazy(() => import('../sections/Footer'));

const SectionFallback = () => (
    <div style={{ minHeight: '30vh', width: '100%' }} aria-hidden="true" />
);

interface PageProps {
    theme: 'light' | 'dark';
}

const ContactPage: React.FC<PageProps> = ({ theme }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', backgroundColor: 'var(--bg-color)' }}
        >
            <main style={{ padding: 'var(--header-height) 0 0', backgroundColor: 'var(--bg-color)' }}>
                <Helmet>
                    <title>Contact | Md Badal Islam — Get In Touch</title>
                    <meta name="description" content="Reach out to Md Badal Islam for Google Ads, Meta Ads, TikTok Ads, Conversion Tracking, Server-Side Tracking, GTM, or GA4 analytics audits." />
                    <link rel="canonical" href="https://portfolio-badal-islam.vercel.app/contact" />
                    <meta property="og:title" content="Contact Md Badal Islam" />
                    <meta property="og:description" content="Reach out for Google Ads, Meta Ads, TikTok Ads, Conversion Tracking, Server-Side Tracking, GTM, or GA4 analytics." />
                    <meta property="og:url" content="https://portfolio-badal-islam.vercel.app/contact" />
                    <meta name="twitter:title" content="Contact Md Badal Islam" />
                    <meta name="twitter:description" content="Reach out for Google Ads, Meta Ads, TikTok Ads, Conversion Tracking, Server-Side Tracking, GTM, or GA4 analytics." />
                </Helmet>
                <Suspense fallback={<SectionFallback />}>
                    <ContactSection theme={theme} variant="classic" />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Footer theme={theme} />
                </Suspense>
            </main>
        </motion.div>
    );
};

export default ContactPage;
