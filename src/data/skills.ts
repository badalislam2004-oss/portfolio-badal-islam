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
                name: 'Google Ads & Search',
                level: 96,
                description: 'Capturing high-intent buyers through Search, Google Shopping, Performance Max, and YouTube Ads with tight negative-keyword control.',
                subSkills: ['Search Ads', 'Performance Max', 'Shopping Feeds', 'YouTube Ads']
            }
        ]
    },
    {
        category: 'Analytics & Server-Side Tracking',
        skills: [
            {
                name: 'Google Analytics (GA4)',
                level: 97,
                description: 'End-to-end GA4 property architecture, custom eCommerce event funnels, multi-touch attribution, and executive Looker Studio reporting.',
                subSkills: ['GA4 Funnels', 'Looker Studio', 'Attribution', 'Cohort Analysis']
            },
            {
                name: 'Google Tracking & GTM',
                level: 98,
                description: 'Bulletproof client-side and server-side conversion tracking. Eliminating iOS14+ data loss with GTM, Meta CAPI, and Enhanced Conversions.',
                subSkills: ['Google Tag Manager', 'Server-Side GTM', 'Meta CAPI', 'TikTok Events API']
            },
            {
                name: 'CRO & Growth Audits',
                level: 92,
                description: 'Data-backed landing page audits, checkout friction removal, and A/B testing to maximize conversion rate from every paid click.',
                subSkills: ['Landing Pages', 'A/B Testing', 'Funnel Optimization', 'ROAS Scaling']
            }
        ]
    }
];
