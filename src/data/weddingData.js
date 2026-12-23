import heroCoupleImg from '../assets/images/hero-couple.jpg';
import storyMeetingImg from '../assets/images/story-meeting.jpg';
import storyFirstDateImg from '../assets/images/story-first-date.jpg';
import storyEngagementImg from '../assets/images/story-engagement.jpg';
import venueHallImg from '../assets/images/venue-hall.jpg';
import galleryBridalImg from '../assets/images/gallery-bridal.jpg';
import galleryFlatlayImg from '../assets/images/gallery-flatlay.jpg';
import galleryDanceImg from '../assets/images/gallery-dance.jpg';

/**
 * Centralized Wedding Configuration
 * ---------------------------------------------------------------------------
 * Replace any name, date, venue, photo, story entry, or audio path below
 * without needing to edit individual components.
 */
export const weddingData = {
  couple: {
    groomFirstName: 'THILINA',
    brideFirstName: 'KESHANI',
    groomFullName: 'Thilina Perera',
    brideFullName: 'Keshani Wijesinghe',
    monogram: 'T&K',
    hashtag: '#ThilinaAndKeshani2027',
    parentsLine: 'Together with their beloved families',
  },

  wedding: {
    // ISO string with Sri Lanka timezone (+05:30) for accurate countdown everywhere
    isoDate: '2027-05-20T16:30:00+05:30',
    displayDate: '20 MAY 2027',
    displayDayOfWeek: 'Thursday',
    locationSummary: 'Colombo, Sri Lanka',
    quote:
      '“Two souls, one timeless promise — surrounded by candlelight, grace, and everyone we hold dear.”',
    rsvpDeadline: '20 April 2027',
  },

  opening: {
    kicker: 'YOU ARE CORDIALLY INVITED',
    subtitle: 'To the Wedding Celebration of',
    tapLabel: 'Tap to Open',
    soundHint: 'Best experienced with sound',
  },

  hero: {
    image: heroCoupleImg,
    imageAlt: 'Thilina and Keshani beneath candlelit heritage stone arches',
    eyebrow: 'The Wedding Celebration Of',
  },

  venue: {
    name: 'The Grand Heritage Ballroom',
    addressLine1: 'Galle Face Terrace, Colombo 03',
    addressLine2: 'Western Province, Sri Lanka',
    fullAddress: 'The Grand Heritage Ballroom, Galle Face Terrace, Colombo 03, Sri Lanka',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Galle+Face+Hotel+Colombo+Sri+Lanka',
    dressCode: 'Black Tie / Formal Evening Attire',
    image: venueHallImg,
    imageAlt: 'Candlelit heritage wedding reception hall with crystal chandeliers and white orchids',
    calendar: {
      title: 'Wedding of Thilina & Keshani',
      startUtc: '20270520T110000Z',
      endUtc: '20270520T173000Z',
      details:
        'Join us to celebrate the wedding ceremony and evening reception of Thilina & Keshani.',
    },
  },

  events: [
    {
      id: 'ceremony',
      title: 'The Ceremony',
      time: '4:30 PM – 6:00 PM',
      dateLabel: 'Thursday, 20 May 2027',
      description:
        'Sacred vows exchanged beneath floral arches and golden twilight as we begin our forever.',
      note: 'Seated by 4:15 PM · Heritage Courtyard',
      icon: 'sparkles',
    },
    {
      id: 'reception',
      title: 'The Reception',
      time: '6:30 PM – Midnight',
      dateLabel: 'Thursday, 20 May 2027',
      description:
        'Candlelit dining, champagne toasts, live strings, and our first dance under the chandeliers.',
      note: 'Black Tie Optional · Grand Ballroom',
      icon: 'wine',
    },
  ],

  story: [
    {
      id: 'first-meeting',
      date: 'October 2021',
      title: 'First Meeting',
      description:
        'A quiet autumn evening in a heritage courtyard café, an unexpected conversation over warm espresso, and the unmistakable sense that something extraordinary had just begun.',
      image: storyMeetingImg,
      imageAlt: 'Thilina and Keshani smiling across a candlelit courtyard café table',
    },
    {
      id: 'first-date',
      date: 'January 2022',
      title: 'First Date',
      description:
        'Dinner beside the ocean under flickering taper candles and a velvet twilight sky. Hours slipped effortlessly past as laughter mingled with the gentle rhythm of the tide.',
      image: storyFirstDateImg,
      imageAlt: 'Candlelit oceanfront dinner table for two at twilight',
    },
    {
      id: 'engagement',
      date: 'December 2025',
      title: 'The Engagement',
      description:
        'Beneath a hush of golden lanterns and soft winter air, a single question turned years of quiet certainty into a lifelong promise.',
      image: storyEngagementImg,
      imageAlt: 'Close-up of Thilina and Keshani holding hands with an engagement ring',
    },
    {
      id: 'announcement',
      date: 'May 2027',
      title: 'Wedding Announcement',
      description:
        'With hearts overflowing with gratitude, we warmly invite you to witness and celebrate the beginning of our next chapter together on 20 May 2027.',
      image: null,
      imageAlt: '',
    },
  ],

  gallery: [
    {
      id: 'g-hero',
      src: heroCoupleImg,
      alt: 'Thilina and Keshani standing beneath candlelit stone arches',
      title: 'Under the Arches',
      subtitle: 'Editorial Portrait',
      layout: 'span-wide',
    },
    {
      id: 'g-bridal',
      src: galleryBridalImg,
      alt: 'Bridal portrait with white phalaenopsis orchids in warm candlelight',
      title: 'Quiet Grace',
      subtitle: 'Bridal Study',
      layout: 'span-tall',
    },
    {
      id: 'g-flatlay',
      src: galleryFlatlayImg,
      alt: 'Champagne gold wedding bands beside a wax-sealed handmade cotton invitation',
      title: 'The Promise',
      subtitle: 'Fine Art Details',
      layout: 'span-square',
    },
    {
      id: 'g-dance',
      src: galleryDanceImg,
      alt: 'Couple embracing during their first dance beneath golden crystal chandeliers',
      title: 'First Dance',
      subtitle: 'Ballroom Reverie',
      layout: 'span-seven-eq',
    },
    {
      id: 'g-venue',
      src: venueHallImg,
      alt: 'Grand reception hall filled with ivory orchids and flickering taper candles',
      title: 'The Grand Hall',
      subtitle: 'Evening Ambiance',
      layout: 'span-half',
    },
    {
      id: 'g-ring',
      src: storyEngagementImg,
      alt: 'Couple holding hands showing a solitaire diamond engagement ring',
      title: 'Forever Begins',
      subtitle: 'Engagement Moment',
      layout: 'span-half',
    },
  ],

  rsvp: {
    enabled: true,
    maxGuests: 6,
    demoMode: true,
    demoNotice:
      'Preview Mode: This version validates your RSVP in the browser and displays a confirmation preview. Responses are not yet saved to a live database (ready to connect to Supabase in the next phase).',
  },

  closing: {
    heading: "WE CAN'T WAIT TO CELEBRATE WITH YOU",
    subtext: 'Thank you for being part of our story.',
    footerNote: 'Crafted with love · Thilina & Keshani · 20 May 2027',
  },

  audio: {
    backgroundMusic: '/audio/ambient-romantic.wav',
    musicTitle: 'Candlelight Reverie (Ambient Piano)',
    sfxSealBreak: '/audio/seal-break.wav',
    sfxEnvelopeOpen: '/audio/envelope-open.wav',
    sfxTransition: '/audio/transition-chime.wav',
    defaultVolume: 0.48,
  },
};
