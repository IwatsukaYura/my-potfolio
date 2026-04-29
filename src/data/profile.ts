export interface Skill {
  name: string;
  category: 'language' | 'frontend' | 'cloud' | 'infra';
}

export interface SocialLinks {
  x: string;
  linkedin: string;
  zenn: string;
}

export interface Profile {
  nameJa: string;
  nameEn: string;
  company: string;
  companyUrl: string;
  role: string;
  intro: string;
  profileImage: string;
  github: string;
  skills: ReadonlyArray<Skill>;
  social: SocialLinks;
}

export const profile: Profile = {
  nameJa: '岩塚 由楽',
  nameEn: 'Iwatsuka Yura',
  company: '3-shake Inc.',
  companyUrl: 'https://3-shake.com/',
  role: 'SRE & Cloud Native Engineer',
  intro: 'SRE分野とクラウドネイティブアプリケーション開発をしています。',
  profileImage: '/profile.jpg',
  github: 'IwatsukaYura',
  skills: [
    { name: 'Python', category: 'language' },
    { name: 'TypeScript', category: 'language' },
    { name: 'Go', category: 'language' },
    { name: 'React', category: 'frontend' },
    { name: 'AWS', category: 'cloud' },
    { name: 'GCP', category: 'cloud' },
  ],
  social: {
    x: 'https://x.com/yura_builder',
    linkedin: 'https://www.linkedin.com/in/yura-iwatsuka-044153311/',
    zenn: 'https://zenn.dev/iwatsukayura',
  },
};
