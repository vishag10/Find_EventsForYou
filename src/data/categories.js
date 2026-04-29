import {
  Music, Mic2, Cpu, PartyPopper, Trophy, UtensilsCrossed
} from 'lucide-react';

export const categories = [
  {
    id: 'music',
    name: 'Music',
    icon: Music,
    color: '#a78bfa',
    bgColor: 'rgba(167, 139, 250, 0.15)',
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
    description: 'Concerts, live bands, DJ nights & music festivals',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    icon: Mic2,
    color: '#fbbf24',
    bgColor: 'rgba(251, 191, 36, 0.15)',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    description: 'Stand-up comedy, open mics & improv shows',
  },
  {
    id: 'tech',
    name: 'Tech',
    icon: Cpu,
    color: '#22d3ee',
    bgColor: 'rgba(34, 211, 238, 0.15)',
    gradient: 'linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)',
    description: 'Hackathons, meetups, workshops & conferences',
  },
  {
    id: 'nightlife',
    name: 'Nightlife',
    icon: PartyPopper,
    color: '#f472b6',
    bgColor: 'rgba(244, 114, 182, 0.15)',
    gradient: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)',
    description: 'Club nights, rooftop parties & themed events',
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: Trophy,
    color: '#34d399',
    bgColor: 'rgba(52, 211, 153, 0.15)',
    gradient: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
    description: 'Matches, tournaments, marathons & fitness events',
  },
  {
    id: 'food',
    name: 'Food & Drinks',
    icon: UtensilsCrossed,
    color: '#fb923c',
    bgColor: 'rgba(251, 146, 60, 0.15)',
    gradient: 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)',
    description: 'Food festivals, pop-ups, tastings & brunches',
  },
];

export const getCategoryById = (id) => categories.find(c => c.id === id);
