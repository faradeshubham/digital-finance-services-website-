export interface TokenPackage {
  id: string;
  name: string;
  amount: number;
  priceUsd: number;
  priceInr: number;
  popular?: boolean;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  description: string;
  packages: TokenPackage[];
}

export interface SocialAsset {
  id: string;
  platform: 'youtube' | 'instagram' | 'facebook';
  title: string;
  subscribers: string;
  niche: string;
  price: number;
  isMonetized: boolean;
  engagementRate: string;
  description: string;
}

export const TOPUP_PLATFORMS: Platform[] = [
  {
    id: 'elo-elo',
    name: 'Elo Elo',
    icon: 'Radio',
    description: 'Popular live streaming & gaming platform for creators in India.',
    packages: [
      { id: 'elo-1', name: 'Starter Pack', amount: 200, priceUsd: 2.99, priceInr: 250 },
      { id: 'elo-2', name: 'Value Pack', amount: 500, priceUsd: 6.99, priceInr: 580, popular: true },
      { id: 'elo-3', name: 'Pro Pack', amount: 1200, priceUsd: 14.99, priceInr: 1250 },
      { id: 'elo-4', name: 'Elite Pack', amount: 3000, priceUsd: 34.99, priceInr: 2900 },
    ]
  },
  {
    id: 'bigo-live',
    name: 'Bigo Live',
    icon: 'Tv',
    description: 'Global video streaming social platform. Top up Bigo Diamonds instantly.',
    packages: [
      { id: 'bigo-1', name: 'Standard Pack', amount: 100, priceUsd: 2.49, priceInr: 210 },
      { id: 'bigo-2', name: 'Gold Pack', amount: 500, priceUsd: 11.99, priceInr: 990 },
      { id: 'bigo-3', name: 'Diamond Pack', amount: 1000, priceUsd: 22.99, priceInr: 1900, popular: true },
      { id: 'bigo-4', name: 'Imperial Pack', amount: 2500, priceUsd: 54.99, priceInr: 4550 },
    ]
  },
  {
    id: 'poppo-live',
    name: 'Poppo Live',
    icon: 'Sparkles',
    description: 'High-traffic live video broadcasting application with interactive hosts.',
    packages: [
      { id: 'poppo-1', name: 'Beginner Bundle', amount: 10000, priceUsd: 1.50, priceInr: 125 },
      { id: 'poppo-2', name: 'Advancer Bundle', amount: 50000, priceUsd: 6.99, priceInr: 580 },
      { id: 'poppo-3', name: 'Master Bundle', amount: 100000, priceUsd: 12.99, priceInr: 1080, popular: true },
      { id: 'poppo-4', name: 'Legend Bundle', amount: 500000, priceUsd: 59.99, priceInr: 4990 },
    ]
  },
  {
    id: 'bathe-live',
    name: 'Bathe Live',
    icon: 'Flame',
    description: 'Emerging chat and live platform. Buy coins securely to support your hosts.',
    packages: [
      { id: 'bathe-1', name: 'Bronze Pack', amount: 150, priceUsd: 1.99, priceInr: 165 },
      { id: 'bathe-2', name: 'Silver Pack', amount: 450, priceUsd: 5.49, priceInr: 455 },
      { id: 'bathe-3', name: 'Gold Pack', amount: 1000, priceUsd: 10.99, priceInr: 910, popular: true },
      { id: 'bathe-4', name: 'Platinum Pack', amount: 2500, priceUsd: 24.99, priceInr: 2080 },
    ]
  }
];

export const SOCIAL_ASSETS: SocialAsset[] = [
  // YouTube Channels
  {
    id: 'yt-1',
    platform: 'youtube',
    title: 'Tech Reviews & Unboxings',
    subscribers: '125K',
    niche: 'Technology',
    price: 3499,
    isMonetized: true,
    engagementRate: '4.8%',
    description: 'Active tech niche channel with stable monthly ad revenue. High US/UK organic audience distribution.'
  },
  {
    id: 'yt-2',
    platform: 'youtube',
    title: 'Healthy Cooking & Baking recipes',
    subscribers: '45K',
    niche: 'Food/Cooking',
    price: 1200,
    isMonetized: true,
    engagementRate: '6.2%',
    description: 'Fully monetized cooking channel with a passionate viewer community and evergreen content.'
  },
  // Instagram Accounts
  {
    id: 'ig-1',
    platform: 'instagram',
    title: '@urban_menswear_fashion',
    subscribers: '88K',
    niche: 'Fashion/Lifestyle',
    price: 950,
    isMonetized: false,
    engagementRate: '5.4%',
    description: 'Aesthetic street fashion page. Earns from brand endorsements and sponsorship placements.'
  },
  {
    id: 'ig-2',
    platform: 'instagram',
    title: '@travel_escape_wild',
    subscribers: '150K',
    niche: 'Travel/Photography',
    price: 1850,
    isMonetized: false,
    engagementRate: '3.9%',
    description: 'Large travel content hub. Features high-quality images and highly interactive story views.'
  },
  // Facebook Pages
  {
    id: 'fb-1',
    platform: 'facebook',
    title: 'Meme Central Daily',
    subscribers: '210K',
    niche: 'Entertainment',
    price: 1100,
    isMonetized: true,
    engagementRate: '8.1%',
    description: 'Highly active Facebook page with massive daily reach and Instant Articles monetization enabled.'
  },
  {
    id: 'fb-2',
    platform: 'facebook',
    title: 'Startup & Founders network',
    subscribers: '65K',
    niche: 'Business/Finance',
    price: 850,
    isMonetized: false,
    engagementRate: '4.2%',
    description: 'High-quality professional audience. Ideal for promoting SaaS products, books, and courses.'
  }
];

export const CRYPTO_COINS = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', icon: 'Coins', rateUsd: 61250 },
  { id: 'usdt', name: 'Tether', symbol: 'USDT', icon: 'DollarSign', rateUsd: 1.00 },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', icon: 'TrendingUp', rateUsd: 3380 },
];

export const FAQS = [
  {
    question: 'How long do token top-ups take to reflect in my account?',
    answer: 'Most token top-ups are processed instantly. Under rare high-traffic scenarios, it may take up to 10–15 minutes. If it does not reflect after that, our 24/7 support team is available via WhatsApp.'
  },
  {
    question: 'Is the social media account transfer secure?',
    answer: 'Absolutely. We act as a trusted middleman escrow service. We secure the credentials, verify the ownership details, confirm full monetization status, and then coordinate the handover safely.'
  },
  {
    question: 'How does the cash withdrawal service work if I don\'t have a bank account or crypto wallet?',
    answer: 'It\'s simple: You direct your streaming application earnings or online balances to our company payouts. Once we receive the payment, we convert it and hand over the cash to you locally or send it to your trusted mobile cash network.'
  },
  {
    question: 'What payment methods do you support for purchasing services?',
    answer: 'We support local payment routes such as UPI, direct bank transfers (IMPS/NEFT), credit/debit cards, and major cryptocurrencies like BTC, Ethereum, and USDT.'
  },
  {
    question: 'Do you charge a fee for withdrawal services?',
    answer: 'Yes, we charge a small processing fee ranging from 1.5% to 3% depending on the amount and cash payout channel selected. The exact breakdown is visible on the withdrawal page before submission.'
  }
];
