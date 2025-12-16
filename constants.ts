import { AppData } from './types';

export const APP_CONTENT: AppData = {
  header: {
    title: "Blink Care",
    subtitle: "ISP & Media Network"
  },
  loginCard: {
    title: "কাস্টমার লগইন",
    description: "আপনার অ্যাকাউন্ট অ্যাক্সেস করুন এবং আপনার সেবা পরিচালনা করুন",
    buttonText: "লগইন করুন",
    loginUrl: "https://userlogin.sinthiaisp.net/customer/login" // EDIT THIS LINK
  },
  serverHub: {
    title: "সার্ভার অ্যাক্সেস হাব",
    links: [
      {
        id: 'tv',
        title: 'TV Server',
        subLinks: [
          { id: 'tv1', title: 'Live TV', url: 'http://10.100.100.20/' },
        ]
      },
      {
        id: 'movie',
        title: 'Movie Server',
        subLinks: [
          { id: 'm1', title: 'Media Server', url: 'http://10.100.100.10/' },
          { id: 'm2', title: 'CrazyCTG', url: 'https://crazyctg.com/' },
        ]
      },
    ]
  },
  social: {
    title: "আমাদের সাথে যুক্ত থাকুন",
    links: [
      { platform: 'youtube', url: 'https://www.youtube.com/@brotherslink365' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/16er2Lwg9Z/' },
      { platform: 'website', url: 'https://dev-brotherslink.pantheonsite.io/' },
    ]
  },
  contact: {
    whatsappLink: "https://wa.me/8801787996087" // EDIT THIS LINK
  }
};