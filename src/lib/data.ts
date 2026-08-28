export const BRAND = {
  primary: '#6E9478',
  primaryHover: '#85A98E',
  primaryLight: '#EFF5F0',
} as const;

export const COMPANY = {
  name: 'In Bloom Inc.',
  shortName: 'In Bloom',
  tagline: 'A Working Flower Shop',
  phone: '(713) 523-3553',
  phoneHref: '+17135233553',
  email: '',
  address: '814 Fairview St',
  city: 'Houston, TX 77006',
  hours: 'Mon–Fri 9:00 AM – 5:00 PM',
  instagram: 'https://www.instagram.com/inbloom.inc/',
  instagramHandle: '@inbloom.inc',
  facebook: 'https://www.facebook.com/pages/In-Bloom/163390410355654',
  website: 'https://www.inbloominc.com',
  googleUrl: 'https://www.google.com/maps/place/In+Bloom/@29.7483496,-95.3902083,17z/data=!3m1!4b1!4m6!3m5!1s0x8640bf80989e0cf5:0xae31c94a9eca08a5!8m2!3d29.7483496!4d-95.3902083!16s%2Fg%2F1tdz7l_8',
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJ9QyemWC_QIYRpQjKnU4xrkA',
  serviceArea: 'Houston & Greater Houston',
};

export const GOOGLE_RATING = {
  rating: 4.7,
  reviewCount: 43,
};

export const GOOGLE_REVIEWS = [
  { id: 1, name: 'Kathleen Sracic', event: 'Google Review', rating: 5, text: "Leon created a beautiful arrangement for me to give a friend, this morning! It was short notice, but done absolutely beautiful! Thank you!" },
  { id: 2, name: 'Rachael Binford', event: 'Google Review', rating: 5, text: "I cannot thank InBloom enough for putting together an absolutely perfect bouquet for my mom. A few hours after learning her cancer was back, I wanted to send her something beautiful and uplifting to cheer her up. I called them late in the afternoon, gave barely any direction, AND I asked for same day delivery. They were so thoughtful and kind on the phone and had an incredible bouquet in her home, cheering her up, within 2.5 hours." },
  { id: 3, name: 'Consueladc', event: 'Google Review', rating: 5, text: "The guys there were extremely helpful, friendly, and accommodating. They immediately put together a lovely arrangement with very little help from my description of flowers. Excellent Service and Design. Wish I knew about this place years ago." },
  { id: 4, name: 'Patricia Burdette', event: 'Google Review', rating: 5, text: "Amazing!!!! Pricing are very good and the art work with these flowers is amazing" },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Specialty', href: '/specialty' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'events', label: 'Events' },
  { id: 'specialty', label: 'Specialty' },
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]['id'];

export const WEDDING_STYLES = [
  { id: 'all', label: 'All Styles' },
] as const;

export type WeddingStyle = (typeof WEDDING_STYLES)[number]['id'];

export {
  GALLERY_IMAGES,
  type GalleryImage,
} from './gallery-images';

export const SERVICES = [
{
  id: 'weddings',
  title: 'Everyday & Delivery',
  subtitle: 'Fresh Daily',
  description:
    'Same-day delivery and everyday arrangements crafted with seasonal blooms and artistic flair.',
  image: '/gallery/gallery-01.jpg',
  icon: 'heart',
},
{
  id: 'corporate-social',
  title: 'Events & Weddings',
  subtitle: 'Montrose Florist',
  description:
    'Weddings, corporate events, charity benefits, and private celebrations with full-service floral design.',
  image: '/gallery/gallery-12.jpg',
  icon: 'briefcase',
},
{
  id: 'installations',
  title: 'Installations',
  subtitle: 'Seasonal & Specialty',
  description:
    'Large-scale installations, subscriptions, and custom Christmas and seasonal décor for homes and businesses.',
  image: '/gallery/gallery-20.jpg',
  icon: 'sparkles',
},
];

export const ABOUT_CONTENT = {
  intro: 'At In Bloom, Scott McCool cultivated a unique blend of contemporary and traditional floral design since opening in October 1990.',
  body: 'By sourcing the finest blooms from Holland, Central America, Hawaii, and trusted domestic growers, we deliver top-quality flowers paired with unbridled creativity from our Montrose shop on Fairview.',
  evolution: 'Today, Scott\'s son Thomas carries the torch — honoring the foundation while evolving the brand through innovation, sustainability, and intentional design for a new generation.',
  closing: 'Today, Scott\'s son Thomas carries the torch — honoring the foundation while evolving the brand through innovation, sustainability, and intentional design for a new generation.',
};

export const SERVICE_OFFERINGS = [
  'Wedding & event florals',
  'Bridal bouquets & personal flowers',
  'Ceremony & reception design',
  'Same-day local delivery',
  'Corporate & sympathy flowers',
  'Seasonal & holiday arrangements',
  'Custom floral installations',
];

export const SPECIALTY_CONTENT = {
  title: 'Specialty by In Bloom',
  intro:
    'In addition to everyday arrangements, we specialize in large-scale floral installations, seasonal décor, and custom event styling—including bespoke Christmas decorating. From transforming spaces to bringing homes and businesses to life with one-of-a-kind designs, our team thrives on creative challenges. Whether it\u2019s a grand statement or a festive touch, every project is crafted with intention, artistry, and a love for the unexpected. While we do not currently offer floral arranging workshops,',
  outro: ' for updates—we may have something in the works soon.',
};

export const SPECIALTY_IMAGES = [
  { id: 1, src: '/specialty/specialty-01.jpg', alt: 'In Bloom specialty floral installation' },
  { id: 2, src: '/specialty/specialty-02.jpg', alt: 'In Bloom seasonal décor and event styling' },
  { id: 3, src: '/specialty/specialty-03.jpg', alt: 'In Bloom custom floral design' },
  { id: 4, src: '/specialty/specialty-04.jpg', alt: 'In Bloom large-scale floral installation' },
  { id: 5, src: '/specialty/specialty-05.jpg', alt: 'In Bloom bespoke event florals' },
  { id: 6, src: '/specialty/specialty-06.jpg', alt: 'In Bloom specialty holiday decorating' },
] as const;
