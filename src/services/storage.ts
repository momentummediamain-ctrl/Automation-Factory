import { BusinessData, TemplateType } from './types';

const STORAGE_KEY = 'atlas_projects';

export const storageService = {
  getAllProjects: (): BusinessData[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveProject: (project: BusinessData): void => {
    const projects = storageService.getAllProjects();
    const existingIndex = projects.findIndex(p => p.id === project.id);
    
    if (existingIndex >= 0) {
      projects[existingIndex] = {
        ...project,
        updatedAt: Date.now()
      };
    } else {
      projects.push({
        ...project,
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  },

  getProject: (id: string): BusinessData | undefined => {
    const projects = storageService.getAllProjects();
    return projects.find(p => p.id === id);
  },

  deleteProject: (id: string): void => {
    const projects = storageService.getAllProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  getSampleProject: (): BusinessData => ({
    id: 'sample-1',
    businessName: 'Dewitt Flower & Gift Shop',
    businessType: 'Florist',
    city: 'DeWitt',
    state: 'Arkansas',
    phone: '(870) 555-0123',
    email: 'hello@dewitterflowers.com',
    websiteHeadline: 'Beautiful Flowers for Every Occasion',
    description: 'Family-owned florist serving DeWitt for over 20 years. We create stunning arrangements for weddings, events, and everyday moments.',
    services: 'Bouquets, Sympathy Flowers, Wedding Flowers, Gift Baskets, Seasonal Arrangements, Custom Designs',
    hours: 'Monday - Friday: 9:00 AM - 5:30 PM\nSaturday: 9:00 AM - 3:00 PM\nSunday: Closed',
    address: '123 Main Street, DeWitt, AR 72042',
    facebookUrl: 'https://facebook.com/dewitterflowers',
    instagramUrl: 'https://instagram.com/dewitterflowers',
    ctaButtonText: 'Order Now',
    template: 'boutique-elegant',
    createdAt: Date.now(),
    updatedAt: Date.now()
  })
};
