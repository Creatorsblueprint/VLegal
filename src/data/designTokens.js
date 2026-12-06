export const vlegalPalette = [
  {
    name: 'Black Forest',
    hex: '#07100B',
    role: 'Primary Canvas',
    usage: 'Near-black architectural studio perimeter and deep peripheral shadow.',
    textColor: '#EEE8DD',
    needsBorder: false,
  },
  {
    name: 'Deep Olive Green',
    hex: '#162418',
    role: 'Atmospheric Plane',
    usage: 'Veiled DIFC architectural slabs receding smoothly into dark olive depth.',
    textColor: '#EEE8DD',
    needsBorder: false,
  },
  {
    name: 'Heritage Olive',
    hex: '#37412D',
    role: 'Directional Key-Light',
    usage: 'Textured heritage-olive studio illumination framing Vishal as focal anchor.',
    textColor: '#EEE8DD',
    needsBorder: false,
  },
  {
    name: 'Muted Moss Light',
    hex: '#6E7456',
    role: 'Highlight & Hairlines',
    usage: 'Soft focal wash behind the portrait and subtle structural dividers.',
    textColor: '#07100B',
    needsBorder: false,
  },
  {
    name: 'Warm Ivory',
    hex: '#EEE8DD',
    role: 'Dominant Ink & CTA',
    usage: 'Monumental behind-portrait VISHAL TINANI H1, outcomes, and primary CTA.',
    textColor: '#07100B',
    needsBorder: true,
  },
];

export const vlegalTypography = {
  display: {
    family: 'Playfair Display',
    classification: 'High-Contrast Editorial Serif',
    weights: ['700 Bold', '800 ExtraBold', '900 Black'],
    roles: 'Monumental canvas typography, editorial subhead, and case outcome numerals',
  },
  body: {
    family: 'Manrope',
    classification: 'Contemporary Humanist Sans',
    weights: ['400 Regular', '500 Medium', '600 SemiBold'],
    roles: 'Overlay navigation, founder narrative copy, and award attribution',
  },
};

export const vlegalTokens = {
  colors: {
    blackForest: '#07100B',
    deepOlive: '#162418',
    heritageOlive: '#37412D',
    mutedMoss: '#6E7456',
    ivory: '#EEE8DD',
    ivoryPeak: '#F7F3EC',
    textBody: '#CDC8BE',
    textMuted: '#939B84',
    hairline: 'rgba(110, 116, 86, 0.22)',
  },
  motion: {
    easeEditorial: [0.22, 1, 0.36, 1],
    durationHero: 0.72,
    durationVector: 1.05,
  },
};

export const daydreamTokens = {
  colors: {
    cream: '#F7F1E7',
    paper: '#FAF6F0',
    blob: '#EFE5D8',
    border: '#E2D5C4',
    ink: '#111111',
    inkBody: '#3A3835',
    inkMuted: '#635F59',
    blueprint: '#064EF5',
  },
};
