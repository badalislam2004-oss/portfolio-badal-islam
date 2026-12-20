export type ProjectCategory = 'Meta Ads' | 'Google Ads' | 'Google Analytics' | 'Google Tracking' | 'TikTok Marketing' | 'Ecommerce' | 'Institutional' | 'Portfolio' | 'Service';

export interface Project {
    id: string;
    title: string;
    category: ProjectCategory;
    description: string;
    image: string;
    tags: string[];
    link: string;
    video?: string;
}

export const projects: Project[] = [
    {
        id: 'every-lead-counted-case-study',
        title: 'Every Lead Counted (Custom Form)',
        category: 'Google Tracking',
        description: 'Custom JavaScript + MutationObserver GTM setup capturing slide-to-send form leads, hashing email & phone for Enhanced Conversions, and firing GA4 lead events.',
        image: '/case-studies/every-lead-counted-thumb.jpg',
        tags: ['GTM', 'GA4', 'Custom JavaScript', 'Enhanced Conversions'],
        link: '/case-studies/every-lead-counted-case-study.html'
    },
    {
        id: 'shopify-tracking-case-study',
        title: 'Shopify Server-Side Tracking & GA4',
        category: 'Google Tracking',
        description: 'End-to-end Shopify conversion tracking case study: Web + Server-Side GTM, Meta CAPI deduplication, Google Ads Enhanced Conversions, and GA4 eCommerce funnel accuracy.',
        image: '/projects/optimized/placeholder.webp',
        tags: ['Shopify', 'Server-Side GTM', 'Meta CAPI', 'GA4', 'Enhanced Conversions'],
        link: '/case-studies/shopify-tracking-case-study.html'
    },
];
