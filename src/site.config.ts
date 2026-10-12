// -----------------------------------------------------------------------------
// Everything cafe-specific lives here. Edit these values, save, and redeploy —
// no other files need touching.
// -----------------------------------------------------------------------------
export const site = {
  name: 'Love Poured Out',
  tagline: 'Love in every sip. Brewing hope. Pouring love.',
  verse: 'Jeremiah 29:11',
  mission: 'With every brew there is hope, and with every sip there is love.',
  hours: 'Mon-Sat · 7am-3pm',        // update with real hours
  address: '', // add a street address here to show it, or leave blank to hide
  email: 'lovepouredout@outlook.com',
  domain: 'lovepouredout.net',
};

// "Our Story" page content. Wrap any words in *asterisks* to show them in
// blue on the page (e.g. *Love Poured Out*). Paragraphs in `why` each render as
// their own paragraph. Core value icons: 'cross', 'heart', 'cup', 'hourglass',
// 'smile', or 'home-heart'.
export const story = {
  mission:
    'To craft authentic, high-quality coffee while creating a welcoming space where every guest feels seen, valued, and loved. We honor God and advance His Kingdom by serving others with integrity, kindness, and genuine hospitality.',
  why: [
    '*Love Poured Out* was created by the passionate barista Ariel Love from a calling the Lord placed on her heart. That calling was to build something that glorifies Him and serves others with excellence.',
    'Our goal is to create a place where people can slow down, feel seen, and experience *His love* through great coffee, good company, and a peaceful atmosphere.',
    'We want to *give back* to the community and be a *light* for God\'s kingdom one cup, one conversation, and one life at a time.',
  ],
  values: [
    { title: 'Faith First', icon: 'cross', text: 'We honor God in everything we do and show His love in every cup we serve.' },
    { title: 'Love & Compassion', icon: 'heart', text: 'We treat every customer with kindness, empathy, and genuine care.' },
    { title: 'Passionate Excellence', icon: 'cup', text: 'We serve every drink with passion, quality, and attention to detail.' },
    { title: 'Patience', icon: 'hourglass', text: 'We respond with grace, patience, and understanding, even during the busiest and most challenging moments.' },
    { title: 'Joyful Service', icon: 'smile', text: 'We strive to brighten someone\'s day and bring a little joy with every interaction.' },
    { title: 'Community', icon: 'home-heart', text: 'We create a welcoming place where everyone feels valued, respected, and at home.' },
  ],
} as const;

// Primary navigation. Set `href` to activate a link; leave it null to show the
// item greyed out (not yet built). All labels render in uppercase.
export const nav: { label: string; href: string | null }[] = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Coffees', href: '/coffee' },
  { label: 'Refreshers', href: '/refreshers' },
  { label: 'Coffee Beans', href: '/beans' },
  { label: 'Syrups', href: '/syrups' },
  { label: 'Contact', href: null },
];

// Social pages shown as icon buttons in the header (desktop) and mobile menu.
// Add, remove, or reorder entries here — no other file needs touching. Only
// list platforms with a real, live URL; there's no "coming soon" state here
// the way the nav has, since a social button with nowhere to go isn't useful.
export const socials: { name: 'Instagram' | 'Facebook' | 'TikTok'; href: string }[] = [
  { name: 'Instagram', href: 'https://www.instagram.com/love.pouredout/' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/1E9PVd3Jsr/?mibextid=wwXIfr' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@hellolove.pouredout' },
];
