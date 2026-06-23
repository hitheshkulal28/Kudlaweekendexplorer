export interface ItineraryItem {
  id: string;
  time: string;
  type: 'food' | 'culture' | 'beach' | 'buffer' | 'transit' | 'recreation';
  title: string;
  subtitle?: string;
  shortDescription: string;
  description: string;
  image?: string;
  mapUrl?: string;
  additionalLinkText?: string;
  additionalLinkUrl?: string;
  isBuffer?: boolean;
}

export interface Phrase {
  english: string;
  tulu: string;
  kannada: string;
  malayalam: string;
  pronunciation: string;
  category: string;
}

export interface LogisticsTips {
  autoFare: {
    minimum: string;
    perKm: string;
    nightSurcharge: string;
    proTip: string;
  };
  weather: {
    temp: string;
    humidity: string;
    essentialTip: string;
    hydrationTip: string;
  };
  phrases: Phrase[];
}

export const ITINERARY_DATA: Record<'day1' | 'day2', ItineraryItem[]> = {
  day1: [
    {
      id: 'd1-mangaladevi',
      time: '07:00 AM - 08:00 AM',
      type: 'culture',
      title: 'Mangaladevi Temple morning visit',
      subtitle: 'Bolara, Mangalore',
      shortDescription: 'Witness early morning rituals at the 9th-century temple that named the city.',
      description: 'Start your journey at the divine Mangaladevi Temple. Built in Kerala-style wooden architecture by the Alupa dynasty, this powerful shrine dedicated to Shakti/Mangaladevi defines the spiritual core and is the namesake of Mangalore.',
      image: '/src/assets/images/Mangaladevi-temple.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mangaladevi+Temple+Mangalore',
      additionalLinkText: 'Temple Legend & Timings',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Mangaladevi+Temple+Mangalore'
    },
    {
      id: 'd1-buf0',
      time: '08:00 AM - 08:20 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '20 min auto connection (Pandeshwara railway gate warning)',
      description: 'Hop on a clean, metered auto from Bolara up towards Car Street for breakfast.',
      isBuffer: true
    },
    {
      id: 'd1-breakfast',
      time: '08:20 AM - 09:30 AM',
      type: 'food',
      title: 'Mangalore Buns Breakfast',
      subtitle: 'New Taj Mahal Cafe (Car Street)',
      shortDescription: 'Sweet banana-infused buns served hot with coconut chutney & potato sagu.',
      description: 'Savor fluffy, sweet banana-infused Mangalore Buns (Bajjis)—an ultimate coastal breakfast classic. Pair it with hot filter coffee or sweet tea in this iconic, centuries-old GSB heritage cafe.',
      image: '/src/assets/images/Mangalore-buns.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=New+Taj+Mahal+Cafe+Car+Street+Mangalore',
      additionalLinkText: 'View Popular Menu',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=New+Taj+Mahal+Cafe+Car+Street+Mangalore'
    },
    {
      id: 'd1-buf1',
      time: '09:30 AM - 09:45 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '15 min connection',
      description: 'Take a direct auto-rickshaw ride up Lighthouse Hill to reach the peaceful grounds of St. Aloysius Chapel.',
      isBuffer: true
    },
    {
      id: 'd1-chapel',
      time: '09:45 AM - 11:00 AM',
      type: 'culture',
      title: 'St. Aloysius Chapel Frescoes',
      subtitle: 'Colaco Hill Road',
      shortDescription: 'Marvel at exquisite 19th-century oil-on-canvas ceilings comparable to the Sistine Chapel.',
      description: 'Step into a world-class historical gem. Commissioned in 1899, the walls are entirely adorned with majestic fresco and canvas paintings by Italian artist Brother Antonio Moscheni, illustrating life stories of Ignatius of Loyola and Aloysius Gonzaga.',
      image: '/src/assets/images/Aloysius-chapel.png',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=St.+Aloysius+Chapel+Mangalore',
      additionalLinkText: 'Visitor Art Guide',
      additionalLinkUrl: 'https://staloysiuschapel.in'
    },
    {
      id: 'd1-buf2',
      time: '11:00 AM - 11:30 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '30 min travel/transit',
      description: 'Auto ride down to Bunder area. Ready your tastebuds for the authentic spice levels of local seafood.',
      isBuffer: true
    },
    {
      id: 'd1-lunch',
      time: '11:30 AM - 01:00 PM',
      type: 'food',
      title: 'Epicurean Seafood Lunch',
      subtitle: 'Giri Manja\'s (Bunder)',
      shortDescription: 'Legendary seafood eatery serving hot Anjal fish fry and curry.',
      description: 'Enter a heritage house tucked into Bunder lanes that serves Mangalore\'s absolute finest seafood. Taste the incredible pan-fried Anjal (Seer Fish) or Pomfret dressed in slow-roasted home-made masalas, served with boiled red rice, local curry, and buttermilk.',
      image: '/src/assets/images/ghee_roast_feast_1782125306639.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Giri+Manjas+Mangalore',
      additionalLinkText: 'Check Wait Times',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Giri+Manjas+Mangalore'
    },
    {
      id: 'd1-buf3',
      time: '01:00 PM - 01:30 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '30 min travel/transit',
      description: 'Board an auto to Boloor to catch the ferry. Take a moment to capture the backwater estuary view.',
      isBuffer: true
    },
    {
      id: 'd1-ferry',
      time: '01:30 PM - 03:00 PM',
      type: 'culture',
      title: 'Sultan Battery Watchtower & Ferry',
      subtitle: 'Boloor Jetty',
      shortDescription: 'Explore Tipu Sultan\'s 1784 defensive watchtower and cross the river by ferry.',
      description: 'Climb the black stone watchtower built in 1784 to guard the Gurupura river from British naval ships. Afterwards, climb onto the classic wooden passenger ferry to sail across the scenic, palm-fringed backwater to the beach head.',
      image: '/src/assets/images/Sulthan-Bathery.png',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sultan+Battery+Mangalore',
      additionalLinkText: 'Ferry Timing Guide',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Sultan+Battery+Mangalore'
    },
    {
      id: 'd1-buf4',
      time: '03:00 PM - 03:30 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '30 min travel/transit',
      description: 'Amble along the sandy boardwalk directly from the ferry jetty to the pine forest entrance.',
      isBuffer: true
    },
    {
      id: 'd1-beach',
      time: '03:30 PM - 06:30 PM',
      type: 'beach',
      title: 'Tannirbhavi Pine Beach & Sunset',
      subtitle: 'Tannirbhavi spit',
      shortDescription: 'Relax in tall pine groves and enjoy a stellar Arabian Sea sunset.',
      description: 'Lounge in the cool shade of coastal pine forests flanking pristine sands. Walk along the broad, safe coastline, witness a majestic sunset over the Arabian sea, and grab a packet of spicy Charmuri (tasty puffed rice salad) from local stalls.',
      image: '/src/assets/images/Tannirbavi-beach.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tannirbhavi+Beach+Mangalore',
      additionalLinkText: 'Beach Safety Rules',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Tannirbhavi+Beach+Mangalore'
    },
    {
      id: 'd1-buf5',
      time: '06:30 PM - 07:15 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '45 min travel/transit',
      description: 'Ride an auto over the Kulur bridge back to the heart of the city (Hampankatta / Lalbagh).',
      isBuffer: true
    },
    {
      id: 'd1-dessert',
      time: '07:15 PM - 08:30 PM',
      type: 'food',
      title: 'Pabbas Iconic "Gadbad" Ice Cream',
      subtitle: 'Pabbas, Lalbagh',
      shortDescription: 'Eat the ultra-famous layered Gadbad sundae at Mangalore\'s signature dessert spot.',
      description: 'Celebrate your first night in Kudla with "Gadbad"—the supreme ice cream dish born right here. It features tall layers of dry fruits, multi-flavored ice cream scoops, delicious jelly, and sliced mangoes. Truly a culinary rite of passage.',
      image: '/src/assets/images/gadbad_ice_cream_1782125345982.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pabbas+Ice+Cream+Mangalore',
      additionalLinkText: 'View Ice Cream Menu',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Pabbas+Ice+Cream+Mangalore'
    }
  ],
  day2: [
    {
      id: 'd2-kadri',
      time: '07:00 AM - 08:15 AM',
      type: 'culture',
      title: 'Kadri Manjunatha Temple visit',
      subtitle: 'Kadri Hills, Mangalore',
      shortDescription: 'Explore the ancient 10th-century cave channels and the natural fresh hot water lagoons.',
      description: 'Start day 2 at Kadri hills, home to the centuries-old sanctuary of Kadri Manjunatha. Observe the stunning stone-crafted ponds fed continuously by pure mountain water springs (the Gomukhas) and see legendary statues dating back to Buddhist Vajrayana roots.',
      image: '/src/assets/images/Kadri-temple.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kadri+Manjunatha+Temple+Mangalore',
      additionalLinkText: 'Spring Water Wonders',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Kadri+Manjunatha+Temple+Mangalore'
    },
    {
      id: 'd2-buf0',
      time: '08:15 AM - 08:35 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '20 min auto connection',
      description: 'Catch an auto ride down from the scenic Kadri hills to the breakfast diner.',
      isBuffer: true
    },
    {
      id: 'd2-breakfast',
      time: '08:35 AM - 09:35 AM',
      type: 'food',
      title: 'Kottige & Goli Baje Feast',
      subtitle: 'Hotel Ayodhya',
      shortDescription: 'Traditional GSB breakfast with jackfruit leaf idlis & fluffy bondas.',
      description: 'Sink your teeth into authentic Goli Baje (crisp ginger-chili local flour fritters) and Kottige (jackfruit leaf-steamed idlis). Best washed down with a glass of piping hot sweet ginger tea or rich chicory filter coffee.',
      image: '/src/assets/images/Golibaje.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Ayodhya+Mangalore',
      additionalLinkText: 'View Daily Specials',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Ayodhya+Mangalore'
    },
    {
      id: 'd2-buf1',
      time: '09:35 AM - 09:45 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '10 min connection',
      description: 'A brief, relaxing auto ride through the busy Sunday market lanes of old Kodialbail to Kudroli Temple.',
      isBuffer: true
    },
    {
      id: 'd2-temple',
      time: '09:45 AM - 11:15 AM',
      type: 'culture',
      title: 'Kudroli Gokarnanatheshwara Temple',
      subtitle: 'Kudroli',
      shortDescription: 'Admire the radiant golden gopuram and serene spiritual fountains.',
      description: 'Find peace in this modern marvel. Rebuilt in an elegant Chola-style layout with towering golden domes (gopurams) and water fountains, it was founded by great social reformer Narayana Guru to promote casteless and unified worship.',
      image: '/src/assets/images/Kudroli-temple.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kudroli+Gokarnanatha+Temple+Mangalore',
      additionalLinkText: 'Temple Dress Code Info',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Kudroli+Gokarnanatha+Temple+Mangalore'
    },
    {
      id: 'd2-buf2',
      time: '11:15 AM - 11:45 AM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '30 min travel/transit',
      description: 'Navigate to Hampankatta for Mangalore\'s crowning culinary art-form: Ghee Roast.',
      isBuffer: true
    },
    {
      id: 'd2-lunch',
      time: '11:45 AM - 01:15 PM',
      type: 'food',
      title: 'Sizzling Ghee Roast Feast',
      subtitle: 'Machali Restaurant (or Maharaja Restaurant)',
      shortDescription: 'Legendary chicken/paneer ghee roast served with soft lacy neer dosa.',
      description: 'Feast upon Kundapur Ghee Roast: choice chicken cuts or fresh cottage cheese pan-charred in an ancient red masala heavy with dry chilies, coriander, tamarind, and a heavy ladle of thick, rich clarified ghee butter. Eat with soft paper-thin Neer Dosas.',
      image: '/src/assets/images/Giri-Manjas.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Machali+Restaurant+Mangalore',
      additionalLinkText: 'View Full Seafood Rates',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Machali+Restaurant+Mangalore'
    },
    {
      id: 'd2-buf3',
      time: '01:15 PM - 02:00 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '45 min highway ride',
      description: 'Sit back and enjoy a breezy 12km highway cruise southward to the rocky Someshwara beach head.',
      isBuffer: true
    },
    {
      id: 'd2-cliff',
      time: '02:00 PM - 03:30 PM',
      type: 'beach',
      title: 'Someshwara Beach & Rudra Shile Rocks',
      subtitle: 'Someshwar',
      shortDescription: 'Gaze at the massive sacred volcanic sea rocks and cliffside temple.',
      description: 'Marvel at "Rudra Shile"—enormous pre-historical granite boulders protruding boldly into crashing ocean surf. Visit the ancient Somanatheshwara Temple atop the green cliff for sweeping, long-distance vistas of the endless blue coastline.',
      image: '/src/assets/images/Someshwara-beach.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Someshwara+Beach+Mangalore',
      additionalLinkText: 'Temple Legend & History',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Someshwara+Beach+Mangalore'
    },
    {
      id: 'd2-buf4',
      time: '03:30 PM - 04:00 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '30 min drive north',
      description: 'Transit to the quiet, pristine sands of Ullal or take a bypass back towards Surathkal cliffs.',
      isBuffer: true
    },
    {
      id: 'd2-lighthouse',
      time: '04:00 PM - 07:00 PM',
      type: 'beach',
      title: 'Surathkal Lighthouse View',
      subtitle: 'Surathkal',
      shortDescription: 'Ascend the tall red-striped lighthouse and walk on pristine rocky beaches.',
      description: 'Ascend the winding steps of the iconic Surathkal Lighthouse for a beautiful panoramic coastal sunrise/sunset horizon views. Stroll along the rocky beach where fresh sea shells accumulate beneath crashing waves.',
      image: '/src/assets/images/Surathkal-LH.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Surathkal+Lighthouse+Mangalore',
      additionalLinkText: 'Lighthouse Timings',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Surathkal+Lighthouse+Mangalore'
    },
    {
      id: 'd2-buf5',
      time: '07:00 PM - 07:45 PM',
      type: 'buffer',
      title: 'Transit Buffer',
      shortDescription: '45 min city return',
      description: 'Time to head back to city limits for a celebratory parting meal.',
      isBuffer: true
    },
    {
      id: 'd2-dinner',
      time: '07:45 PM - 09:30 PM',
      type: 'food',
      title: 'Celebratory Rooftop dinner',
      subtitle: 'Maharaja Family Restaurant (Balmatta)',
      shortDescription: 'A majestic parting dinner of rich Ghee Roasts and fluffy Neer Dosas.',
      description: 'Wrap up your high-energy 48 hours with a grand meal under the stars at Balmatta. Reflect on your Mangalorean adventure over local ghee roast, squid chilly, mutton pepper dry, paneer ghee roast, and thin, pillowy soft local rice crêpes.',
      image: '/src/assets/images/gheeroast.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Maharaja+Restaurant+Mangalore',
      additionalLinkText: 'Balmatta Dinner Map',
      additionalLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Maharaja+Restaurant+Mangalore'
    }
  ]
};

export const LOGISTICS_TIPS: LogisticsTips = {
  autoFare: {
    minimum: '₹35 (First 1.5 km)',
    perKm: '₹17 per Km additional',
    nightSurcharge: '1.5x standard fare (10:00 PM - 05:00 AM)',
    proTip: 'Mangalorean drivers are famous for running strictly on standard digital meters! Simply request "Meter paadle" (Tulu) or "Meter haaki" (Kannada) when climbing in.'
  },
  weather: {
    temp: '27°C - 33°C',
    humidity: '75% - 92% (High coastal humidity)',
    essentialTip: 'Carry a heavy-duty portable umbrella. It shields from sudden heavy monsoons (June-Sept) and the blazing sun during other months.',
    hydrationTip: 'Enjoy super fresh tender coconuts (known as Tulu "Bonda") available at street-side stalls for ~₹45 for instantaneous rehydration!'
  },
  phrases: [
    {
      english: 'Thank you very much',
      tulu: 'Jinja Solmelu',
      kannada: 'Tumbaa Dhanyavadagalu',
      malayalam: 'Valare Nanni',
      pronunciation: 'Jin-ja Sol-meh-loo',
      category: 'Greetings & Essentials'
    },
    {
      english: 'How are you?',
      tulu: 'Encha ullar?',
      kannada: 'Hegiddeera?',
      malayalam: 'Sugamano?',
      pronunciation: 'En-cha ool-lar',
      category: 'Greetings & Essentials'
    },
    {
      english: 'Local city name',
      tulu: 'Kudla',
      kannada: 'Mangalooru',
      malayalam: 'Mangalapuram',
      pronunciation: 'Kood-la',
      category: 'Greetings & Essentials'
    },
    {
      english: 'Put the meter (fare)',
      tulu: 'Meter paadle',
      kannada: 'Meter haaki',
      malayalam: 'Meter idoo',
      pronunciation: 'Mee-ter paad-le',
      category: 'Transportation & Navigation'
    },
    {
      english: 'Where is this place?',
      tulu: 'Ee jaaga olundu?',
      kannada: 'Ee jaaga ellide?',
      malayalam: 'Ee sthalam evideya?',
      pronunciation: 'Ee jaa-ga ol-un-doo',
      category: 'Transportation & Navigation'
    },
    {
      english: 'Stop here / Slow down',
      tulu: 'Mulpa unthaale',
      kannada: 'Illi nillisi',
      malayalam: 'Ivide nirthoo',
      pronunciation: 'Mul-pa oon-thaa-le',
      category: 'Transportation & Navigation'
    },
    {
      english: 'Is this food very spicy?',
      tulu: 'Undu vanas mast kaara unda?',
      kannada: 'Ee oota tumbaa khara ideya?',
      malayalam: 'Ee bhakshanam nalla erivulla aano?',
      pronunciation: 'Oon-doo va-nas mast kaa-ra oon-da',
      category: 'Dining & Ordering'
    },
    {
      english: 'Give me tender coconut water',
      tulu: 'Enk bonda korle',
      kannada: 'Nange elneeru kodi',
      malayalam: 'Enikku karikkin vellam tharoo',
      pronunciation: 'Yenk bon-da kor-le',
      category: 'Dining & Ordering'
    },
    {
      english: 'No ice, clean water please',
      tulu: 'Ice paadodchi, neer korle',
      kannada: 'Ice beda, neeru kodi',
      malayalam: 'Ice venda, vellam tharoo',
      pronunciation: 'Ice paa-dod-chi, neer kor-le',
      category: 'Dining & Ordering'
    },
    {
      english: 'Please help me',
      tulu: 'Enk saaya malpule',
      kannada: 'Dayavittu sahaya maadi',
      malayalam: 'Enne onnu sahayikkyoo',
      pronunciation: 'Yenk saa-ya mal-poo-le',
      category: 'Emergency & Assistance'
    },
    {
      english: 'Where is the medical store?',
      tulu: 'Medical store olundu?',
      kannada: 'Hathrada medical shop ellide?',
      malayalam: 'Aduthulla medical shop evideya?',
      pronunciation: 'Med-i-cal store ol-un-doo',
      category: 'Emergency & Assistance'
    }
  ]
};
