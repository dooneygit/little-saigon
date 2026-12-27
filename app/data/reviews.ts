export type Review = {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
  rating: number;
  text: string;
};

/** Real Google reviews left for Little Saigon Nails & Spa. */
export const reviews: Review[] = [
  {
    id: 1,
    name: 'shelby j',
    initials: 'SJ',
    avatarColor: '#4285F4',
    rating: 5,
    text: "Mimi was lovely! Service was quick and painless (I have been to multiple salons that have cut me lol). I got a new set of short bio gel nails. Staff offered refreshments multiple times, which was so thoughtful. Modest prices, exceptional service, and real comfy chairs (it’s really cute inside too!). Definitely returning to this gem:)",
  },
  {
    id: 2,
    name: 'Ash C',
    initials: 'AC',
    avatarColor: '#EA4335',
    rating: 5,
    text: "Quinn gave me the most gorgeous set of bio gel nails I've ever had! Quinn worked quickly and efficiently, yet was very careful and precise with her applications. She was also so kind and patient with me, and made sure I left happy.",
  },
  {
    id: 3,
    name: 'Darlene Morton',
    initials: 'DM',
    avatarColor: '#34A853',
    rating: 5,
    text: "The BEST nail salon, ever! I was immediately welcomed, questions answered — as it has been a few years, since my last salon visit. The owner (Tommy) introduced himself, and ensured I was comfortable. The nail stylist was very sweet, making great suggestions based upon what I was looking for. I did not, at any time, feel rushed but welcomed. The stylist (Mimi) took her time and went above and beyond. I cannot be happier or more impressed with the service, the set up and cleanliness of this salon.",
  },
  {
    id: 4,
    name: 'Stephanie Beaulieu',
    initials: 'SB', 
    avatarColor: '#4285F4',
    rating: 5,
    text: 'Had an amazing experience at Little Saigon and Mimi did a perfect job on my daughter’s first pair of gel nails! Christine knocked it out of the park with the custom Stitch nails too!'
  },
  {
    id: 5,
    name: 'Elizabeth Bentley',
    initials: 'EB', 
    avatarColor: '#EA4335',
    rating: 5,
    text: 'First time guest and my goodness did this team give me an amazing experience. Ashley did my pedicure and did a very clean and cute pedicure! Jan did my bio gel nail and wow, she did an absolutely spectacular job! My nails look absolutely phenomenal and she exceeded anything I thought possible! I will recommend jan and this salon to all my girlies and will be back!!! I cannot recommend jan enough she stayed 30 minutes after close to finish my nails and they look fantastic. I super appreciate her 💗💗'
  },
  {
    id: 6,
    name: 'Julia Evanovitch',
    initials: 'JE', 
    avatarColor: '#34A853',
    rating: 5,
    text: 'This salon is a gem! The staff are amazing, the vibes are perfect, and my nails have never looked better. Plus, the complimentary beverages? Such a cute bonus! I always look forward to coming back! Thank you Mimi and team! :)'
  },
  {
    id: 7,
    name: 'Rachel Kennedy',
    initials: 'RK', 
    avatarColor: '#4285F4',
    rating: 5,
    text: 'I have been coming to see Mya at Little Saigon for over two years and I am always extremely satisfied with my nails, no matter what design I ask for she always blows my expectations out of the park! I 100% recommend both Mya and Little Saigon to anyone who is looking for a new nail place!'
  },
  {
    id: 8,
    name: 'Joanna Nicole',
    initials: 'JN', 
    avatarColor: '#EA4335',
    rating: 5,
    text: 'Love this salon. All of the employees are so fun to talk to, super friendly and all do amazing work. I’ve been coming here for nails since it opened. I show a picture of what I want and it’s matched 100%, not to mention they always accommodate walk ins! Favourite salon in Hamilton hands down. I recommend having lunch next door as well!!'
  },
  {
    id: 9,
    name: 'Lisa Scott',
    initials: 'LS', 
    avatarColor: '#34A853',
    rating: 5,
    text: 'The best nail salon in Hamilton!!!! The environment is is clean and the ladies are always nice. My nails ways look fantastic. I’ve been to a few (hundred) nail salons in my day but little Saigon will always be my favourite!!!! I recommend trying the salt scrub and massage with your pedicure.'
  },
];

/** The three shown on the home page. */
export const featuredReviews = [reviews[1], reviews[5], reviews[8]];
