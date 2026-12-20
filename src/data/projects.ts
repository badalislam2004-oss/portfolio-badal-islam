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

export const projects: Project[] = [];
