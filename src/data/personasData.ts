export interface Persona {
  id: string;
  name: string;
  role: string;
  avatar: string;
  description: string;
  needs: string[];
  painPoints: string[];
  recommendedBookIds: string[];
  suggestedGoalMinutes: number;
}

export const PERSONAS_DATA: Persona[] = [
  {
    id: 'student',
    name: 'Elena Vance',
    role: 'The Student Reader',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    description: 'Literature & Philosophy major studying on campus, commuting between seminars, and preparing essays.',
    needs: [
      'Easy access to classic texts & academic reading',
      'Study-friendly interface with bookmarks and highlighting',
      'Reliable offline reading for study halls with spotty Wi-Fi',
      'Distraction-free annotations for research'
    ],
    painPoints: [
      'Limited campus internet bandwidth',
      'Messy bookmarks across paper and multiple apps',
      'Cluttered reading interfaces full of ads'
    ],
    recommendedBookIds: ['frankenstein', 'pride-and-prejudice', 'the-metamorphosis'],
    suggestedGoalMinutes: 45
  },
  {
    id: 'casual',
    name: 'Julian Hayes',
    role: 'The Casual Reader',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    description: 'Reads in the evening to unwind from screen fatigue, looking for engaging fiction and inspiring ideas.',
    needs: [
      'Curated book recommendations without decision paralysis',
      'Simple, welcoming browsing without pushy store banners',
      'Easy pickup from previous reading position'
    ],
    painPoints: [
      'Overwhelmed by massive uncurated lists',
      'Doesn’t know what to read next',
      'Losing momentum when interrupted'
    ],
    recommendedBookIds: ['the-great-gatsby', 'alices-adventures-in-wonderland'],
    suggestedGoalMinutes: 20
  },
  {
    id: 'bookworm',
    name: 'Clara Moreau',
    role: 'The Bookworm',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop',
    description: 'Avid reader with multi-shelf collections, meticulously tracking yearly goals, highlights, and completion stats.',
    needs: [
      'Custom library shelves (Reading, Want to Read, Finished)',
      'Detailed reading statistics, streaks, and completion logs',
      'Deep personalization (typography, spacing, warm sepia themes)',
      'Organized highlight export and bookmark archives'
    ],
    painPoints: [
      'Losing reading progress across devices',
      'Inflexible reader font sizing and contrast',
      'Lack of offline shelf organization'
    ],
    recommendedBookIds: ['dracula', 'the-picture-of-dorian-gray', 'pride-and-prejudice'],
    suggestedGoalMinutes: 60
  },
  {
    id: 'commuter',
    name: 'Marcus Chen',
    role: 'The Commuter Reader',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    description: 'Daily metro and flight traveler reading during transit without guaranteed cellular connectivity.',
    needs: [
      'One-tap offline downloads before stepping into transit',
      'Instant offline launch without internet authentication',
      'Seamless progress sync when back in Wi-Fi range',
      'Accurate chapter remaining read time estimates'
    ],
    painPoints: [
      'Apps freezing or requiring logins when offline',
      'Heavy battery/data drain',
      'No clear indicator of which books are downloaded'
    ],
    recommendedBookIds: ['meditations-marcus-aurelius', 'sherlock-holmes', 'the-art-of-war'],
    suggestedGoalMinutes: 30
  }
];
