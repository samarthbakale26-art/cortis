export interface GenreInfo {
  id: string;
  name: string;
  description: string;
  iconName: string;
  featuredBookId: string;
  color: string;
  accentBg: string;
}

export const GENRES_DATA: GenreInfo[] = [
  {
    id: 'fiction',
    name: 'Fiction',
    description: 'Imaginative narratives, rich character studies, and compelling world-building.',
    iconName: 'BookOpen',
    featuredBookId: 'the-great-gatsby',
    color: '#8A532B',
    accentBg: '#FDF6EE'
  },
  {
    id: 'romance',
    name: 'Romance',
    description: 'Heartfelt relationships, emotional tension, regency wit, and profound connections.',
    iconName: 'Heart',
    featuredBookId: 'pride-and-prejudice',
    color: '#8C384A',
    accentBg: '#FDF0F3'
  },
  {
    id: 'mystery',
    name: 'Mystery & Crime',
    description: 'Puzzling enigmas, detective deductions, Victorian secrets, and gothic thrillers.',
    iconName: 'Compass',
    featuredBookId: 'sherlock-holmes',
    color: '#34495E',
    accentBg: '#F0F4F8'
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    description: 'Mythical realms, surreal wonderland escapades, and enchanted journeys.',
    iconName: 'Sparkles',
    featuredBookId: 'alices-adventures-in-wonderland',
    color: '#4B3F72',
    accentBg: '#F4F1FA'
  },
  {
    id: 'science-fiction',
    name: 'Science Fiction',
    description: 'Visionary explorations of science, existential boundaries, and human ethics.',
    iconName: 'Atom',
    featuredBookId: 'frankenstein',
    color: '#285848',
    accentBg: '#EFF7F3'
  },
  {
    id: 'philosophy',
    name: 'Philosophy',
    description: 'Fundamental questions of existence, morality, aesthetics, and human nature.',
    iconName: 'Scroll',
    featuredBookId: 'the-picture-of-dorian-gray',
    color: '#5C3854',
    accentBg: '#F8F1F6'
  },
  {
    id: 'self-development',
    name: 'Self-Development',
    description: 'Stoic resilience, mental clarity, mindfulness, and practical wisdom.',
    iconName: 'Sun',
    featuredBookId: 'meditations-marcus-aurelius',
    color: '#704E2E',
    accentBg: '#FAF4ED'
  },
  {
    id: 'business',
    name: 'Business & Strategy',
    description: 'Strategic leadership, competitive tact, negotiation, and decision-making.',
    iconName: 'TrendingUp',
    featuredBookId: 'the-art-of-war',
    color: '#8A2B1D',
    accentBg: '#FCF1EF'
  },
  {
    id: 'psychology',
    name: 'Psychology',
    description: 'The depths of the human subconscious, identity, alienation, and perception.',
    iconName: 'Brain',
    featuredBookId: 'the-metamorphosis',
    color: '#4A3B32',
    accentBg: '#F6F2EF'
  },
  {
    id: 'classics',
    name: 'Classics',
    description: 'Enduring literary works that continue to define culture across generations.',
    iconName: 'Crown',
    featuredBookId: 'pride-and-prejudice',
    color: '#725133',
    accentBg: '#F9F4EE'
  },
  {
    id: 'biography',
    name: 'Biography & Memoirs',
    description: 'Firsthand journals, historical accounts, and profound lives lived with purpose.',
    iconName: 'UserCheck',
    featuredBookId: 'meditations-marcus-aurelius',
    color: '#42586B',
    accentBg: '#F0F5F9'
  },
  {
    id: 'poetry',
    name: 'Poetry & Verse',
    description: 'Lyrical expressions of human passion, nature, sorrow, and sublime beauty.',
    iconName: 'Feather',
    featuredBookId: 'the-picture-of-dorian-gray',
    color: '#63474D',
    accentBg: '#FAF1F3'
  }
];
