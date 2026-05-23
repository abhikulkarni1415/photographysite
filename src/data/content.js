import { FiCamera, FiVideo, FiPenTool, FiImage, FiMail, FiBookOpen } from 'react-icons/fi'

export const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Services', to: '/services' },
  { name: 'Portfolio', to: '/portfolio' },
  { name: 'Contact Us', to: '/contact' },
]

export const stats = [
  { label: 'Happy Clients', value: 500, suffix: '+' },
  { label: 'Projects Completed', value: 1200, suffix: '+' },
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Awards Won', value: 24, suffix: '' },
]

export const serviceGroups = [
  {
    title: 'Photography',
    icon: FiCamera,
    items: ['Candid Photography', 'Regular Photography'],
    description: 'Elegant visual storytelling with cinematic framing and emotional depth.',
  },
  {
    title: 'Videography',
    icon: FiVideo,
    items: ['Cinematic Video', 'Regular Video'],
    description: 'Luxury-grade wedding films and event reels crafted with premium motion aesthetics.',
  },
  {
    title: 'Graphic Design',
    icon: FiPenTool,
    items: ['Visiting Cards', 'Digital Banner', 'Calendar Design', 'Brochure Design', 'Complaint Design', 'Marketing Designs'],
    description: 'Print and digital design systems that elevate your brand presence instantly.',
  },
  {
    title: 'Social Media Design',
    icon: FiImage,
    items: ['Political Posts', 'Bank Designs', 'Hotel Promotions', 'Shop Posters', 'Social Media Creatives'],
    description: 'Scroll-stopping social creatives tuned for engagement and conversions.',
  },
  {
    title: 'Wedding Invitation Cards',
    icon: FiMail,
    items: ['WhatsApp Invitation Cards', 'Printed Wedding Cards', 'Wedding Invitation Videos'],
    description: 'Sophisticated invitation suites that set the tone for unforgettable celebrations.',
  },
  {
    title: 'Album Design',
    icon: FiBookOpen,
    items: ['8x24 Album', '12x24 Album', '12x36 Album', '14x40 Album'],
    description: 'Museum-quality layouts for timeless stories, from intimate moments to grand events.',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Anika Roy',
    role: 'Bride',
    quote: 'The team transformed our wedding story into pure cinema. Every frame feels alive.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Rahul Malhotra',
    role: 'Groom',
    quote: 'From invitations to album design, the experience felt world-class from start to finish.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Mira Singh',
    role: 'Brand Manager',
    quote: 'Their creative direction gave our campaigns a polished premium identity.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
]

export const portfolioSeed = [
  {
    id: 13,
    title: 'Photography Studio Portrait',
    category: 'Photography',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 14,
    title: 'Videography Highlight Frame',
    category: 'Videography',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 15,
    title: 'Graphic Design Layout',
    category: 'Graphic Design',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 16,
    title: 'Social Media Creative',
    category: 'Social Media Design',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 17,
    title: 'Wedding Invitation Card',
    category: 'Wedding Invitation Cards',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 18,
    title: 'Album Design Mockup',
    category: 'Album Design',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 1,
    title: 'Royal Wedding Prelude',
    category: 'Wedding',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Cinematic Couple Portrait',
    category: 'Photography',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Invitation Reel',
    category: 'Video',
    type: 'video',
    url: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4',
    thumb: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Golden Hour Ritual',
    category: 'Wedding',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: 'Luxury Album Cover',
    category: 'Album',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    title: 'Reception Highlights',
    category: 'Video',
    type: 'video',
    url: 'https://samplelib.com/lib/preview/mp4/sample-10s.mp4',
    thumb: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80',
  },
]

export const videoCategories = ['All', 'Wedding', 'Highlights', 'Commercial', 'Invitations']

export const timeline = [
  { year: '2016', title: 'Studio Founded', text: 'We began as a boutique wedding photo collective.' },
  { year: '2019', title: 'Cinematic Division', text: 'Expanded into premium film production and storytelling.' },
  { year: '2022', title: 'Creative Lab', text: 'Launched design and social media creative studio.' },
  { year: '2025', title: 'Global Collaborations', text: 'Produced destination weddings and luxury campaigns.' },
]

export const team = [
  { name: 'Aarav Mehta', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
  { name: 'Kiara Jain', role: 'Lead Photographer', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80' },
  { name: 'Rohan Patel', role: 'Cinematographer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
]
