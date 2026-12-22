import hamsPhoto from '@/assets/hams-farouk.webp';
import sarahPhoto from '@/assets/sarah-samy.webp';
import sharafPhoto from '@/assets/ahmed-sharaf.webp';
import mohsenPhoto from '@/assets/ahmed-mohsen-shaban.webp';

export interface Testimonial {
  id: string;
  /** null until a real quote is supplied. Never invent one. */
  quote: string | null;
  summary?: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
  profileUrl?: string;
  source?: 'student';
  featured?: boolean;
  /** Display initials until permission to show the full name is confirmed. */
  nameConfirmed?: boolean;
  hidden?: boolean;
}

/** Supplied recommendations and summaries of colleague feedback. */
export const testimonials: Testimonial[] = [
  {
    id: 'hams-farouk',
    name: 'Hams Farouk',
    role: 'UI/UX Designer',
    company: 'WE',
    photo: hamsPhoto,
    profileUrl: 'https://www.linkedin.com/in/hams-farouk-750193189/',
    quote: 'Abdelrahman is a very good person in the field of ui/ux and he helped us a lot and the best choice for any company',
  },
  {
    id: 'sarah-samy',
    name: 'Sarah Samy',
    role: 'Senior UI/UX Design',
    company: 'webkeyz',
    photo: sarahPhoto,
    profileUrl: 'https://www.linkedin.com/in/sarah-samy-mohamed/',
    quote: `I've really enjoyed working with Abdulrahman at Webkeyz. He is a talented UX designer with a strong understanding of user needs, problem-solving, and creating thoughtful experiences.

What impressed me most was how quickly he adapted when we were encouraged to expand our skills and grow into more well-rounded UI/UX designers. Abdulrahman immediately took the initiative to learn more about UI design, and in a very short time, he was already creating impressive visual designs. He also learns Figma incredibly quickly and is always able to pick up new features and workflows with ease.

He is a proactive and fast learner who is always willing to explore new skills, take on challenges, and improve his work. He combines strong UX thinking with a growing eye for visual design, which makes working and collaborating with him both easy and enjoyable.

I'm glad to be working alongside him and I'm looking forward to seeing how much further he continues to grow as a designer.`,
  },
  {
    id: 'ahmed-sharaf',
    name: 'Ahmed Sharaf',
    role: 'iOS Engineer',
    company: 'Yassir',
    photo: sharafPhoto,
    profileUrl: 'https://www.linkedin.com/in/ahmedsharaf-ios/',
    quote: null,
    summary: 'Ahmed worked with Abdulrahman as an iOS developer and appreciated his attention to detail and how he accounted for technical constraints in his designs.',
  },
  {
    id: 'ahmed-mohsen-shaban',
    name: 'Ahmed Mohsen Shaban',
    role: 'Senior Java Developer',
    company: 'Vodafone',
    photo: mohsenPhoto,
    profileUrl: 'https://www.linkedin.com/in/ahmedmohsenshaban/',
    quote: null,
    summary: 'Ahmed valued Abdulrahman’s ability to balance business requirements with customer needs and turn complex technical ideas into clear user experiences.',
  },
];

/** Supplied English translations. Named entries are shown; anonymous entries are retained for later. */
export const studentTestimonials: Testimonial[] = [
  {
    id: 'st-1', name: 'Mohrail Magdy', role: 'Training participant', company: '',
    quote: 'We are truly happy to have met you. Thank you for your time and effort, and for your cooperation. All of us benefited. You never held back any information from anyone, even the simplest, and you were with us step by step. Creativa Center really made the best choice.',
    source: 'student', featured: true, nameConfirmed: true,
  },
  {
    id: 'st-2', name: 'N. Kamal', role: 'Training participant', company: '',
    quote: 'Thank you so much for your effort and everything you taught us. I hope there will be another round, God willing, to continue this track with you again.',
    source: 'student', featured: true, nameConfirmed: true,
  },
  {
    id: 'st-3', name: 'Tasneem Emad Eldeen', role: 'Training participant', company: '',
    quote: 'Thank you so much for your effort. The atmosphere was lovely and relaxed, and may God grant us all success.',
    source: 'student', nameConfirmed: true,
  },
  {
    id: 'st-4', name: 'Kholoud Magdy Asc', role: 'Training participant', company: '',
    quote: 'Thank you, and thanks for your effort and cooperation with us.',
    source: 'student', nameConfirmed: true,
  },
  {
    id: 'st-5', name: 'AbuTalep', role: 'Training participant', company: '',
    quote: 'Thank you so much for your efforts with us.',
    source: 'student', nameConfirmed: true,
  },
  {
    id: 'st-6', name: 'Training participant', role: '', company: '',
    quote: 'Truly an enjoyable experience. Thank you all.',
    source: 'student', hidden: true,
  },
  {
    id: 'st-7', name: 'Training participant', role: '', company: '',
    quote: 'The session was enjoyable.',
    source: 'student', hidden: true,
  },
  {
    id: 'st-8', name: 'Training participant', role: '', company: '',
    quote: 'The session was lovely.',
    source: 'student', hidden: true,
  },
];
