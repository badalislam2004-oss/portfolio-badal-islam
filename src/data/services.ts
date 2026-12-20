export interface ServiceItem {
    slug: string;
    title: string;
    tagline: string;
    category: 'Paid Acquisition' | 'Analytics & Tracking';
    seoTitle: string;
    seoDescription: string;
    summary: string;
    deliverables: string[];
    process: { step: string; detail: string }[];
    metrics: { label: string; value: string }[];
    faqs: { q: string; a: string }[];
}

export const servicesData: ServiceItem[] = [
    {
        slug: 'google-ads-management',
        title: 'Google Ads & Search',
        tagline: 'Capture high-intent buyers with precision Search, Shopping, and Performance Max campaigns.',
        category: 'Paid Acquisition',
        seoTitle: 'Google Ads Management & PPC Services | Md Badal Islam',
        seoDescription: 'Data-driven Google Ads management including Search, Performance Max (Standard & Feed Only), Google Shopping, and YouTube Ads to scale profitable ROAS.',
        summary: 'Full-funnel Google Ads management engineered to capture high-intent search demand, eliminate wasted ad spend with tight negative-keyword control, and scale profitable eCommerce and lead generation campaigns.',
        deliverables: [
            'Search, Performance Max (Standard & Feed Only), Shopping & YouTube Ads setup',
            'Granular keyword research & negative keyword exclusion lists',
            'Google Merchant Center feed optimization & product-level bidding',
            'Ad copy testing, responsive search ads & extension optimization',
            'Weekly ROAS, CPA & search-term performance reporting'
        ],
        process: [
            { step: '01. Account & Funnel Audit', detail: 'Analyze historical spend, search terms, conversion tracking accuracy, and landing page intent.' },
            { step: '02. Campaign Architecture', detail: 'Structure high-intent Search, Shopping, and P-Max campaigns with clean budget segmentation.' },
            { step: '03. Bid & Feed Optimization', detail: 'Refine bidding strategies, negative keywords, and Merchant Center feeds to lower CPA.' },
            { step: '04. Profitable Scaling', detail: 'Scale winning campaigns and keywords while maintaining target ROAS.' }
        ],
        metrics: [
            { label: 'Target ROAS Focus', value: '5x Avg' },
            { label: 'Campaign Types', value: 'Search / P-Max / YT' },
            { label: 'Tracking', value: 'Enhanced Conv.' }
        ],
        faqs: [
            { q: 'Do you manage both Standard and Feed-Only Performance Max?', a: 'Yes. Depending on your SKU count and creative assets, I structure either Feed-Only P-Max for pure Shopping intent or Standard P-Max with segmented asset groups.' },
            { q: 'How do you prevent wasted ad spend?', a: 'Through strict negative-keyword lists, search-term mining, placement exclusions, and accurate Enhanced Conversion tracking.' }
        ]
    },
    {
        slug: 'meta-ads-management',
        title: 'Meta Ads (FB & IG)',
        tagline: 'Scale Facebook & Instagram revenue with structured creative testing and CBO/ABO scaling.',
        category: 'Paid Acquisition',
        seoTitle: 'Meta Ads Management (Facebook & Instagram) | Md Badal Islam',
        seoDescription: 'Full-funnel Meta Ads management for eCommerce and lead generation. Structured creative testing, Advantage+ Shopping, and Meta CAPI tracking.',
        summary: 'Full-funnel Meta Ads strategy combining structured creative testing, Advantage+ Shopping campaigns, and reliable Meta Conversions API (CAPI) data to drive predictable customer acquisition.',
        deliverables: [
            'Full-funnel campaign architecture (TOF, MOF, BOF & Advantage+)',
            'Structured creative testing frameworks (hooks, angles, formats)',
            'CBO & ABO scaling strategies for winning ad sets',
            'Custom & Lookalike audience engineering',
            'Meta Pixel + Server-Side CAPI deduplication'
        ],
        process: [
            { step: '01. Audience & Creative Audit', detail: 'Review past ad performance, winning hooks, and funnel drop-off points.' },
            { step: '02. Testing Sandbox', detail: 'Launch isolated creative tests to identify high-CTR, low-CPA winners.' },
            { step: '03. Funnel & Retargeting', detail: 'Build dynamic product retargeting and mid-funnel social proof sequences.' },
            { step: '04. CBO Scaling', detail: 'Consolidate winning creatives into CBO and Advantage+ campaigns for scale.' }
        ],
        metrics: [
            { label: 'Attribution', value: 'Pixel + CAPI' },
            { label: 'Scaling Model', value: 'CBO / Advantage+' },
            { label: 'Focus', value: 'ROAS & MER' }
        ],
        faqs: [
            { q: 'How do you handle iOS 14+ tracking limitations?', a: 'Every Meta Ads engagement pairs browser Pixel events with Server-Side Conversions API (CAPI) and proper event deduplication.' },
            { q: 'Do you work with both eCommerce and Lead Gen?', a: 'Yes, I manage Meta Ads for Shopify/WooCommerce brands as well as B2B and local lead generation.' }
        ]
    },
    {
        slug: 'tiktok-ads-marketing',
        title: 'TikTok Marketing',
        tagline: 'High-velocity TikTok Ads and UGC funnel architecture built to convert.',
        category: 'Paid Acquisition',
        seoTitle: 'TikTok Ads & Marketing Services | Md Badal Islam',
        seoDescription: 'High-converting TikTok Ads management, Spark Ads, UGC hook testing, and TikTok Events API tracking for eCommerce and brands.',
        summary: 'High-velocity TikTok Ads management focused on thumb-stopping 2-second hooks, Spark Ads amplification, and TikTok Events API tracking to turn short-form attention into measurable sales.',
        deliverables: [
            'TikTok Ads Manager campaign setup & audience targeting',
            'Spark Ads & UGC creative hook testing',
            'TikTok Shop & eCommerce catalog integration',
            'TikTok Pixel + Events API server-side tracking',
            'Rapid creative iteration & CPA optimization'
        ],
        process: [
            { step: '01. Hook & Creative Strategy', detail: 'Identify native TikTok angles and 2-second visual hooks tailored to your niche.' },
            { step: '02. Campaign Launch', detail: 'Deploy broad and interest-stacked ad groups with Spark Ads.' },
            { step: '03. Events API Verification', detail: 'Verify Purchase, AddToCart, and CompletePayment events via TikTok Events API.' },
            { step: '04. Scale Winners', detail: 'Increase budgets on winning creatives while rotating fresh hooks to prevent fatigue.' }
        ],
        metrics: [
            { label: 'Creative Hook', value: 'First 2s' },
            { label: 'Tracking', value: 'Events API' },
            { label: 'Formats', value: 'Spark & UGC' }
        ],
        faqs: [
            { q: 'What makes TikTok Ads different from Meta Ads?', a: 'TikTok rewards native, fast-paced UGC creatives and fresh hooks. Creative velocity and accurate Events API signals are key.' }
        ]
    },
    {
        slug: 'website-conversion-tracking',
        title: 'Website Conversion Tracking',
        tagline: 'Eliminate data blind spots with bulletproof client-side and server-side tracking.',
        category: 'Analytics & Tracking',
        seoTitle: 'Website Conversion Tracking & Server-Side CAPI | Md Badal Islam',
        seoDescription: 'Accurate website conversion tracking setup: Meta Pixel & CAPI, Google Ads Enhanced Conversions, TikTok Events API, and server-side tracking.',
        summary: 'End-to-end conversion tracking implementation that eliminates iOS14+ and ad-blocker data loss. I configure accurate browser and server-side events so ad algorithms optimize on real revenue.',
        deliverables: [
            'Meta Pixel + Conversions API (CAPI) with event deduplication',
            'Google Ads Conversion Tracking & Enhanced Conversions',
            'TikTok Pixel + Events API server-side setup',
            'eCommerce funnel events (ViewContent, AddToCart, Checkout, Purchase)',
            'Lead form, button click, and phone call conversion tracking'
        ],
        process: [
            { step: '01. Tracking Audit', detail: 'Inspect existing pixels, duplicate events, and missing conversion parameters.' },
            { step: '02. DataLayer & Tagging', detail: 'Implement clean eCommerce or lead-gen events with dynamic values and user data.' },
            { step: '03. Server-Side Setup', detail: 'Configure server-side endpoints (Stape / Cloud) for CAPI and Enhanced Conversions.' },
            { step: '04. QA & Verification', detail: 'Validate every event in GTM Preview, Meta Events Manager, and Google Ads Diagnostics.' }
        ],
        metrics: [
            { label: 'Event Match', value: 'High EMQ' },
            { label: 'Deduplication', value: '100% Clean' },
            { label: 'Platforms', value: 'Meta / Google / TikTok' }
        ],
        faqs: [
            { q: 'Why do I need Server-Side Tracking?', a: 'Browser-only pixels miss 15–30% of conversions due to iOS privacy updates and ad blockers. Server-side tracking recovers lost signals and improves ROAS.' }
        ]
    },
    {
        slug: 'google-tag-manager-setup',
        title: 'Google Tag Manager (GTM)',
        tagline: 'Clean dataLayer architecture and server-side GTM containers for reliable measurement.',
        category: 'Analytics & Tracking',
        seoTitle: 'Google Tag Manager (GTM) & Server-Side GTM Setup | Md Badal Islam',
        seoDescription: 'Professional Google Tag Manager (GTM) setup, custom dataLayer architecture, triggers, variables, and Server-Side GTM container configuration.',
        summary: 'Structured Google Tag Manager (GTM) implementations—both Web and Server-Side containers—with clean dataLayer schemas, custom event triggers, and consent-mode readiness.',
        deliverables: [
            'Web & Server-Side GTM container setup',
            'Custom dataLayer implementation for Shopify, WooCommerce & custom sites',
            'Custom triggers, variables, and regex event rules',
            'Consent Mode v2 & cookie banner integration',
            'Tag firing QA & debugging documentation'
        ],
        process: [
            { step: '01. Container Audit', detail: 'Clean up legacy, broken, or duplicate tags slowing down your site.' },
            { step: '02. DataLayer Design', detail: 'Map all key user interactions and eCommerce parameters.' },
            { step: '03. Tag & Trigger Build', detail: 'Configure modular tags, triggers, and variables for all ad platforms.' },
            { step: '04. Preview & Publish', detail: 'Test every trigger in GTM Preview mode before publishing live.' }
        ],
        metrics: [
            { label: 'Architecture', value: 'Web + sGTM' },
            { label: 'Compliance', value: 'Consent Mode v2' },
            { label: 'Accuracy', value: 'QA Verified' }
        ],
        faqs: [
            { q: 'Can you fix messy existing GTM containers?', a: 'Yes, I audit, remove redundant tags, standardize naming conventions, and rebuild triggers cleanly.' }
        ]
    },
    {
        slug: 'google-analytics-ga4',
        title: 'Google Analytics (GA4)',
        tagline: 'End-to-end GA4 property architecture, eCommerce funnels, and attribution.',
        category: 'Analytics & Tracking',
        seoTitle: 'Google Analytics 4 (GA4) Setup & Attribution | Md Badal Islam',
        seoDescription: 'Complete Google Analytics 4 (GA4) setup, custom eCommerce event funnels, cross-domain tracking, and Looker Studio reporting.',
        summary: 'Complete Google Analytics 4 (GA4) setup tailored to your business model—tracking full eCommerce purchase journeys, lead funnels, cross-domain sessions, and multi-touch attribution.',
        deliverables: [
            'GA4 property & data stream configuration',
            'Full eCommerce funnel tracking (view_item to purchase)',
            'Custom events, key events (conversions) & audience segments',
            'Cross-domain tracking & referral exclusion setup',
            'Google Ads & Search Console linking'
        ],
        process: [
            { step: '01. Property Audit', detail: 'Check data retention, internal traffic filters, and referral exclusions.' },
            { step: '02. Event Mapping', detail: 'Define and implement custom events and eCommerce parameters.' },
            { step: '03. Funnel & Attribution', detail: 'Build exploration funnels and connect Google Ads for attribution.' },
            { step: '04. Reporting', detail: 'Deliver clean dashboards for ongoing decision-making.' }
        ],
        metrics: [
            { label: 'Funnels', value: 'Full eCommerce' },
            { label: 'Linking', value: 'GAds + GSC' },
            { label: 'Reporting', value: 'Looker Studio' }
        ],
        faqs: [
            { q: 'Do you set up custom GA4 exploration reports?', a: 'Yes, I build funnel explorations and connect GA4 to Looker Studio for executive reporting.' }
        ]
    },
    {
        slug: 'audit-and-reporting',
        title: 'Audit & Reporting',
        tagline: 'Data-backed ad account audits, tracking diagnostics, and executive Looker Studio reporting.',
        category: 'Analytics & Tracking',
        seoTitle: 'Ad Account Audit & Looker Studio Reporting | Md Badal Islam',
        seoDescription: 'Comprehensive Google Ads, Meta Ads, and tracking audits plus automated Looker Studio executive dashboards.',
        summary: 'Deep-dive audits of your ad accounts and tracking stack to uncover wasted spend, broken attribution, and scaling bottlenecks—paired with automated Looker Studio dashboards.',
        deliverables: [
            'Full Google Ads & Meta Ads account audit',
            'Pixel, CAPI, GTM & GA4 tracking diagnostics',
            'Actionable roadmap to cut wasted spend & improve ROAS',
            'Automated Looker Studio executive reporting dashboard',
            'Blended MER, ROAS, CPA & channel-level KPI tracking'
        ],
        process: [
            { step: '01. Deep-Dive Audit', detail: 'Inspect campaign structure, targeting, creatives, and tracking health.' },
            { step: '02. Gap Analysis', detail: 'Identify wasted budget, attribution blind spots, and quick-win opportunities.' },
            { step: '03. Dashboard Build', detail: 'Connect ad platforms and GA4 into a unified Looker Studio report.' },
            { step: '04. Walkthrough', detail: 'Review findings and prioritized next steps together.' }
        ],
        metrics: [
            { label: 'Dashboards', value: 'Looker Studio' },
            { label: 'Scope', value: 'Ads + Tracking' },
            { label: 'Output', value: 'Action Roadmap' }
        ],
        faqs: [
            { q: 'What is included in an Audit & Reporting engagement?', a: 'A complete diagnostic of your ad accounts and conversion tracking, plus a prioritized action plan and optional Looker Studio dashboard.' }
        ]
    },
    {
        slug: 'cro-and-growth-audits',
        title: 'CRO & Growth Audits',
        tagline: 'Turn more clicks into customers with Microsoft Clarity heatmaps and landing page CRO.',
        category: 'Analytics & Tracking',
        seoTitle: 'CRO & Landing Page Growth Audits | Md Badal Islam',
        seoDescription: 'Conversion Rate Optimization (CRO) and growth audits using Microsoft Clarity heatmaps, session recordings, and funnel analysis.',
        summary: 'Data-backed Conversion Rate Optimization (CRO) using Microsoft Clarity heatmaps, session recordings, and checkout funnel analysis to remove friction and maximize ROI from your existing traffic.',
        deliverables: [
            'Microsoft Clarity setup, heatmaps & session recording analysis',
            'Landing page UX, messaging & above-the-fold audit',
            'Checkout & lead-form friction removal',
            'Mobile vs. desktop conversion rate diagnostics',
            'Prioritized A/B testing hypotheses'
        ],
        process: [
            { step: '01. Behavior Tracking', detail: 'Deploy Microsoft Clarity and GA4 funnel tracking to observe real user behavior.' },
            { step: '02. Friction Discovery', detail: 'Identify rage clicks, scroll drop-offs, and form abandonment points.' },
            { step: '03. CRO Recommendations', detail: 'Deliver wireframe-level UI/copy improvements ranked by impact.' },
            { step: '04. Test & Measure', detail: 'Validate improvements against conversion rate and revenue per session.' }
        ],
        metrics: [
            { label: 'Behavior Tool', value: 'Microsoft Clarity' },
            { label: 'Focus', value: 'CVR & AOV' },
            { label: 'Method', value: 'Data-Backed CRO' }
        ],
        faqs: [
            { q: 'How does CRO help my paid ads?', a: 'Doubling your landing page conversion rate effectively cuts your CPA in half—making Google, Meta, and TikTok ads much easier to scale.' }
        ]
    }
];
