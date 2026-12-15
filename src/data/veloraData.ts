export interface Product {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: 'Dark' | 'Praline' | 'Hazelnut' | 'Truffles' | 'Gifting';
  cocoaPercentage: string;
  price: number; // Demo price in USD
  weight: string;
  accentBg: string;
  image: string;
  description: string;
  tastingNotes: string[];
  ingredientsSummary: string;
}

export interface CraftScene {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  pairing: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export const SIGNATURE_PRODUCTS: Product[] = [
  {
    id: 'dark-obsession',
    number: '01',
    name: 'DARK OBSESSION',
    subtitle: 'Intense dark chocolate.',
    category: 'Dark',
    cocoaPercentage: '85% Single-Origin',
    price: 42,
    weight: '120g Tablet',
    accentBg: '#160B06',
    image: '/images/product-dark-obsession.jpg',
    description:
      'An uncompromising expression of roasted cacao. Slow-conched for seventy-two hours to reveal deep espresso, smoked cedar, and lingering black cherry undertones.',
    tastingNotes: ['Roasted Cacao', 'Black Cherry', 'Warm Espresso'],
    ingredientsSummary: 'Single-origin cocoa mass, raw cane sugar, pure cocoa butter.',
  },
  {
    id: 'golden-praline',
    number: '02',
    name: 'GOLDEN PRALINE',
    subtitle: 'Silky praline with delicate textures.',
    category: 'Praline',
    cocoaPercentage: '64% Couverture',
    price: 48,
    weight: '160g Coffret (12 pcs)',
    accentBg: '#1E1109',
    image: '/images/product-golden-praline.jpg',
    description:
      'Caramelized almond and hazelnut praline folded with delicate feuilletine crunch, encased in satin dark couverture and brushed with champagne gold shimmer.',
    tastingNotes: ['Amber Caramel', 'Toasted Almond', 'Crisp Feuilletine'],
    ingredientsSummary: 'Dark couverture, caramelized almonds, hazelnuts, wafer crisp.',
  },
  {
    id: 'velvet-hazelnut',
    number: '03',
    name: 'VELVET HAZELNUT',
    subtitle: 'Rich chocolate with roasted hazelnut.',
    category: 'Hazelnut',
    cocoaPercentage: '70% Gianduja',
    price: 46,
    weight: '150g Reserve Box',
    accentBg: '#24130D',
    image: '/images/product-velvet-hazelnut.jpg',
    description:
      'Whole slow-roasted hazelnuts enveloped in molten gianduja silk and finished in a thin snap of dark chocolate. Balanced, nutty, and effortlessly velvety.',
    tastingNotes: ['Roasted Hazelnut', 'Silky Gianduja', 'Toasted Vanilla'],
    ingredientsSummary: 'Dark chocolate, slow-roasted whole hazelnuts, cocoa butter.',
  },
  {
    id: 'midnight-truffle',
    number: '04',
    name: 'MIDNIGHT TRUFFLE',
    subtitle: 'An elegant handcrafted chocolate creation.',
    category: 'Truffles',
    cocoaPercentage: '76% Reserve Ganache',
    price: 54,
    weight: '180g Atelier Box (9 pcs)',
    accentBg: '#120A07',
    image: '/images/product-midnight-truffle.jpg',
    description:
      'Hand-rolled dark ganache infused with Madagascar bourbon vanilla and a whisper of sea salt, dusted in raw midnight cocoa and delicate edible gold.',
    tastingNotes: ['Velvet Ganache', 'Bourbon Vanilla', 'Fleur de Sel'],
    ingredientsSummary: '76% dark couverture, cultured cream, vanilla bean, cocoa dust.',
  },
  {
    id: 'noir-coffret',
    number: '05',
    name: 'LE GRAND COFFRET NOIR',
    subtitle: 'Bespoke luxury gift presentation.',
    category: 'Gifting',
    cocoaPercentage: 'Assorted Grand Cru',
    price: 95,
    weight: '320g Collector Box (24 pcs)',
    accentBg: '#1B100B',
    image: '/images/gifting-box.jpg',
    description:
      'Our signature matte-black presentation coffret tied with a champagne gold satin ribbon. Houses a curated tasting journey of pralines, ganaches, and truffles.',
    tastingNotes: ['Praline', 'Dark Ganache', 'Roasted Nut'],
    ingredientsSummary: 'Assorted dark and milk couvertures, pralines, and hand-rolled truffles.',
  },
  {
    id: 'atelier-assortment',
    number: '06',
    name: 'ATELIER TASTING RESERVE',
    subtitle: 'Twenty-four jewel-like creations.',
    category: 'Gifting',
    cocoaPercentage: '64% – 85% Cacao',
    price: 118,
    weight: '360g Velvet Coffret',
    accentBg: '#190E09',
    image: '/images/gifting-assortment.jpg',
    description:
      'Designed for unforgettable celebrations. Each piece rests in dark velvet compartments, accompanied by a numbered tasting guide from our master chocolatiers.',
    tastingNotes: ['Cacao Nibs', 'Salted Caramel', 'Spiced Truffle'],
    ingredientsSummary: 'Handcrafted assortment of signature dark, praline, and truffle pieces.',
  },
];

export const CRAFTSMANSHIP_SCENES: CraftScene[] = [
  {
    id: 'scene-01',
    number: 'SCENE 01',
    title: 'PREMIUM COCOA BEANS',
    subtitle: 'Selection & Roasting',
    description:
      'Every creation begins with carefully selected cocoa beans, slow-roasted in small batches to awaken their deepest aromatic complexity without bitterness.',
    image: '/images/craft-tempering.jpg',
  },
  {
    id: 'scene-02',
    number: 'SCENE 02',
    title: 'GLOSSY LIQUID CHOCOLATE',
    subtitle: 'Seventy-Two Hour Conching',
    description:
      'Heated stone rollers refine the cocoa liquor into a mirror-bright ribbon of liquid silk, smoothing every crystal until it melts effortlessly on the palate.',
    image: '/images/craft-pouring.jpg',
  },
  {
    id: 'scene-03',
    number: 'SCENE 03',
    title: 'ARTISAN TEMPERING',
    subtitle: 'Precision on Dark Marble',
    description:
      'On cool marble slabs, our chocolatiers coax the chocolate through exact temperature curves—achieving that signature mirror sheen and unmistakable crisp snap.',
    image: '/images/journal-liquid.jpg',
  },
  {
    id: 'scene-04',
    number: 'SCENE 04',
    title: 'DELICATE GOLD DETAILS',
    subtitle: 'The Final Signature',
    description:
      'Each piece is inspected by hand and crowned with whisper-thin champagne gold leaf, transforming pure indulgence into an edible work of art.',
    image: '/images/craft-gold-finish.jpg',
  },
];

export const EXPERIENCE_GALLERY: ExperienceItem[] = [
  {
    id: 'molten-ganache',
    title: 'Molten Grand Cru Fondant',
    category: 'Fine Dining Dessert',
    image: '/images/exp-dessert.jpg',
    description:
      'Warm 76% dark chocolate soufflé-ganache served with sculpted chocolate curls, ruby berries, and champagne gold accents.',
    pairing: 'Pair with aged Tawny Port or single-estate espresso.',
  },
  {
    id: 'velvet-chocolat-chaud',
    title: 'Velora Chocolat Chaud',
    category: 'Salon Signature',
    image: '/images/exp-hot-chocolate.jpg',
    description:
      'Pure melted dark couverture whisked into steamed cream—thick, glossy, and served alongside crisp dark chocolate squares.',
    pairing: 'Served tableside in our evening tasting salon.',
  },
  {
    id: 'tasting-flight',
    title: 'The Connoisseur Flight',
    category: 'Tasting Plate',
    image: '/images/exp-tasting-plate.jpg',
    description:
      'A guided progression from delicate 64% golden praline to intense 85% single-origin dark ganache and roasted cacao nibs.',
    pairing: 'Designed to be savoured slowly at cellar temperature.',
  },
  {
    id: 'patisserie-noir',
    title: 'Pâtisserie Atelier',
    category: 'Dessert Creation',
    image: '/images/exp-pastry.jpg',
    description:
      'Layered dark chocolate mousse, crisp hazelnut praline base, and mirror-glazed couverture crafted fresh each morning.',
    pairing: 'Available exclusively by reservation at the Salon.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-of-fine-chocolate',
    category: 'CULTURE',
    readTime: '4 MIN READ',
    title: 'The Art of Fine Chocolate',
    excerpt:
      'Why true luxury chocolate is experienced with all five senses—from the first aromatic note to the final velvet melt.',
    image: '/images/exp-cake-detail.jpg',
    paragraphs: [
      'Before a single piece of VELORA chocolate touches the palate, the experience begins with sight and sound. A properly tempered dark couverture reflects warm studio light like obsidian glass, and breaks with a clean, resonant snap.',
      'In our atelier, chocolate is never rushed. We treat cacao with the same reverence a master perfumer gives rare botanicals or a cellar master gives vintage wine—honoring terroir, harvest character, and patient maturation.',
      'To savour fine chocolate is to slow down time: allowing the cocoa butter to melt naturally at body temperature so hundreds of aromatic compounds unfold in sequence.',
    ],
  },
  {
    id: 'understanding-cocoa',
    category: 'ORIGINS',
    readTime: '5 MIN READ',
    title: 'Understanding Cocoa',
    excerpt:
      'Exploring how climate, fermentation, and gentle roasting shape the floral, fruity, and earthy soul of cacao.',
    image: '/images/journal-sample.jpg',
    paragraphs: [
      'Every cacao pod holds a universe of flavour potential. Long before roasting begins, careful fermentation transforms raw pulp sugars into the aromatic precursors that define great chocolate.',
      'Depending on soil and canopy shade, fine-flavour cocoa can express bright red berries, toasted nuts, warm spice, or deep roasted coffee. Our role is to listen to each harvest and roast only as deeply as needed to let those natural notes sing.',
      'By working with carefully selected ingredients and avoiding unnecessary additives, the true voice of the bean remains unmistakably clear.',
    ],
  },
  {
    id: 'craft-of-tempering',
    category: 'TECHNIQUE',
    readTime: '4 MIN READ',
    title: 'The Craft of Tempering',
    excerpt:
      'Inside the delicate physics of cocoa butter crystals that gives every VELORA creation its mirror gloss and satin melt.',
    image: '/images/craft-pouring.jpg',
    paragraphs: [
      'Cocoa butter is polymorphic—meaning it can crystallize in six different molecular structures, yet only one produces the luminous sheen, firm snap, and silky mouthfeel of haute chocolaterie.',
      'Tempering is the disciplined choreography of melting, cooling on marble, and gently re-warming chocolate within fractions of a degree so only stable Form V crystals multiply.',
      'It is a quiet ritual that cannot be faked: one degree too warm or too cool alters the texture entirely. When perfected, the chocolate releases cleanly from its mold with a jewel-like finish.',
    ],
  },
  {
    id: 'perfect-pairing',
    category: 'GASTRONOMY',
    readTime: '3 MIN READ',
    title: 'The Perfect Chocolate Pairing',
    excerpt:
      'From roasted single-origin espresso to aged spirits and botanical teas—curating pairings that elevate every note.',
    image: '/images/exp-tasting-plate.jpg',
    paragraphs: [
      'Pairing chocolate is an exercise in harmony and contrast. High-cacao dark bars with bright berry acidity come alive alongside medium-roast pour-over coffee or aged botanical oolong.',
      'Meanwhile, silky hazelnut pralines and caramel ganaches find natural companions in nutty Tawny Port, peated single malts, or delicate Earl Grey infusions.',
      'Begin with the lightest cocoa percentage and progress toward the darkest—allowing a sip of still spring water between tastings to reset the palate.',
    ],
  },
];
