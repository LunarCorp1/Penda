export type UpdateCategory = 'News' | 'School event' | 'Announcement' | 'Academic update';

export interface Update {
  slug: string;
  title: string;
  category: UpdateCategory;
  /** true = sample placeholder content that shows the layout only. */
  isSample: boolean;
  /** Date string shown on the article, for example "12 January 2027". null = not yet set. */
  date: string | null;
  excerpt: string;
  image: {
    src: string;
    alt: string;
  };
  body: string[];
}

/**
 * School updates: news, events, announcements and academic updates.
 *
 * The entries below are clearly labelled sample placeholders so the school can
 * see the layout. Replace each one with confirmed school information, add the
 * real date and set isSample to false.
 *
 * Image files go in public/images/updates/. When a file is missing, the page
 * shows a labelled placeholder box instead of a broken image.
 */
export const updates: Update[] = [
  {
    slug: 'school-calendar-announcement',
    title: 'School calendar announcement',
    category: 'Announcement',
    isSample: true,
    date: null,
    excerpt:
      'Sample placeholder for a confirmed term, holiday or school calendar announcement from the school office.',
    image: {
      src: '/images/updates/calendar.jpg',
      alt: 'Image slot for a school calendar announcement',
    },
    body: [
      'This is sample placeholder content. It shows how a school announcement appears on the website. It is not a confirmed announcement from Penda High Schools.',
      'To publish a real announcement, replace this entry with confirmed details from the school office, including the date. Set isSample to false only when the content is confirmed.',
    ],
  },
  {
    slug: 'sports-day',
    title: 'Sports day and house activities',
    category: 'School event',
    isSample: true,
    date: null,
    excerpt:
      'Sample placeholder for a report on a school event, with space for a photograph from the day.',
    image: {
      src: '/images/updates/sports-day.jpg',
      alt: 'Image slot for a school sports day report',
    },
    body: [
      'This is sample placeholder content that shows how a school event report appears on the website. It is not a real event report from Penda High Schools.',
      'Replace this entry with confirmed details of the event, the date, and a real photograph supplied by the school.',
    ],
  },
  {
    slug: 'form-4-examination-preparation',
    title: 'Form 4 examination preparation',
    category: 'Academic update',
    isSample: true,
    date: null,
    excerpt:
      'Sample placeholder for an academic update, such as revision arrangements or examination guidance for students.',
    image: {
      src: '/images/updates/examination-preparation.jpg',
      alt: 'Image slot for an academic update on examination preparation',
    },
    body: [
      'This is sample placeholder content that shows how an academic update appears on the website. It is not a confirmed announcement from Penda High Schools.',
      'Replace this entry with confirmed academic information from the school, including the date and the classes it applies to.',
    ],
  },
];
