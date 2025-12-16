export interface LinkItem {
  id: string;
  title: string;
  url?: string;
  icon?: string; // Optional icon identifier
  subLinks?: LinkItem[];
}

export interface SocialLink {
  platform: 'youtube' | 'facebook' | 'website';
  url: string;
}

export interface AppData {
  header: {
    title: string;
    subtitle: string;
    logoUrl?: string; // Optional real logo URL
  };
  loginCard: {
    title: string;
    description: string;
    buttonText: string;
    loginUrl: string;
  };
  serverHub: {
    title: string;
    links: LinkItem[];
  };
  social: {
    title: string;
    links: SocialLink[];
  };
  contact: {
    whatsappLink: string;
  };
}