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
        title: 'Shopify Event Tracking (Custom Pixel & GTM)',
        category: 'Google Tracking',
        description: 'End-to-end Shopify Customer Events Custom Pixel + GTM dataLayer integration tracking view_item, add_to_cart, begin_checkout, and purchase with zero data loss.',
        image: '/case-studies/shopify-tracking-thumb.jpg',
        tags: ['Shopify', 'Custom Pixel', 'GTM', 'GA4'],
        link: '/case-studies/shopify-tracking-case-study.html'
    },
];
