import { Book } from '../types';

export const BOOKS_DATA: Book[] = [
  {
    id: 'pride-and-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    authorBio: 'Jane Austen (1775–1817) was an English novelist known primarily for her six major novels, which interpret, critique, and comment upon the British landed gentry at the end of the 18th century.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    accentColor: '#7A3E3E',
    genre: 'Romance',
    subGenres: ['Classic Literature', 'Regency', 'Satire', 'Drama'],
    publicationYear: 1813,
    language: 'English',
    pageCount: 279,
    wordCount: 122189,
    estimatedReadingTime: '5 hrs 45 mins',
    featured: true,
    trending: true,
    editorPick: true,
    isOfflineAvailable: true,
    fileSizeMb: 2.8,
    rating: 4.8,
    description: 'A romantic masterpiece charting the emotional development of protagonist Elizabeth Bennet, who learns about the repercussions of hasty judgments and comes to appreciate the difference between superficial goodness and actual goodness.',
    whyReadIt: 'Austen’s sparkling wit, timeless exploration of social etiquette, and the electric tension between Elizabeth and Mr. Darcy make this one of literature’s most endlessly re-readable delights.',
    tags: ['Classics', 'Wit', 'Romance', 'British Literature', 'Social Satire'],
    quotes: [
      'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
      'I cannot fix on the hour, or the spot, or the look or the words, which laid the foundation. It is too long ago. I was in the middle before I knew that I had begun.',
      'There is a stubbornness about me that never can bear to be frightened at the will of others. My courage always rises at every attempt to intimidate me.'
    ],
    chapters: [
      {
        id: 'pap-ch-1',
        number: 1,
        title: 'Chapter 1: The Arrival at Netherfield',
        estimatedMinutes: 6,
        content: [
          'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
          'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
          '"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"',
          'Mr. Bennet replied that he had not.',
          '"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."',
          'Mr. Bennet made no answer.',
          '"Do you not want to know who has taken it?" cried his wife impatiently.',
          '"You want to tell me, and I have no objection to hearing it."',
          'This was invitation enough.',
          '"Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it, that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week."',
          '"What is his name?"',
          '"Bingley."',
          '"Is he married or single?"',
          '"Oh! Single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!"',
          '"How so? How can it affect them?"',
          '"My dear Mr. Bennet," replied his wife, "how can you be so tiresome! You must know that I am thinking of his marrying one of them."',
          '"Is that his design in settling here?"',
          '"Design! Nonsense, how can you talk so! But it is very likely that he may fall in love with one of them, and therefore you must visit him as soon as he comes."'
        ]
      },
      {
        id: 'pap-ch-2',
        number: 2,
        title: 'Chapter 2: The Visit to Mr. Bingley',
        estimatedMinutes: 7,
        content: [
          'Mr. Bennet was among the earliest of those who waited on Mr. Bingley. He had always intended to visit him, though to the last always assuring his wife that he should not go; and till the evening after the visit was paid she had no knowledge of it.',
          'The disclosure was made in the following manner: Observing his second daughter employed in trimming a hat, he suddenly addressed her with: "I hope Mr. Bingley will like it, Lizzy."',
          '"We are not in a way to know what Mr. Bingley likes," said her mother resentfully, "since we are not to visit."',
          '"But you forget, mamma," said Elizabeth, "that we shall meet him at the assemblies, and that Mrs. Long has promised to introduce him."',
          '"I do not believe Mrs. Long will do any such thing. She has two nieces of her own. She is a selfish, hypocritical woman, and I have no opinion of her."',
          '"No more have I," said Mr. Bennet; "and I am glad to find that you do not depend on her serving you."',
          'Mrs. Bennet deigned not to make any reply, but, unable to contain herself, began scolding one of her daughters.',
          '"Don’t keep coughing so, Kitty, for heaven’s sake! Have a little compassion on my nerves. You tear them to pieces."',
          '"Kitty has no discretion in her coughs," said her father; "she times them ill."',
          '"I do not cough for my own amusement," replied Kitty fretfully. "When is your next ball to be, Lizzy?"',
          '"To-morrow fortnight."',
          '"Aye, so it is," cried her mother, "and Mrs. Long does not come back till the day before; so it will be impossible for her to introduce him, for she will not know him herself."',
          '"Then, my dear, you may have the advantage of your friend, and introduce Mr. Bingley to her."',
          '"Impossible, Mr. Bennet, impossible, when I am not acquainted with him myself; how can you be so teasing?"',
          '"I honour your circumspection. A fortnight’s acquaintance is certainly very little. But if you do not venture, I will take it upon myself."',
          'The girls stared at their father. Mrs. Bennet said only, "Nonsense, nonsense!"'
        ]
      },
      {
        id: 'pap-ch-3',
        number: 3,
        title: 'Chapter 3: The Assembly at Meryton',
        estimatedMinutes: 9,
        content: [
          'Not all that Mrs. Bennet, however, with the assistance of her five daughters, could ask on the subject, was sufficient to draw from her husband any satisfactory description of Mr. Bingley.',
          'They attacked him in various ways—with barefaced questions, ingenious suppositions, and distant surmises; but he eluded the skill of them all, and they were at last obliged to accept the second-hand intelligence of their neighbour, Lady Lucas.',
          'Her report was highly favourable. Sir William had been delighted with him. He was quite young, wonderfully handsome, extremely agreeable, and, to crown the whole, he meant to be at the next assembly with a large party.',
          'Mr. Bingley was good-looking and gentlemanlike; he had a pleasant countenance, and easy, unaffected manners. His sisters were fine women, with an air of decided fashion.',
          'His brother-in-law, Mr. Hurst, merely looked the gentleman; but his friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report which was in general circulation within five minutes after his entrance, of his having ten thousand a year.',
          'The gentlemen pronounced him to be a fine figure of a man, the ladies declared he was much handsomer than Mr. Bingley, and he was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud; to be above his company, and above being pleased; and not all his large estate in Derbyshire could then save him from having a most forbidding, disagreeable countenance.',
          'Elizabeth Bennet had been obliged, by the scarcity of gentlemen, to sit down for two dances; and during part of that time, Mr. Darcy had been standing near enough for her to hear a conversation between him and Mr. Bingley, who came from the dance for a few minutes, to press his friend to join it.',
          '"Come, Darcy," said he, "I must have you dance. I hate to see you standing about by yourself in this stupid manner. You had much better dance."',
          '"I certainly shall not. You know how I detest it, unless I am particularly acquainted with my partner. At such an assembly as this it would be insupportable. Your sisters are engaged, and there is not another woman in the room whom it would not be a punishment to me to stand up with."',
          '"I would not be so fastidious as you are," cried Mr. Bingley, "for a kingdom! Upon my honour, I never met with so many pleasant girls in my life as I have this evening; and there are several of them uncommonly pretty."',
          '"You are dancing with the only handsome girl in the room," said Mr. Darcy, looking at the eldest Miss Bennet.',
          '"Oh! She is the most beautiful creature I ever beheld! But there is one of her sisters sitting down just behind you, who is very pretty, and I dare say very agreeable. Do let me ask my partner to introduce you."',
          '"Which do you mean?" and turning round he looked for a moment at Elizabeth, till catching her eye, he withdrew his own and coldly said: "She is tolerable, but not handsome enough to tempt me; and I am in no humour at present to give consequence to young ladies who are slighted by other men."',
          'Elizabeth remained with no very cordial feelings toward him. She told the story, however, with great spirit among her friends; for she had a lively, playful disposition, which delighted in anything ridiculous.'
        ]
      }
    ]
  },
  {
    id: 'the-great-gatsby',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    authorBio: 'F. Scott Fitzgerald (1896–1940) was an American novelist, essayist, and short story writer, widely considered one of the greatest writers of the 20th century and the voice of the Jazz Age.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
    accentColor: '#B8860B',
    genre: 'Fiction',
    subGenres: ['Modernist', 'American Literature', 'Tragedy', 'Jazz Age'],
    publicationYear: 1925,
    language: 'English',
    pageCount: 180,
    wordCount: 47094,
    estimatedReadingTime: '3 hrs 30 mins',
    featured: true,
    trending: true,
    editorPick: true,
    isOfflineAvailable: true,
    fileSizeMb: 1.9,
    rating: 4.7,
    description: 'Set in Jazz Age New York, the tragic story of the enigmatic Jay Gatsby and his obsessive pursuit of his former love, Daisy Buchanan, exploring themes of decadence, idealism, and social upheaval.',
    whyReadIt: 'A lyrical, piercing meditation on the illusion of the American Dream, crafted with some of the most luminous prose in 20th-century literature.',
    tags: ['Classics', 'Jazz Age', 'Tragedy', 'American Dream', 'Prose'],
    quotes: [
      'So we beat on, boats against the current, borne back ceaselessly into the past.',
      'In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.',
      'I was within and without, simultaneously enchanted and repelled by the inexhaustible variety of life.'
    ],
    chapters: [
      {
        id: 'tgg-ch-1',
        number: 1,
        title: 'Chapter 1: The Green Light at East Egg',
        estimatedMinutes: 8,
        content: [
          'In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.',
          '"Whenever you feel like criticizing anyone," he told me, "just remember that all the people in this world haven’t had the advantages that you’ve had."',
          'He didn’t say any more, but we’ve always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that. In consequence, I’m inclined to reserve all judgements, a habit that has opened up many curious natures to me and also made me the victim of not a few veteran bores.',
          'Reserving judgements is a matter of infinite hope. I am still a little afraid of missing something if I forget that, as my father snobbishly suggested, and I snobbishly repeat, a sense of the fundamental decencies is parcelled out unequally at birth.',
          'And, after boasting this way of my tolerance, I come to the admission that it has a limit. Conduct may be founded on the hard rock or the wet marshes, but after a certain point I don’t care what it’s founded on.',
          'When I came back from the East last autumn I felt that I wanted the world to be in uniform and at a sort of moral attention forever; I wanted no more riotous excursions with privileged glimpses into the human heart. Only Gatsby, the man who gives his name to this book, was exempt from my reaction—Gatsby, who represented everything for which I have an unaffected scorn.',
          'If personality is an unbroken series of successful gestures, then there was something gorgeous about him, some heightened sensitivity to the promises of life, as if he were related to one of those intricate machines that register earthquakes ten thousand miles away.',
          'This responsiveness had nothing to do with that flabby impressionability which is dignified under the name of the "creative temperament"—it was an extraordinary gift for hope, a romantic readiness such as I have never found in any other person and which it is not likely I shall ever find again.'
        ]
      },
      {
        id: 'tgg-ch-2',
        number: 2,
        title: 'Chapter 2: The Valley of Ashes',
        estimatedMinutes: 7,
        content: [
          'About half way between West Egg and New York the motor road hastily joins the railroad and runs beside it for a quarter of a mile, so as to shrink away from a certain desolate area of land. This is a valley of ashes—a fantastic farm where ashes grow like wheat into ridges and hills and grotesque gardens; where ashes take the forms of houses and chimneys and rising smoke and, finally, with a transcendent effort, of men who move dimly and already crumbling through the powdery air.',
          'Occasionally a line of grey cars crawls along an invisible track, gives out a ghastly creak, and comes to rest, and immediately the ash-grey men swarm up with leaden spades and stir up an impenetrable cloud, which screens their obscure operations from your sight.',
          'But above the grey land and the spasms of bleak dust which drift endlessly over it, you perceive, after a moment, the eyes of Doctor T. J. Eckleburg.',
          'The eyes of Doctor T. J. Eckleburg are blue and gigantic—their irises are one yard high. They look out of no face, but, instead, from a pair of enormous yellow spectacles which pass over a non-existent nose.',
          'Evidently some wild wag of an oculist set them there to fatten his practice in the borough of Queens, and then sank down himself into eternal blindness, or forgot them and moved away. But his eyes, dimmed a little by many painless days, under sun and rain, brood on over the solemn dumping ground.'
        ]
      }
    ]
  },
  {
    id: 'alices-adventures-in-wonderland',
    title: 'Alice’s Adventures in Wonderland',
    author: 'Lewis Carroll',
    authorBio: 'Lewis Carroll was the pen name of Charles Lutwidge Dodgson (1832–1898), an English author, mathematician, logician, and Anglican deacon.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=800&auto=format&fit=crop',
    accentColor: '#2B547E',
    genre: 'Fantasy',
    subGenres: ['Children’s Literature', 'Surrealism', 'Absurdist', 'Classic'],
    publicationYear: 1865,
    language: 'English',
    pageCount: 120,
    wordCount: 26748,
    estimatedReadingTime: '2 hrs 15 mins',
    featured: false,
    trending: true,
    editorPick: false,
    isOfflineAvailable: true,
    fileSizeMb: 1.5,
    rating: 4.6,
    description: 'A young girl named Alice falls through a rabbit hole into a subterranean fantasy world populated by peculiar, anthropomorphic creatures and governed by dreamlike logic.',
    whyReadIt: 'Endlessly inventive wordplay, philosophical whimsy, and sheer imaginative joy for readers of all ages.',
    tags: ['Fantasy', 'Whimsy', 'Adventure', 'Classics'],
    quotes: [
      'Curiouser and curiouser!',
      'We’re all mad here. I’m mad. You’re mad.',
      'It’s no use going back to yesterday, because I was a different person then.'
    ],
    chapters: [
      {
        id: 'aiw-ch-1',
        number: 1,
        title: 'Chapter 1: Down the Rabbit-Hole',
        estimatedMinutes: 6,
        content: [
          'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, "and what is the use of a book," thought Alice "without pictures or conversations?"',
          'So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.',
          'There was nothing so VERY remarkable in that; nor did Alice think it so VERY much out of the way to hear the Rabbit say to itself, "Oh dear! Oh dear! I shall be late!" (when she thought it over afterwards, it occurred to her that she ought to have wondered at this, but at the time it all seemed quite natural); but when the Rabbit actually TOOK A WATCH OUT OF ITS WAISTCOAT-POCKET, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat-pocket, or a watch to take out of it, and burning with curiosity, she ran across the field after it, and fortunately was just in time to see it pop down a large rabbit-hole under the hedge.',
          'In another moment down went Alice after it, never once considering how in the world she was to get out again.',
          'The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down, so suddenly that Alice had not a moment to think about stopping herself before she found herself falling down a very deep well.'
        ]
      },
      {
        id: 'aiw-ch-2',
        number: 2,
        title: 'Chapter 2: The Pool of Tears',
        estimatedMinutes: 5,
        content: [
          '"Curiouser and curiouser!" cried Alice (she was so much surprised, that for the moment she quite forgot how to speak good English); "now I’m opening out like the largest telescope that ever was! Good-bye, feet!" (for when she looked down at her feet, they seemed to be almost out of sight, they were getting so far off).',
          '"Oh, my poor little feet, I wonder who will put on your shoes and stockings for you now, dears? I’m sure I shan’t be able! I shall be a great deal too far off to trouble myself about you: you must manage the best way you can;—but I must be kind to them," thought Alice, "or perhaps they won’t walk the way I want to go! Let me see: I’ll give them a new pair of boots every Christmas."'
        ]
      }
    ]
  },
  {
    id: 'frankenstein',
    title: 'Frankenstein',
    author: 'Mary Shelley',
    authorBio: 'Mary Wollstonecraft Shelley (1797–1851) was an English novelist who wrote Frankenstein; or, The Modern Prometheus at just 18 years old.',
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    accentColor: '#2D4B3E',
    genre: 'Science Fiction',
    subGenres: ['Gothic', 'Horror', 'Philosophical', 'Classic'],
    publicationYear: 1818,
    language: 'English',
    pageCount: 220,
    wordCount: 74800,
    estimatedReadingTime: '4 hrs 40 mins',
    featured: true,
    trending: false,
    editorPick: true,
    isOfflineAvailable: true,
    fileSizeMb: 2.1,
    rating: 4.8,
    description: 'Victor Frankenstein, an eccentric scientist, constructs a sapient creature in an unorthodox scientific experiment, unleashing questions of ethics, isolation, empathy, and creator responsibility.',
    whyReadIt: 'The foundational cornerstone of science fiction that remains astonishingly relevant in our era of artificial intelligence and bioengineering.',
    tags: ['Sci-Fi', 'Gothic', 'Philosophy', 'Classics'],
    quotes: [
      'Beware; for I am fearless, and therefore powerful.',
      'Nothing is so painful to the human mind as a great and sudden change.',
      'Life, although it may only be an accumulation of anguish, is dear to me, and I will defend it.'
    ],
    chapters: [
      {
        id: 'frk-ch-1',
        number: 1,
        title: 'Chapter 1: The Spark of Life',
        estimatedMinutes: 8,
        content: [
          'It was on a dreary night of November that I beheld the accomplishment of my toils. With an anxiety that almost amounted to agony, I collected the instruments of life around me, that I might infuse a spark of being into the lifeless thing that lay at my feet.',
          'It was already one in the morning; the rain pattered dismally against the panes, and my candle was nearly burnt out, when, by the glimmer of the half-extinguished light, I saw the dull yellow eye of the creature open; it breathed hard, and a convulsive motion agitated its limbs.',
          'How can I describe my emotions at this catastrophe, or how delineate the wretch whom with such infinite pains and care I had endeavoured to form? His limbs were in proportion, and I had selected his features as beautiful. Beautiful! Great God!',
          'His yellow skin scarcely covered the work of muscles and arteries beneath; his hair was of a lustrous black, and flowing; his teeth of a pearly whiteness; but these luxuriances only formed a more horrid contrast with his watery eyes, that seemed almost of the same colour as the dun-white sockets in which they were set, his shrivelled complexion and straight black lips.',
          'The different accidents of life are not so changeable as the feelings of human nature. I had worked hard for nearly two years, for the sole purpose of infusing life into an inanimate body. For this I had deprived myself of rest and health. I had desired it with an ardour that far exceeded moderation; but now that I had finished, the beauty of the dream vanished, and breathless horror and disgust filled my heart.'
        ]
      }
    ]
  },
  {
    id: 'sherlock-holmes',
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    authorBio: 'Sir Arthur Conan Doyle (1859–1930) was a British writer and physician who created Sherlock Holmes, the most famous detective in history.',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop',
    accentColor: '#3A4454',
    genre: 'Mystery',
    subGenres: ['Detective Fiction', 'Crime', 'Victorian', 'Short Stories'],
    publicationYear: 1892,
    language: 'English',
    pageCount: 307,
    wordCount: 104523,
    estimatedReadingTime: '6 hrs 10 mins',
    featured: true,
    trending: true,
    editorPick: false,
    isOfflineAvailable: true,
    fileSizeMb: 2.6,
    rating: 4.9,
    description: 'A collection of twelve short stories featuring legendary consulting detective Sherlock Holmes and his companion Dr. John Watson as they unravel London’s most puzzling enigmas.',
    whyReadIt: 'Masterclasses in deduction, atmosphere, Victorian intrigue, and the unforgettable dynamic between Holmes and Watson.',
    tags: ['Mystery', 'Detective', 'Classics', 'Victorian'],
    quotes: [
      'You see, but you do not observe. The distinction is clear.',
      'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
      'My mind rebels at stagnation. Give me problems, give me work, give me the most abstruse cryptogram, or the most intricate analysis.'
    ],
    chapters: [
      {
        id: 'sh-ch-1',
        number: 1,
        title: 'A Scandal in Bohemia',
        estimatedMinutes: 9,
        content: [
          'To Sherlock Holmes she is always THE woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.',
          'It was not that he felt any emotion akin to love for Irene Adler. All emotions, and that one particularly, were abhorrent to his cold, precise but admirably balanced mind.',
          'He was, I take it, the most perfect reasoning and observing machine that the world has seen, but as a lover he would have placed himself in a false position. He never spoke of the softer passions, save with a gibe and a sneer.',
          'They were admirable things for the observer—excellent for drawing the veil from men’s motives and actions. But for the trained reasoner to admit such intrusions into his own delicate and finely adjusted temperament was to introduce a distracting factor which might throw a doubt upon all his mental results.',
          'One night—it was on the twentieth of March, 1888—I was returning from a journey to a patient (for I had now returned to civil practice), when my way led me through Baker Street. As I passed the well-remembered door, which must always be associated in my mind with my wooing, and with the dark incidents of the Study in Scarlet, I was seized with a keen desire to see Holmes again, and to know how he was employing his extraordinary powers.'
        ]
      }
    ]
  },
  {
    id: 'the-picture-of-dorian-gray',
    title: 'The Picture of Dorian Gray',
    author: 'Oscar Wilde',
    authorBio: 'Oscar Fingal O’Flahertie Wills Wilde (1854–1900) was an Irish poet and playwright whose epigrams and aesthetic novels made him one of Victorian London’s most celebrated personalities.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    accentColor: '#5C3854',
    genre: 'Philosophy',
    subGenres: ['Gothic Fiction', 'Aestheticism', 'Psychological Drama'],
    publicationYear: 1890,
    language: 'English',
    pageCount: 254,
    wordCount: 78400,
    estimatedReadingTime: '4 hrs 50 mins',
    featured: false,
    trending: true,
    editorPick: true,
    isOfflineAvailable: true,
    fileSizeMb: 2.2,
    rating: 4.8,
    description: 'Dorian Gray trades his soul so that his portrait ages and bears the weight of his moral corruption while he remains forever young and beautiful.',
    whyReadIt: 'Wilde’s dazzling wit, philosophical paradoxes, and profound study of hedonism, art, and vanity.',
    tags: ['Philosophy', 'Gothic', 'Classics', 'Art'],
    quotes: [
      'The only way to get rid of a temptation is to yield to it.',
      'Behind every exquisite thing that existed, there was something tragic.',
      'Those who find ugly meanings in beautiful things are corrupt without being charming. This is a fault.'
    ],
    chapters: [
      {
        id: 'dg-ch-1',
        number: 1,
        title: 'Chapter 1: The Studio of Basil Hallward',
        estimatedMinutes: 7,
        content: [
          'The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.',
          'From the corner of the divan of Persian saddle-bags on which he was lying, smoking, as was his custom, innumerable cigarettes, Lord Henry Wotton could just catch the gleam of the honey-sweet and honey-coloured blossoms of a laburnum, whose tremulous branches seemed hardly able to bear the burden of a beauty so flame-like as their own.',
          'In the centre of the room, clamped to an upright easel, stood the full-length portrait of a young man of extraordinary personal beauty, and in front of it, some little distance away, was sitting the artist himself, Basil Hallward, whose sudden disappearance some years ago caused, at the time, such public excitement and gave rise to so many strange conjectures.',
          '"It is your best work, Basil, the best thing you have ever done," said Lord Henry languidly. "You must certainly send it next year to the Grosvenor. The Academy is too large and too vulgar. Whenever I have gone there, there have been either so many people that I have not been able to see the pictures, which was dreadful, or so many pictures that I have not been able to see the people, which was even worse."'
        ]
      }
    ]
  },
  {
    id: 'meditations-marcus-aurelius',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    authorBio: 'Marcus Aurelius (121–180 AD) was Roman Emperor and a Stoic philosopher whose private journals have guided leaders and thinkers for two millennia.',
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop',
    accentColor: '#654B38',
    genre: 'Self-Development',
    subGenres: ['Stoicism', 'Philosophy', 'Ancient Wisdom', 'Ethics'],
    publicationYear: 180,
    language: 'English (Translated)',
    pageCount: 198,
    wordCount: 48000,
    estimatedReadingTime: '3 hrs 45 mins',
    featured: true,
    trending: true,
    editorPick: true,
    isOfflineAvailable: true,
    fileSizeMb: 1.8,
    rating: 4.9,
    description: 'A collection of personal writings by the Roman Emperor Marcus Aurelius recording his private notes to himself on Stoic philosophy and mindfulness in duty, resilience, and calm acceptance.',
    whyReadIt: 'A timeless blueprint for mental fortitude, emotional tranquility, and navigating the complexities of human existence.',
    tags: ['Philosophy', 'Stoicism', 'Mindfulness', 'Personal Growth'],
    quotes: [
      'You have power over your mind - not outside events. Realize this, and you will find strength.',
      'Dwell on the beauty of life. Watch the stars, and see yourself running with them.',
      'Waste no more time arguing about what a good man should be. Be one.'
    ],
    chapters: [
      {
        id: 'med-ch-1',
        number: 1,
        title: 'Book 1: Debts and Lessons',
        estimatedMinutes: 6,
        content: [
          'From my grandfather Verus I learned good morals and the government of my temper.',
          'From the reputation and remembrance of my father, modesty and a manly character.',
          'From my mother, piety and beneficence, and abstinence, not only from evil deeds, but even from evil thoughts; and further, simplicity in my way of living, far removed from the habits of the rich.',
          'From my great-grandfather, not to have frequented public schools, and to have had good teachers at home, and to know that on such things a man should spend liberally.',
          'From Diognetus, not to busy myself about trifling things, and not to give credit to what was said by miracle-workers and jugglers about incantations and the driving away of daemons and such things; and to endure freedom of speech.'
        ]
      },
      {
        id: 'med-ch-2',
        number: 2,
        title: 'Book 2: On the River Gran, Among the Quadi',
        estimatedMinutes: 7,
        content: [
          'When you wake up in the morning, tell yourself: The people I deal with today will be meddling, ungrateful, arrogant, dishonest, jealous, and surly. They are like this because they cannot distinguish good from evil.',
          'But I have seen the beauty of good, and the ugliness of evil, and have recognized that the wrongdoer has a nature related to my own—not of the same blood or birth, but the same mind, and possessing a share of the divine.',
          'And so none of them can hurt me. No one can implicate me in ugliness. Nor can I feel angry at my relative, or hate him. We were made to work together like feet, like hands, like the rows of the upper and lower teeth. To obstruct each other is unnatural. To feel anger at someone, to turn your back on him: these are obstructions.'
        ]
      }
    ]
  },
  {
    id: 'the-metamorphosis',
    title: 'The Metamorphosis',
    author: 'Franz Kafka',
    authorBio: 'Franz Kafka (1883–1924) was a German-speaking Bohemian novelist and short-story writer, celebrated as one of the major figures of 20th-century literature.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=800&auto=format&fit=crop',
    accentColor: '#4A3B32',
    genre: 'Psychology',
    subGenres: ['Absurdist Fiction', 'Existentialism', 'Classic', 'Novella'],
    publicationYear: 1915,
    language: 'English (Translated)',
    pageCount: 95,
    wordCount: 22000,
    estimatedReadingTime: '1 hr 50 mins',
    featured: false,
    trending: true,
    editorPick: false,
    isOfflineAvailable: true,
    fileSizeMb: 1.1,
    rating: 4.6,
    description: 'Traveling salesman Gregor Samsa awakens one morning to find himself transformed into a monstrous insect-like creature, struggling to adjust as his family grapples with his new state.',
    whyReadIt: 'A chilling, empathetic allegory exploring alienation, identity, family dynamics, and the absurdity of modern work-life balance.',
    tags: ['Existentialism', 'Novella', 'Psychology', 'Classics'],
    quotes: [
      'One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.',
      'I cannot make you understand. I cannot make anyone understand what is happening inside me. I cannot even explain it to myself.',
      'He thought back on his family with deep emotion and love.'
    ],
    chapters: [
      {
        id: 'meta-ch-1',
        number: 1,
        title: 'Chapter 1: The Morning of the Change',
        estimatedMinutes: 8,
        content: [
          'One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.',
          'He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections. The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked.',
          '"What’s happened to me?" he thought. It wasn’t a dream.',
          'His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table—Samsa was a travelling salesman—and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice, gilded frame.',
          'Gregor then turned to look out the window at the dull weather. Drops of rain could be heard hitting the pane, which made him feel quite sad. "How about if I sleep a little bit longer and forget all this nonsense," he thought, but that was something he was unable to do because he was used to sleeping on his right, and in his present state he couldn’t get into that position.'
        ]
      }
    ]
  },
  {
    id: 'the-art-of-war',
    title: 'The Art of War',
    author: 'Sun Tzu',
    authorBio: 'Sun Tzu was an ancient Chinese military general, strategist, and philosopher who lived during the Eastern Zhou period.',
    coverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?q=80&w=800&auto=format&fit=crop',
    accentColor: '#8C3829',
    genre: 'Business',
    subGenres: ['Strategy', 'Leadership', 'Military Philosophy', 'Ancient Classics'],
    publicationYear: -500,
    language: 'English (Translated)',
    pageCount: 110,
    wordCount: 25000,
    estimatedReadingTime: '2 hrs',
    featured: false,
    trending: false,
    editorPick: false,
    isOfflineAvailable: true,
    fileSizeMb: 1.2,
    rating: 4.7,
    description: 'An ancient military treatise dating from the late Spring and Autumn Period, devoted to strategy, tactics, leadership, deception, and psychological mastery.',
    whyReadIt: 'A universal handbook on conflict resolution, competition, and leadership applicable to business, negotiation, and daily strategy.',
    tags: ['Strategy', 'Leadership', 'Ancient', 'Philosophy'],
    quotes: [
      'The supreme art of war is to subdue the enemy without fighting.',
      'If you know the enemy and know yourself, you need not fear the result of a hundred battles.',
      'In the midst of chaos, there is also opportunity.'
    ],
    chapters: [
      {
        id: 'aow-ch-1',
        number: 1,
        title: 'Chapter 1: Laying Plans',
        estimatedMinutes: 5,
        content: [
          'Sun Tzu said: The art of war is of vital importance to the State.',
          'It is a matter of life and death, a road either to safety or to ruin. Hence it is a subject of inquiry which can on no account be neglected.',
          'The art of war, then, is governed by five constant factors, to be taken into account in one’s deliberations, when seeking to determine the conditions obtaining in the field.',
          'These are: (1) The Moral Law; (2) Heaven; (3) Earth; (4) The Commander; (5) Method and discipline.',
          'The Moral Law causes the people to be in complete accord with their ruler, so that they will follow him regardless of their lives, undismayed by any danger.'
        ]
      }
    ]
  },
  {
    id: 'dracula',
    title: 'Dracula',
    author: 'Bram Stoker',
    authorBio: 'Abraham Stoker (1847–1912) was an Irish author, best known today for his 1897 Gothic horror novel Dracula.',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    accentColor: '#522A2A',
    genre: 'Mystery',
    subGenres: ['Gothic Horror', 'Epistolary', 'Vampire', 'Victorian'],
    publicationYear: 1897,
    language: 'English',
    pageCount: 418,
    wordCount: 164000,
    estimatedReadingTime: '8 hrs 30 mins',
    featured: false,
    trending: true,
    editorPick: false,
    isOfflineAvailable: true,
    fileSizeMb: 3.4,
    rating: 4.7,
    description: 'Told in an epistolary format through letters, diary entries, and newspaper clippings, the novel chronicles Count Dracula’s attempt to relocate from Transylvania to England and the battle led by Professor Abraham Van Helsing to stop him.',
    whyReadIt: 'Atmospheric Victorian suspense that created the modern vampire mythos and set the gold standard for epistolary storytelling.',
    tags: ['Horror', 'Gothic', 'Classics', 'Epistolary'],
    quotes: [
      'Listen to them, the children of the night. What music they make!',
      'We learn from failure, not from success!',
      'There are darknesses in life and there are lights, and you are one of the lights, the light of all lights.'
    ],
    chapters: [
      {
        id: 'drac-ch-1',
        number: 1,
        title: 'Chapter 1: Jonathan Harker’s Journal',
        estimatedMinutes: 9,
        content: [
          '3 May. Bistritz.—Left Munich at 8:35 P.M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late. Buda-Pesth seems a wonderful place, from the glimpse which I got of it from the train and the little I could see from the streets.',
          'I feared to go very far from the station, as we had arrived late and would start as near the correct time as possible. The impression I had was that we were leaving the West and entering the East; the most western of splendid bridges over the Danube, which is here of noble width and depth, took us among the traditions of Turkish rule.',
          'The women looked pretty, except when you got near them, but they were very clumsy about the waist. They had all full white sleeves of some kind or other, and most of them had big belts with a lot of strips of something fluttering from them like the dress in a ballet, but of course there were petticoats under them.',
          'It was on the eve of St. George’s Day. Do you not know that tonight, when the clock strikes midnight, all the evil things in the world will have full sway?'
        ]
      }
    ]
  }
];
