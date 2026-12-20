export interface SkillGroup {
    category: string;
    skills: {
        name: string;
        level: number; // 0 to 100
        description: string;
        subSkills: string[];
    }[];
}

export const skillGroups: SkillGroup[] = [
    {
        category: 'Paid Social & Acquisition',
        skills: [
            {
                name: 'Google Ads & Search',
                level: 96,
                description: 'Capturing high-intent buyers through Search, Google Shopping, Performance Max, and YouTube Ads with tight negative-keyword control.',
                subSkills: ['Search Ads', 'Performance Max', 'Shopping Feeds', 'YouTube Ads']
            },
            {
                name: 'Meta Ads (FB & IG)',
                level: 98,
                description: 'Full-funnel Meta Ads strategy, CBO/ABO scaling, high-converting creative testing, and Advantage+ Shopping campaigns built for profitable ROAS.',
                subSkills: ['Meta Ads Manager', 'Advantage+', 'Creative Testing', 'Retargeting']
            },
            {
                name: 'TikTok Marketing',
                level: 95,
                description: 'High-velocity TikTok Ads and viral UGC funnel architecture. Capturing attention in the first 2 seconds and scaling winning creatives fast.',
                subSkills: ['TikTok Ads Manager', 'Spark Ads', 'UGC Hooks', 'TikTok Shop']
            },
            {
                name: 'YouTube & Display Ads',
                level: 93,
                description: 'Full-funnel YouTube video campaigns, Demand Gen, and Google Display remarketing to build brand awareness and lower acquisition costs.',
                subSkills: ['YouTube Ads', 'Demand Gen', 'Display Remarketing', 'Video Hooks']
            }
        ]
    },
    {
        category: 'Analytics & Server-Side Tracking',
        skills: [
            {
                name: 'Website Conversion Tracking',
                level: 98,
                description: 'Bulletproof client-side and server-side conversion tracking. Eliminating iOS14+ data loss with Meta CAPI, TikTok Events API, and Enhanced Conversions.',
                subSkills: ['Enhanced Conversions', 'Meta CAPI', 'TikTok Events API', 'Server-Side Tracking']
            },
            {
                name: 'Google Tag Manager (GTM)',
                level: 98,
                description: 'Clean dataLayer architecture, custom event triggers, and server-side GTM container setups for accurate cross-platform measurement.',
                subSkills: ['Google Tag Manager', 'Server-Side GTM', 'DataLayer', 'Custom Events']
            },
            {
                name: 'Google Analytics (GA4)',
                level: 97,
                description: 'End-to-end GA4 property architecture, custom eCommerce event funnels, multi-touch attribution, and executive Looker Studio reporting.',
                subSkills: ['GA4 Funnels', 'Looker Studio', 'Attribution', 'Cohort Analysis']
            },
            {
                name: 'Audit & Reporting',
                level: 94,
                description: 'Data-backed ad account audits, tracking diagnostics, checkout friction removal, and executive Looker Studio reporting to maximize ROAS.',
                subSkills: ['Account Audits', 'Tracking Diagnostics', 'Looker Studio', 'ROAS Scaling']
            },
            {
                name: 'CRO & Growth Audits',
                level: 92,
                description: 'Data-backed landing page optimization, Microsoft Clarity heatmaps, and checkout friction removal to maximize traffic ROI.',
                subSkills: ['Microsoft Clarity', 'Landing Page CRO', 'A/B Testing', 'Funnel Audits']
            },
            {
                name: 'Looker Studio & Attribution',
                level: 94,
                description: 'Automated executive dashboards unifying Google Ads, Meta Ads, TikTok, and GA4 for clear multi-touch attribution and MER tracking.',
                subSkills: ['Looker Studio', 'Multi-Touch Attribution', 'MER Tracking', 'Custom Dashboards']
            }
        ]
    }
];
