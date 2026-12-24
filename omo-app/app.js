/* omo prototype. Places, ratings, prices and distances come from the original omo screens unless marked. */

// ---------- content ----------
const Y = '#efb038', P = '#ed9eb0', B = '#a9d2db', O = '#f0703f', G = '#adae30';
const CATS = { // name: [icon, shape, colour]
  Restaurants: ['silverware-fork-knife', 'circle', Y], Dessert: ['ice-cream', 'puff', P], Cafe: ['coffee', 'circle', B],
  Takeout: ['food-takeout-box', 'square', O], Brunch: ['food-pancakes', 'circle', P], Drinks: ['boba', 'dome', B],
  'Sports & Fitness': ['run', 'circle', O], Strategy: ['chess-pawn', 'square', B], 'Water Activities': ['surfing', 'circle', B],
  Games: ['gamepad-variant', 'square', Y], Libraries: ['bookshelf', 'dome', G], 'Arts & Crafts': ['palette', 'puff', P],
  'Cultural Events': ['party-popper', 'circle', Y], Museums: ['bank', 'dome', Y], Movies: ['movie-open', 'square', P],
  Gyms: ['dumbbell', 'circle', O], 'Performing Arts': ['drama-masks', 'dome', P], Nightlife: ['glass-cocktail', 'puff', B],
  Parks: ['bench-back', 'dome', G], Educational: ['school', 'square', B], 'Nature Trail': ['pine-tree', 'circle', G],
  Attractions: ['ferris-wheel', 'circle', P],
};
const FOOD = ['Restaurants', 'Dessert', 'Cafe', 'Takeout', 'Brunch', 'Drinks'];
const FUN = Object.keys(CATS).filter(c => !FOOD.includes(c));
const ALIAS = { Dining: 'Restaurants', Fitness: 'Sports & Fitness' };
const cat = c => CATS[ALIAS[c] || c];

// Opening hours, access details, descriptions, and the scores other than Studio.89's are sample content.
// mark: the place's own marker. shelter and access feed the filters.
const PLACES = [
  { id: 'dave', name: "Dave & Buster's", kind: 'Games', in: ['Games', 'Restaurants', 'Nightlife', 'Drinks'], mark: ['gamepad-variant', 'square', Y], stars: 4.3, reviews: 486, price: '$', km: 3.6, img: 'arcade', tags: ['Games', 'Dining', 'Indoors'], open: [11, 24], scores: [4.4, 4.1, 4.2], at: [322, 430], shelter: ['Indoor'], access: ['wheel', 'transit', 'wash'], about: 'Arcade games, food and drinks under one roof. Best with a group.' },
  { id: 'hub', name: 'Hub Climbing', kind: 'Fitness', in: ['Gyms', 'Sports & Fitness'], mark: ['dumbbell', 'circle', O], stars: 3.9, reviews: 264, price: '$', km: 6.2, img: 'climb', hero: 'boulder', tags: ['Fitness', 'Gym', 'Indoors'], open: [9, 22], scores: [4.2, 3.6, 3.9], at: [296, 628], shelter: ['Indoor'], access: ['transit', 'pride'], about: 'Indoor climbing with routes for a first visit or your fiftieth.' },
  { id: 'gg', name: 'GG! Gaming Café', kind: 'Cafe', in: ['Cafe', 'Games', 'Strategy', 'Drinks'], mark: ['dice-multiple', 'square', P], stars: 4.1, reviews: 198, price: '$', km: 2.1, img: 'gg', hero: 'catan', tags: ['Cafe', 'Games', 'Indoors'], open: [11, 23], scores: [4.3, 4.0, 4.1], at: [464, 528], shelter: ['Indoor'], access: ['transit', 'pride'], promoted: true, about: 'Pick a board game off the shelf, order a latte and stay a while.' },
  { id: 'studio89', name: 'Studio.89', kind: 'Cafe', in: ['Cafe', 'Dessert', 'Games'], mark: ['coffee', 'circle', B], stars: 4.5, reviews: 311, price: '$', km: 5.3, img: 'studio89', tags: ['Dessert', 'Cafe', 'Indoors'], open: [9, 23], scores: [4.5, 4.6, 4.7], at: [524, 672], shelter: ['Indoor'], access: ['wheel', 'transit', 'pride', 'wash'], fav: true, popular: true, address: '2520 Eglinton Ave W Unit 1, Mississauga, ON L5M 0Y4', site: 'studio89.org', about: 'A comfortable café for morning coffee, dessert and board games with friends.' },
  { id: 'rec', name: 'Rec Room', kind: 'Games', in: ['Games', 'Restaurants', 'Nightlife', 'Attractions'], mark: ['bowling', 'circle', Y], stars: 4.8, reviews: 652, price: '$$', km: 4.1, img: 'recroom', tags: ['Games', 'Dining', 'Indoors'], open: [16, 25], scores: [4.9, 4.6, 4.7], at: [314, 522], shelter: ['Indoor'], access: ['wheel', 'wash'], popular: true, night: true, about: 'Arcade games, bowling and a bite to eat for a night out.' },
  { id: 'bar6ix', name: 'Bar 6ix', kind: 'Dining', in: ['Restaurants', 'Nightlife', 'Drinks'], mark: ['glass-cocktail', 'puff', B], stars: 4.1, reviews: 143, price: '$', km: 2.7, img: 'bar6ix', hero: 'bar', tags: ['Dining', 'Drinks', 'Indoors'], open: [12, 26], scores: [4.2, 4.3, 4.0], at: [496, 396], shelter: ['Indoor'], access: ['transit'], night: true, about: 'A restaurant and bar for dinner, drinks and the game.' },
  { id: 'doris', name: "Doris' Bistro-Cafe", kind: 'Cafe', in: ['Cafe', 'Brunch', 'Dessert', 'Restaurants'], mark: ['cupcake', 'puff', P], stars: 4.8, reviews: 227, price: '$$', km: 4.1, img: 'doris', hero: 'cafe', tags: ['Cafe', 'Brunch', 'Dessert'], open: [8, 17], scores: [4.8, 4.5, 4.8], at: [608, 456], shelter: ['Indoor'], access: ['wheel', 'pride'], about: 'A bistro and café with brunch plates and chocolate-dipped strawberries.' },
  // Placeholder: the original screens have no park.
  { id: 'birch', name: 'Birch Trail', kind: 'Parks', in: ['Parks', 'Nature Trail'], mark: ['pine-tree', 'circle', G], stars: 4.7, reviews: 89, price: 'Free', km: 4.1, img: 'trail', tags: ['Parks', 'Outdoors'], open: [6, 21], scores: [4.8, 4.2, 4.6], at: [596, 524], shelter: ['Outdoor', 'Shade'], access: ['pride'], about: 'A shaded path through the trees, with benches along the way.' },
];
const HIGH = [ // highlight, filter label, icon, shape, colour, rule
  ['Great prices', null, 'cash-multiple', 'circle', G, p => p.price === '$'],
  ['Lovely atmosphere', 'Great atmosphere', 'weather-sunny', 'circle', Y, p => p.scores[0] >= 4.3],
  ['Plenty of seating', 'Plenty seating', 'sofa', 'circle', B, p => p.scores[1] >= 4.2],
  ['Very clean', 'Very clean', 'broom', 'circle', P, p => p.scores[2] >= 4.5],
  ['Local favourite', 'Local Favourite', 'heart', 'circle', O, p => p.fav],
];
const ACCESS = [['wheel', 'Wheelchair-accessible'], ['transit', 'Transportation nearby'], ['pride', '2SLGBTQIA+ Friendly'], ['wash', 'Accessible washroom']];

// Reviews: [name, stars, date, likes, text], newest first. Jimmy's and Sreelakshmi's come from the original screen;
// the rest, and the star breakdowns, are sample content. Each breakdown adds up to the place's total and average.
const SPREAD = { // 5 stars down to 1
  dave: [285, 117, 45, 23, 16],
  hub: [96, 94, 40, 20, 14],
  gg: [87, 71, 21, 11, 8],
  rec: [529, 119, 2, 1, 1],
  bar6ix: [63, 51, 15, 8, 6],
  doris: [189, 34, 2, 1, 1],
  birch: [69, 16, 2, 1, 1],
  studio89: [210, 66, 21, 8, 6],
};
const REVIEWS = {
  studio89: [
    ['Jimmy Sonbuchner', 5, 'July 2024', 12, 'I love playing here with my buddies every month. Good food and fun games.'],
    ['Sreelakshmi Shankar', 5, 'July 2024', 9, 'They have a good selection of board games. My fav is definitely CodeNames.'],
    ['Kojo P.', 4, 'July 2024', 4, 'Comfortable seats and good coffee. It fills up on weekends, so come early.'],
    ['Mina T.', 5, 'June 2024', 7, 'I came to study and stayed for dessert. Nobody rushes you out of your seat.'],
    ['Alex R.', 3, 'May 2024', 3, 'The games are great but it gets loud after six. Better for groups than for reading.'],
    ['Priya N.', 4, 'May 2024', 2, 'Plenty of desserts to pick from, and the coffee is strong.'],
    ['Sam O.', 2, 'April 2024', 1, 'We waited half an hour for a table on a Friday. The seating is nice once you get it.'],
    ['Lee C.', 1, 'March 2024', 0, 'Two games had missing pieces the night we went.'],
  ],
  dave: [
    ['Marcus L.', 5, 'July 2024', 14, 'Went with six friends and nobody got bored. The racing games are the best part.'],
    ['Hana K.', 4, 'July 2024', 6, 'Fun night out. Food was better than I expected from an arcade.'],
    ['Devon S.', 5, 'June 2024', 5, 'Great for birthdays. There is enough room for a big group to sit together.'],
    ['Tara M.', 3, 'June 2024', 4, 'Good games, but it is loud, so do not plan on having a real conversation.'],
    ['Omar B.', 2, 'May 2024', 2, 'Too busy on a Saturday. We spent more time in line than on the games.'],
    ['Jules W.', 1, 'April 2024', 1, 'Not for me. The noise and lights were a lot.'],
  ],
  hub: [
    ['Ines G.', 5, 'July 2024', 8, 'First time climbing and the staff walked me through everything.'],
    ['Theo R.', 4, 'July 2024', 5, 'Lots of routes for beginners, and they change them often enough to keep it fresh.'],
    ['Carmen D.', 4, 'June 2024', 3, 'I come alone after work and always end up chatting with someone.'],
    ['Will F.', 3, 'May 2024', 4, 'Good walls, but not many places to sit while you wait for your friends.'],
    ['Nadia P.', 2, 'May 2024', 2, 'Crowded in the evening. Go in the morning if you want a route to yourself.'],
    ['Ben A.', 1, 'April 2024', 0, 'I could not find parking and missed most of my session.'],
  ],
  gg: [
    ['Rosa V.', 5, 'July 2024', 9, 'The staff picked a game for us and taught us how to play it.'],
    ['Imran H.', 4, 'July 2024', 4, 'Good lattes, and a whole wall of games to choose from.'],
    ['Chloe Y.', 5, 'June 2024', 6, 'We stayed four hours. The tables are big enough for the long games.'],
    ['Peter N.', 3, 'June 2024', 2, 'Nice idea and good coffee, but the chairs get uncomfortable after a while.'],
    ['Aisha J.', 2, 'May 2024', 1, 'It was full when we got there. Book a table first.'],
    ['Drew K.', 1, 'March 2024', 0, 'The one game we came for was already taken all night.'],
  ],
  rec: [
    ['Fatima Z.', 5, 'July 2024', 17, 'Bowling, arcade and dinner without leaving the building. Easy pick for a group.'],
    ['Connor E.', 5, 'July 2024', 11, 'Clean, bright and lots to do. The bowling lanes are worth booking ahead.'],
    ['Lily S.', 5, 'June 2024', 8, 'Took my cousins here and they did not want to leave the arcade.'],
    ['Raj T.', 4, 'June 2024', 5, 'Great night. It costs more than I planned once you add food.'],
    ['Monica H.', 3, 'May 2024', 2, 'Fun, but we waited a while for a bowling lane.'],
    ['Eric D.', 2, 'April 2024', 1, 'Too loud for the kids in our group.'],
    ['Joan M.', 1, 'March 2024', 0, 'Our booking got mixed up and we had to come back another day.'],
  ],
  bar6ix: [
    ['Andre C.', 5, 'July 2024', 7, 'Good place to watch the game. You can see a screen from every seat.'],
    ['Steph L.', 4, 'July 2024', 5, 'Friendly service and solid food. The drinks menu is long.'],
    ['Yusuf A.', 4, 'June 2024', 3, 'We grab a table here after work most Thursdays.'],
    ['Kim B.', 3, 'May 2024', 2, 'Food was fine. It gets noisy when there is a game on.'],
    ['Paula R.', 2, 'April 2024', 1, 'Service was slow on a busy night.'],
    ['Greg T.', 1, 'March 2024', 0, 'Could not get a seat without a reservation.'],
  ],
  doris: [
    ['Elena F.', 5, 'July 2024', 13, 'The chocolate strawberries are as good as they look.'],
    ['Noah W.', 5, 'July 2024', 8, 'My favourite brunch in the area. Quiet enough to actually talk.'],
    ['Grace O.', 5, 'June 2024', 6, 'Cozy room, kind staff, and the coffee keeps coming.'],
    ['Vik S.', 4, 'June 2024', 3, 'Lovely brunch. It is a small room, so expect a short wait on Sundays.'],
    ['Dana P.', 3, 'May 2024', 1, 'Dessert was great, but brunch took a while to arrive.'],
    ['Hugo M.', 2, 'April 2024', 1, 'A bit pricey for the portions.'],
    ['Tess I.', 1, 'March 2024', 0, 'They were out of dessert by the time we got there.'],
  ],
  birch: [
    ['Amara N.', 5, 'July 2024', 6, 'Shady the whole way, which makes it my summer walk.'],
    ['Leo G.', 5, 'June 2024', 4, 'Quiet in the mornings. I bring a book and sit on one of the benches.'],
    ['Sofia R.', 4, 'June 2024', 3, 'Easy trail and good for dogs. A few more benches would be nice.'],
    ['Mark U.', 3, 'May 2024', 2, 'Pretty trail, but muddy after it rains.'],
    ['Jen C.', 2, 'April 2024', 0, 'Hard to find the entrance the first time.'],
    ['Paul H.', 1, 'March 2024', 0, 'The path was closed for repairs when I went.'],
  ],
};
const TOPICS = [['Games', /game|arcade/i], ['Bowling', /bowling/i], ['Routes', /route|wall/i], ['Beginners', /first time climbing|beginner/i], ['Trail', /trail|walk|path/i], ['Brunch', /brunch/i], ['Coffee', /coffee|latte/i], ['Dessert', /dessert|strawberr/i], ['Food', /food|dinner/i], ['Seating', /seat|table|chair|bench|places to sit/i], ['Service', /staff|service/i], ['Noise', /loud|nois|quiet/i]];

// Account, help and partner pages
const TOGGLES = {
  notes: [['nearby', 'New places near you'], ['saved', 'Updates from saved places'], ['likes', 'Likes on your reviews'], ['news', 'omo news by email']],
  privacy: [['where', 'Use my location'], ['suggest', 'Use my activity for suggestions'], ['public', 'Show my reviews on my profile']],
};
const HELP = [
  ['How do I change my location?', 'On Discover, tap the city name at the top. Type a new location or move the slider, then tap Apply.'],
  ['How does For you work?', 'It shows places that match your interests. You can change them in Profile under Preferences.'],
  ['What makes a place a local favourite?', 'People have rated it highly for atmosphere, seating and cleanliness.'],
  ['How do I save a place?', 'Tap the heart on its card, or Save on its page. You’ll find it in Favourites.'],
];
const NOW = 14; // the prototype always runs at 2 pm, so "Open now" gives the same answer every time
const COST = { $: '$10–20 per person', $$: '$20–40 per person', $$$: '$40–60 per person', $$$$: '$60 and up per person', Free: 'Free to visit' };

// ---------- state ----------
const noFilters = () => ({ stars: 0, price: new Set(), hours: 'any', at: '18:00', cats: new Set(), high: new Set(), shelter: 'any', access: new Set() });
const s = {
  page: 'account', user: { name: 'Alexis', email: 'alexis@example.com' }, on: new Set(['nearby', 'saved', 'likes', 'where', 'suggest', 'public']), faq: null, sent: null,
  city: 'Mississauga', range: 8, q: '', f: noFilters(), draft: null, tab: 'overview', place: 'studio89',
  sel: null, listOpen: false, more: {}, rv: { q: '', sort: 'recent', stars: 0, talk: null, all: false, liked: new Set() }, dir: { id: 'studio89', mode: 'car', steps: false, on: false, t: 0 }, homeCat: null, favCat: null, hoursOpen: false,
  mine: {}, write: null, // the person's own reviews by place, and the one being written
  saved: ['dave', 'hub'], likes: new Set(['Cafe', 'Games', 'Sports & Fitness']), likesDraft: null,
};
const get = id => PLACES.find(p => p.id === id);
const near = p => p.km <= s.range || p.id === s.sel; // a place opened on the map shows even outside the range
const openAt = (p, h) => (h >= p.open[0] && h < p.open[1]) || h + 24 < p.open[1];
const matches = f => PLACES.filter(p => {
  const q = s.q.trim().toLowerCase();
  const [h, m] = f.at.split(':').map(Number);
  return near(p) && (!q || [p.name, ...p.in, ...p.tags].some(x => x.toLowerCase().includes(q)))
    && p.stars >= f.stars && (!f.price.size || f.price.has(p.price))
    && (f.hours === 'any' || openAt(p, f.hours === 'now' ? NOW : h + m / 60))
    && (!f.cats.size || p.in.some(c => f.cats.has(c)))
    && HIGH.every(x => !f.high.has(x[1]) || x[5](p))
    && (f.shelter === 'any' || p.shelter.includes(f.shelter)) && [...f.access].every(a => p.access.includes(a));
}).sort((a, b) => !!b.promoted - !!a.promoted || a.km - b.km);
const countFilters = f => (f.stars ? 1 : 0) + f.price.size + (f.hours !== 'any' ? 1 : 0) + f.cats.size + f.high.size + (f.shelter !== 'any' ? 1 : 0) + f.access.size;

// ---------- small templates ----------
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const $ = (q, el = document) => el.querySelector(q);
const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const badge = (icon, shape, c) => `<span class="badge" style="--c:${c}"><svg aria-hidden="true"><use href="#${shape}"/></svg>${ico(icon)}</span>`;
const catBadge = c => badge(...cat(c));
const star = '<span class="st">★</span>';
const stars = v => `<span class="stars" style="--v:${v * 20}%" role="img" aria-label="${v} out of 5">★★★★★</span>`;
const more = (key, n) => `<button class="wide" data-more="${key}" aria-expanded="${!!s.more[key]}">${s.more[key] ? 'Show less' : 'See all'}<svg class="i" aria-hidden="true"><use href="#i-down"/></svg></button>`;
const heart = p => `<button class="heart" data-save="${p.id}" aria-label="Save ${p.name}" aria-pressed="${s.saved.includes(p.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-save"/></svg></button>`;
const link = p => `<button class="open" data-place="${p.id}" aria-label="Open ${p.name}"></button>`;
const smallCard = p => `
  <article class="card"><img src="img/${p.img}.webp" alt="">${link(p)}${heart(p)}
    <h3>${p.name}</h3><p><b>${star} ${p.stars}</b> · ${p.kind} · ${p.price} · ${p.km} km</p></article>`;
const bigCard = p => `
  <article class="big"><img src="img/${p.img}.webp" alt=""><span class="tag">${p.kind}</span>${p.promoted ? '<span class="promo">Promoted</span>' : ''}${link(p)}${heart(p)}
    <div class="row"><h3>${p.name}</h3><b>${star} ${p.stars}</b></div><p>${p.price} · ${p.km} km away</p></article>`;
const empty = (icon, title, text, btn) => `<div class="empty">${badge(icon, 'circle', P)}<h2>${title}</h2><p>${text}</p>${btn}</div>`;
const bar = title => `<div class="bar"><button class="round" data-back aria-label="Back">${ico('back')}</button>${title ? `<h1>${title}</h1>` : ''}</div>`;
const grabText = n => (n === 1 ? '1 place' : `${n} places`) + (s.listOpen ? ' · Show map' : '');
const hour = h => `${h % 12 || 12} ${h % 24 < 12 ? 'am' : 'pm'}`;
const seg = (name, val, opts) => `<div class="seg" role="group" aria-label="${name}">${opts.map(([v, l]) => `<button data-f="${name}" data-v="${v}" aria-pressed="${val instanceof Set ? val.has(v) : String(val) === String(v)}">${l}</button>`).join('')}</div>`;

// A drawn map, loosely based on the area around City Centre Drive in the original screen.
const MAP = `<svg class="art" viewBox="0 0 900 1000" aria-hidden="true">
  <g fill="#d7e4cd"><path d="M0 0h250l40 130-120 170L0 330zM610 640l170-60 120 90v330H700l-110-170z"/><path d="M380 390c40-50 110-50 150-10l40 150-50 110H400l-60-110z"/></g>
  <g fill="#e5dcc4"><path d="M560 210h130v90H560zM700 330h90v120h-90zM180 420h100v80H180zM90 560h130v70H90zM250 720h110v100H250zM420 780h90v70h-90zM330 130h90v80h-90zM760 80h90v110h-90z"/></g>
  <g fill="none" stroke-linejoin="round" stroke-linecap="round">
    <g stroke="#ddd5bd" stroke-width="11"><path d="M0 380h340M340 470h560M120 0v380M230 640v360M0 690h400M480 350v650M620 0v470M820 220v360M340 60h280M590 880h310"/></g>
    <g stroke="#fff" stroke-width="8"><path d="M0 380h340M340 470h560M120 0v380M230 640v360M0 690h400M480 350v650M620 0v470M820 220v360M340 60h280M590 880h310"/></g>
    <g stroke="#ddd5bd" stroke-width="23"><path d="M-20 60 420 330c90 55 160 90 160 200 0 110-80 170-180 170S330 600 330 520 350 380 420 330M560 640l360 330M-20 900 330 620"/></g>
    <g stroke="#fff" stroke-width="18"><path d="M-20 60 420 330c90 55 160 90 160 200 0 110-80 170-180 170S330 600 330 520 350 380 420 330M560 640l360 330M-20 900 330 620"/></g>
    <path stroke="#d99a25" stroke-width="32" d="M470-20 920 330"/><path stroke="#f3c45f" stroke-width="26" d="M470-20 920 330"/>
  </g>
  <path id="r1" fill="none" d="M372 703c105 14 200-52 208-157"/><path id="r2" fill="none" d="M40 100l380 232"/><path id="r3" fill="none" d="M580 660l320 293"/><path id="r4" fill="none" d="M493 532v100"/><path id="r5" fill="none" d="M130 783 320 628"/>
  <g font-family="Roboto" font-size="13" font-weight="500" fill="#66625b" dominant-baseline="middle"><text><textPath href="#r1" startOffset="0">City Centre Dr</textPath></text><text><textPath href="#r2" startOffset="30%">Robert Speck Pkwy</textPath></text><text><textPath href="#r3" startOffset="30%">Mississauga Gate</textPath></text><text><textPath href="#r5" startOffset="30%">Living Arts Dr</textPath></text>
    <g font-size="11" stroke="#f2eedd" stroke-width="3" paint-order="stroke"><text x="506" y="457">Kariya Dr</text><text><textPath href="#r4">Duke of York Blvd</textPath></text></g></g>
</svg>`;
const spot = p => `left:${p.at[0]}px;top:${p.at[1]}px`;

// Routes along the drawn streets: [turn, street, points] for each stretch, then the side of the street the place is on.
const ROUTES = {
  dave: { side: 'left', legs: [['west', 'Kariya Dr', [[450, 470], [340, 470]]], ['right', 'City Centre Dr', [[340, 470], [334, 468], [339, 441]]]] },
  hub: { side: 'right', legs: [['west', 'Kariya Dr', [[450, 470], [340, 470]]], ['left', 'City Centre Dr', [[340, 470], [334, 468], [331, 488], [330, 536], [326, 596], [326, 624]]], ['right', 'Living Arts Dr', [[326, 624], [325, 624], [310, 636]]]] },
  gg: { side: 'right', legs: [['east', 'Kariya Dr', [[450, 470], [480, 470]]], ['right', 'Duke of York Blvd', [[480, 470], [480, 522]]]] },
  studio89: { side: 'right', legs: [['east', 'Kariya Dr', [[450, 470], [480, 470]]], ['right', 'Duke of York Blvd', [[480, 470], [480, 686]]], ['left', 'City Centre Dr', [[480, 686], [479, 686], [499, 676], [516, 666]]]] },
  rec: { side: 'right', legs: [['west', 'Kariya Dr', [[450, 470], [340, 470]]], ['left', 'City Centre Dr', [[340, 470], [334, 468], [331, 492], [330, 516]]]] },
  bar6ix: { side: 'right', legs: [['east', 'Kariya Dr', [[450, 470], [480, 470]]], ['left', 'Duke of York Blvd', [[480, 470], [480, 402]]]] },
  doris: { side: 'left', legs: [['east', 'Kariya Dr', [[450, 470], [604, 470]]]] },
  birch: { side: 'left', legs: [['east', 'Kariya Dr', [[450, 470], [572, 470]]], ['right', 'City Centre Dr', [[572, 470], [572, 471], [577, 492], [580, 518]]]] },
};

const moreCats = `<button class="more" data-go="categories">${ico('dots-three')}More</button>`;

// ---------- the person's own review ----------
const ASPECTS = [['Atmosphere', 'weather-sunny', '#fbe6bd', Y], ['Seating', 'sofa', '#dcecf0', '#8fc0cb'], ['Cleanliness', 'broom', '#f9dde4', P]];
const WORDS = ['Tap a star', 'Not for me', 'Could be better', 'It was okay', 'Really good', 'Loved it'];
const BASE = Object.fromEntries(PLACES.map(p => [p.id, { spread: SPREAD[p.id], scores: p.scores, stars: p.stars, reviews: p.reviews }]));
function tally(id) { // adds the person's review to the place's totals and averages
  const p = get(id), b = BASE[id], m = s.mine[id];
  SPREAD[id] = b.spread.map((n, k) => n + (m && m.stars === 5 - k ? 1 : 0));
  p.reviews = b.reviews + (m ? 1 : 0);
  p.stars = m ? +(SPREAD[id].reduce((sum, n, k) => sum + n * (5 - k), 0) / p.reviews).toFixed(1) : b.stars;
  p.scores = b.scores.map((v, k) => m && m.scores[k] ? (v * b.reviews + m.scores[k]) / (b.reviews + 1) : v);
}
const pickStars = (k, name, val) => `<div class="pick5" role="group" aria-label="${name}">${[1, 2, 3, 4, 5].map(v => `<button data-rate="${k}" data-v="${v}" class="${v <= val ? 'on' : ''}" aria-pressed="${v === val}" aria-label="${v} star${v > 1 ? 's' : ''}">${ico('star')}</button>`).join('')}</div>`;
function write(id) {
  if (s.write?.id !== id) { const m = s.mine[id]; s.write = m ? { id, stars: m.stars, scores: [...m.scores], text: m.text } : { id, stars: 0, scores: [0, 0, 0], text: '' }; }
  s.write.err = s.write.sure = false;
  go('write');
}

// ---------- screens ----------
function reviewsPage(p) {
  const r = s.rv, id = p.id, mine = s.mine[id], list = REVIEWS[id].map(([who, stars, when, likes, text], k) => ({ who, stars, when, likes, text, k, key: id + k }));
  if (mine) list.unshift({ who: s.user.name, stars: mine.stars, when: 'Today', likes: 0, text: mine.text, k: -1, me: true });
  const tiles = `<h2 class="sub">How the space feels</h2><div class="three">${ASPECTS.map(([l, i, c, w], k) => `<div style="--t:${c};--w:${w}">${ico(i)}<b>${p.scores[k].toFixed(1)}</b>${l}</div>`).join('')}</div>`;
  const q = r.q.trim().toLowerCase(), talks = TOPICS.map(([t, re]) => [t, re, list.filter(x => re.test(x.text)).length]).filter(t => t[2] > 1).slice(0, 5), talk = talks.find(t => t[0] === r.talk);
  const found = list.filter(x => (!r.stars || x.stars === r.stars) && (!talk || talk[1].test(x.text)) && (!q || (x.who + ' ' + x.text).toLowerCase().includes(q)))
    .sort({ recent: (a, b) => a.k - b.k, high: (a, b) => b.stars - a.stars, low: (a, b) => a.stars - b.stars, liked: (a, b) => b.likes - a.likes }[r.sort]);
  const narrowed = r.stars || r.talk || q, shown = narrowed || r.all ? found : found.slice(0, 4);
  const sorts = [['recent', 'Most recent'], ['liked', 'Most liked'], ['high', 'Highest'], ['low', 'Lowest']];
  return `<div class="sum"><div><strong>${p.stars}</strong>${stars(p.stars)}<small aria-label="${p.reviews} reviews">(${p.reviews})</small></div>
      <div class="dist" role="group" aria-label="Filter by rating">${SPREAD[id].map((n, k) => { const v = 5 - k; return `<button data-star="${v}" class="${r.stars && r.stars !== v ? 'off' : ''}" aria-pressed="${r.stars === v}" aria-label="${v} stars, ${n} reviews"><span>${v}</span><i style="--w:${n / Math.max(...SPREAD[id]) * 100}%"></i><span>${n}</span></button>`; }).join('')}</div></div>
    <div class="pad"><button class="wide pen" data-write="${id}">${ico('pencil')}${mine ? 'Edit your review' : 'Write a review'}</button></div>
    ${tiles}
    <h2 class="sub">What people say</h2>
    <div class="tools"><label>${ico('search')}<input id="rq" type="search" placeholder="Search reviews" aria-label="Search reviews" autocomplete="off"></label><select aria-label="Sort reviews">${sorts.map(([v, l]) => `<option value="${v}"${v === r.sort ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="chips talk" role="group" aria-label="Topics">${talks.map(([t, , n]) => `<button data-talk="${t}" aria-pressed="${r.talk === t}">${t} (${n})</button>`).join('')}</div>
    ${shown.map(x => { const on = r.liked.has(x.key); if (x.me) return `<article class="rev own"><header><img src="img/alexis.webp" alt=""><div><h3>${esc(x.who)} (you)</h3><small>${stars(x.stars)}${x.when}</small></div></header>${x.text ? `<p>${esc(x.text)}</p>` : ''}<button class="like" data-write="${id}">${ico('pencil')}Edit</button></article>`; return `<article class="rev"><header><span style="--t:${['#dcecf0', '#fbe6bd', '#f9dde4', '#e8e8c6'][x.k % 4]}" aria-hidden="true">${x.who[0]}</span><div><h3>${x.who}</h3><small>${stars(x.stars)}${x.when}</small></div></header><p>${x.text}</p><button class="like" data-likes="${x.key}" aria-pressed="${on}">${ico('thumb-up')}${on ? 'Liked' : 'Like'} · ${x.likes + on}</button></article>`; }).join('') || '<p class="none">No reviews match that.</p>'}
    ${narrowed ? '<button class="link" data-allrev>Show all reviews</button>' : shown.length < found.length ? '<button class="link" data-morerev>Load more reviews</button>' : ''}`;
}

const SCREENS = {
  home() {
    const ok = PLACES.filter(near), pick = s.homeCat;
    const mine = ok.filter(p => pick ? p.in.includes(pick) : p.in.some(c => s.likes.has(c)));
    const rows = pick || mine.length ? mine : ok;
    $('#list').innerHTML = rows.map(smallCard).join('');
    if (!rows.length) $('#list').innerHTML = `<p class="note" style="padding-left:0">Nothing within ${s.range} km. Try a wider range.</p>`;
    const top = ok.filter(p => p.popular);
    $('#popular .list').innerHTML = top.map(smallCard).join('');
    $('#popular').hidden = !!pick || !top.length;
    const late = ok.filter(p => p.night).sort((a, b) => a.km - b.km);
    $('#night .list').innerHTML = late.map(smallCard).join('');
    $('#night').hidden = !!pick || !late.length;
    $('#home .place b').firstChild.data = s.city + ' ';
    $('#home .place span').textContent = `within ${s.range} km`;
    const x = $('#kinds').scrollLeft;
    $('#kinds').innerHTML = ['Brunch', 'Parks', 'Dessert', 'Cafe', 'Gyms'].map(c => `<button data-k="${c}" aria-pressed="${c === pick}">${catBadge(c)}${c}</button>`).join('') + moreCats;
    $('#kinds').scrollLeft = x;
  },

  categories: () => `${bar('Categories')}
    ${[['Food & Drink', FOOD], ['Things To Do', FUN]].map(([t, l]) => `<div class="group"><h2>${t}</h2><div class="cats">${l.map(c => `<button data-cat="${c}">${catBadge(c)}${c}</button>`).join('')}</div></div>`).join('')}`,

  range: () => `
    <div class="map"><div>${MAP}<i class="ring"></i><i class="me"></i></div></div>
    <button class="round back" data-back aria-label="Back">${ico('back')}</button>
    <form class="panel"><h1>Select your range</h1>
      <label class="where">${ico('search')}<input name="city" placeholder="Search location" value="${esc(s.city)}" aria-label="Search location" autocomplete="off"></label>
      <div class="slide"><input type="range" name="km" min="1" max="15" value="${s.range}" aria-label="Distance in kilometres"><output></output></div>
      <button type="button" class="here">${ico('navigation-variant')}Use current location</button>
      <button class="cta" style="margin-top:8px">Apply</button></form>`,

  search() {
    const found = matches(s.f), sel = found.find(p => p.id === s.sel), n = countFilters(s.f);
    const one = s.f.cats.size === 1 ? [...s.f.cats][0] : null;
    const chips = ['Dessert', 'Parks', 'Cafe', 'Games'];
    if (one && !chips.includes(one)) chips.unshift(one);
    return `<div class="map"><div>${MAP}<i class="me"></i>${found.map(p => `<button class="pin${p === sel ? ' sel' : ''}${p.fav ? ' fav' : ''}" style="--c:${p.mark[2]};${spot(p)}" data-pin="${p.id}" aria-label="${p.name}${p.fav ? ', local favourite' : ''}">${p.fav ? `<span>${badge(p.mark[0], 'circle', 'var(--paper)')}<span><b>${p.name}</b><small>${ico('heart')}Local favourite</small></span></span>` : badge(...p.mark)}</button>`).join('')}</div></div>
    <div class="top"><div class="field"><label>${ico('search')}<input id="q" type="search" enterkeyhint="search" placeholder="Search places" aria-label="Search places" autocomplete="off"></label>
      <button class="fbtn" data-go="filters" aria-label="Filters${n ? `, ${n} on` : ''}">${ico('tune-variant')}${n ? `<b>${n}</b>` : ''}</button></div>
      <div class="chips" role="group" aria-label="Categories">${chips.map(c => `<button data-chip="${c}" aria-pressed="${s.f.cats.has(c)}">${catBadge(c)}${c}</button>`).join('')}${moreCats}</div></div>
    ${sel ? `<article class="peek"><img src="img/${sel.img}.webp" alt="">${link(sel)}<button class="x" data-unpin aria-label="Close">${ico('close')}</button>${heart(sel)}<div><h3>${sel.name}</h3><span class="tag">${sel.kind}</span><p><b>${star} ${sel.stars}</b> · ${sel.price} · ${sel.km} km away</p></div><button class="cta" data-dir="${sel.id}">${ico('directions')}Directions</button></article>` : ''}
    <div class="sheet"><button class="grab" aria-expanded="${s.listOpen}">${grabText(found.length)}</button>
      <div class="results">${found.length ? `<div class="stack">${found.map(bigCard).join('')}</div>` : empty('magnify-close', 'No places here yet', `Nothing within ${s.range} km matches your search.`, '<button class="cta" data-reset>Clear search and filters</button>')}</div></div>`;
  },

  filters() {
    const f = s.draft, n = matches(f).length;
    const tickBtn = (k, c) => `<button data-f="${k}" data-v="${c}" aria-pressed="${f[k].has(c)}">${c}</button>`;
    return `<div class="in"><div class="bar"><h1>Filters</h1><button class="round" data-back aria-label="Close">${ico('close')}</button></div>
      <div class="group"><h2>Reviews</h2>${seg('stars', f.stars, [[0, 'Any'], [3.5, '3.5+'], [4, '4+'], [4.5, '4.5+']])}</div>
      <div class="group"><h2>Pricing</h2>${seg('price', f.price, ['$', '$$', '$$$', '$$$$'].map(x => [x, x]))}</div>
      <div class="group"><h2>Hours</h2>${seg('hours', f.hours, [['any', 'Any'], ['now', 'Open now'], ['custom', 'Custom']])}${f.hours === 'custom' ? `<label class="at">Open at<input type="time" value="${f.at}"></label>` : ''}</div>
      <div class="group"><h2>Categories</h2><div class="pick">${[...FOOD, ...FUN].filter((c, k) => k < 4 || s.more.cats || f.cats.has(c)).map(c => tickBtn('cats', c)).join('')}</div>${more('cats')}</div>
      <div class="group"><h2>Highlights</h2><div class="pick">${['Local Favourite', 'Great atmosphere', 'Plenty seating', 'Very clean'].map(c => tickBtn('high', c)).join('')}</div></div>
      <div class="group"><h2>Shelter type</h2>${seg('shelter', f.shelter, [['any', 'Any'], ['Outdoor', 'Outdoor'], ['Indoor', 'Indoor'], ['Shade', 'Shade']])}</div>
      <div class="group"><h2>Accessibility</h2>${ACCESS.filter((a, k) => k < 3 || s.more.access || f.access.has(a[0])).map(([k, l]) => `<label class="tick">${l}<input type="checkbox" data-access="${k}"${f.access.has(k) ? ' checked' : ''}></label>`).join('')}${more('access')}</div></div>
      <div class="foot"><button class="clear">Clear all</button><button class="cta" data-apply>${n ? `Show ${n} ${n === 1 ? 'place' : 'places'}` : 'No places match'}</button></div>`;
  },

  place() {
    const p = get(s.place), isOpen = openAt(p, NOW);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], hrs = `${hour(p.open[0])} to ${hour(p.open[1])}`;
    const today = (new Date().getDay() + 6) % 7, z = 1.15, where = p.address || 'Mississauga, ON'; // the small map is centred on the place
    const overview = `<div class="about-place">
      <button class="find" data-map="${p.id}" aria-label="${where}, ${p.km} km away, show on map"><span class="mini"><span style="transform:translate(calc(50cqw - ${p.at[0] * z}px),${100 - p.at[1] * z}px) scale(${z})">${MAP}<span class="pin" style="--c:${p.mark[2]};${spot(p)}">${badge(...p.mark)}</span></span></span><span class="adr"><span>${where}</span><small>${p.km} km</small></span></button>
      <button class="hrs" aria-expanded="${s.hoursOpen}"><span>${isOpen ? `<b>Open</b> until ${hour(p.open[1])}` : `Closed until ${hour(p.open[0])}`}</span><svg class="chv" aria-hidden="true"><use href="#i-down"/></svg></button>
      ${s.hoursOpen ? `<dl>${days.map((d, k) => `<div${k === today ? ' class="today"' : ''}><dt>${d}${k === today ? ' (today)' : ''}</dt><dd>${hrs}</dd></div>`).join('')}</dl>` : ''}
      <div class="two"><div><small>Budget</small><p>${COST[p.price]}</p></div>${p.site ? `<div><small>Website</small><a href="https://${p.site}" target="_blank" rel="noopener">${p.site}</a></div>` : ''}</div></div>
      <div class="best"><h2>Top Highlights</h2>${HIGH.filter(x => x[5](p)).slice(0, 3).map(([l, , i, sh, c]) => `<div>${badge(i, sh, c)}${l}</div>`).join('')}</div>`;
    const head = s.tab === 'reviews' ? `<div class="slim"><button class="round" data-back aria-label="Back">${ico('back')}</button><button class="round" data-share aria-label="Share">${ico('share-variant')}</button></div>`
      : `<div class="hero"><img src="img/${p.hero || p.img}.webp" alt="Inside ${p.name}"><button class="round back" data-back aria-label="Back">${ico('back')}</button><button class="round share" data-share aria-label="Share">${ico('share-variant')}</button></div>`;
    return `${head}
      <div class="info${s.tab === 'reviews' ? ' short' : ''}">
        <div class="pad"><div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div><h1>${p.name}</h1>
        ${s.tab === 'reviews' ? '' : `<button class="rate" data-ptab="reviews" aria-label="${p.stars} stars, ${p.reviews} reviews">${star} ${p.stars} <u>(${p.reviews})</u></button><p class="about">${p.about}</p>`}</div>
        <div class="tabs" role="tablist">${[['overview', 'Overview'], ['reviews', 'Reviews']].map(([k, l]) => `<button role="tab" data-ptab="${k}" aria-selected="${s.tab === k}">${l}</button>`).join('')}</div>
        ${s.tab === 'overview' ? overview : `<div id="rv">${reviewsPage(p)}</div>`}</div>`;
  },

  favourites() {
    const all = s.saved.map(get), cats = [...new Set(all.map(p => p.kind))];
    if (s.favCat && !cats.includes(s.favCat)) s.favCat = null;
    const show = all.filter(p => !s.favCat || p.kind === s.favCat);
    return `<div class="bar"><h1>Favourites</h1></div>${all.length ? `<div class="chips" role="group" aria-label="Filter favourites" style="padding-bottom:22px">${cats.map(c => `<button data-fav="${c}" aria-pressed="${s.favCat === c}">${catBadge(c)}${c}</button>`).join('')}</div><div class="stack">${show.map(bigCard).join('')}</div>`
      : empty('heart', 'Nothing saved yet', 'Tap the heart on a place to keep it here for later.', '<button class="cta" data-tab="home">Find a place</button>')}`;
  },

  profile() {
    const row = ([i, l, attr]) => `<button ${attr}>${ico(i)}<span>${l}</span>${ico('next')}</button>`;
    const likes = [...s.likes];
    return `<button class="who" data-page="me"><img src="img/alexis.webp" alt=""><span><b>${esc(s.user.name)}</b><small>Show profile</small></span>${ico('next')}</button>
      <div class="chips" style="padding-top:0">${likes.slice(0, 3).map(c => `<button data-go="interests">${catBadge(c)}${c === 'Sports & Fitness' ? 'Fitness' : c}</button>`).join('')}<button class="more" data-go="interests" aria-label="Change interests">${ico('dots-three')}${likes.length ? '' : 'Pick interests'}</button></div>
      <div class="group"><h2>Personal Info & Settings</h2></div><div class="rows">${[['account-circle', 'Account Info', 'data-page="account"'], ['tune-variant', 'Preferences', 'data-go="interests"'], ['bell', 'Notifications', 'data-page="notes"'], ['fingerprint', 'Data & Privacy', 'data-page="privacy"'], ['file-document', 'Terms of Service', 'data-page="terms"']].map(row).join('')}</div>
      <div class="group"><h2>Others</h2></div><div class="rows">${[['briefcase', 'Business Inquiries', 'data-go="partner"'], ['help-circle', 'Need Help?', 'data-page="help"'], ['at', 'Contact Us', 'data-page="contact"']].map(row).join('')}</div>`;
  },

  interests: () => `${bar('Choose your interests')}
    <div class="tiles">${[...FOOD, ...FUN].map(c => `<button data-like="${c}" aria-pressed="${s.likesDraft.has(c)}">${catBadge(c)}${c}</button>`).join('')}</div>`,

  partner: () => `${bar('')}<div class="join"><div class="deco" aria-hidden="true">${[['dome', Y], ['puff', P], ['circle', B], ['square', O], ['dome', G]].map(([x, c]) => `<svg style="color:${c}"><use href="#${x}"/></svg>`).join('')}</div>
      <h1>Become a part of our community.</h1>
      <p>Join our network of businesses where we commit to bridging the gap between people and third spaces. By partnering with us, you’ll gain <b>increased brand exposure</b>, <b>strengthen customer loyalty,</b> and become a <b>local favourite</b> to many, all while receiving <b>premium visibility</b> on our platform.</p>
      <button class="cta" data-page="join">Become a partner</button></div>
    <h2 class="sub">Why Partner with Us?</h2>
    <p>At omo, we help businesses thrive and build lasting connections with loyal customers. <b>Here is why omo is the best choice for your business:</b></p>
    ${[['chevron-double-up', 'circle', Y, 'Get seen by more', 'By partnering with us, you’ll be able to get more exposure in our app!'], ['hand-heart', 'circle', P, 'Reach loyal customers', 'Turn your business into a place where people can’t resist coming back.'], ['account-group', 'circle', B, 'Join the movement', 'Become a part of a movement where we build a more connected world.']].map(([i, sh, c, t, d]) => `<div class="gain">${badge(i, sh, c)}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}
    <p class="last">Let’s build a lasting community together.</p><div class="pad"><button class="cta alt" data-page="contact">Contact us</button></div>`,
};
const field = (label, name, val = '', type = 'text', extra = '') => `<label class="fill">${label}<input name="${name}" type="${type}" value="${esc(val)}" ${extra}></label>`;
const switches = k => TOGGLES[k].map(([id, l]) => `<label class="tick">${l}<input class="sw" type="checkbox" role="switch" data-on="${id}"${s.on.has(id) ? ' checked' : ''}></label>`).join('');
const done = (title, text) => `<div class="empty">${badge('check-bold', 'circle', G)}<h2>${title}</h2><p>${text}</p><button class="cta" data-back>Done</button></div>`;
const PAGES = {
  me: ['', () => `<div class="me-top"><img src="img/alexis.webp" alt=""><h1>${esc(s.user.name)}</h1><p>${esc(s.city)}</p></div>
    <div class="group"><h2>Interests</h2><div class="pick">${[...s.likes].map(c => `<button data-go="interests">${c}</button>`).join('') || '<button data-go="interests">Pick interests</button>'}</div></div>
    <div class="group"><h2>Saved places</h2></div>${s.saved.length ? `<div class="list">${s.saved.map(get).map(smallCard).join('')}</div>` : '<p class="note">Nothing saved yet.</p>'}
    ${s.on.has('public') ? `<div class="group"><h2>Reviews</h2></div>${Object.keys(s.mine).length ? Object.entries(s.mine).map(([id, m]) => `<article class="rev"><header><img src="img/${get(id).img}.webp" alt=""><div><h3>${get(id).name}</h3><small>${stars(m.stars)}Today</small></div></header>${m.text ? `<p>${esc(m.text)}</p>` : ''}<button class="like" data-write="${id}">${ico('pencil')}Edit</button></article>`).join('') : '<p class="note">No reviews yet. Open a place you’ve visited to write one.</p>'}` : ''}`],
  account: ['Account Info', () => `<form class="pad" data-form="account">${field('Name', 'name', s.user.name, 'text', 'required maxlength="24" autocomplete="off"')}${field('Email', 'email', s.user.email, 'email', 'required autocomplete="off"')}<button class="cta">Save changes</button></form>`],
  notes: ['Notifications', () => `<div class="pad">${switches('notes')}</div>`],
  privacy: ['Data & Privacy', () => `<div class="pad"><p class="lead">Choose what omo can use to suggest places.</p>${switches('privacy')}</div>`],
  terms: ['Terms of Service', () => `<div class="pad terms">${[['Using omo', 'omo helps you find places to spend time. You can browse, save and review places with your account.'], ['Reviews', 'Review places you have visited, and keep it honest and respectful. We may remove reviews that are not.'], ['Places', 'Hours, prices and access details can change, so check with the place before you go.'], ['Your account', 'You can change your details or turn off suggestions at any time in Profile.']].map(([t, x]) => `<h2>${t}</h2><p>${x}</p>`).join('')}</div>`],
  help: ['Need Help?', () => `<div class="facts">${HELP.map(([q, a], k) => `<button data-faq="${k}" aria-expanded="${s.faq === k}"><span>${q}</span><svg class="chv" aria-hidden="true"><use href="#i-down"/></svg></button>${s.faq === k ? `<p class="answer">${a}</p>` : ''}`).join('')}</div><p class="last">Still stuck?</p><div class="pad"><button class="cta alt" data-page="contact">Contact us</button></div>`],
  contact: ['Contact Us', () => s.sent === 'contact' ? done('Message sent', `We’ll reply to ${esc(s.user.email)}.`) : `<form class="pad" data-form="contact">${field('Email', 'email', s.user.email, 'email', 'required autocomplete="off"')}<label class="fill">Message<textarea name="text" rows="5" required placeholder="How can we help?"></textarea></label><button class="cta">Send message</button></form>`],
  join: ['Become a partner', () => s.sent === 'join' ? done('Thanks for joining in', 'We’ll be in touch about adding your space to omo.') : `<form class="pad" data-form="join">${field('Business name', 'biz', '', 'text', 'required autocomplete="off"')}<label class="fill">Type of place<select name="kind">${[...FOOD, ...FUN].map(c => `<option>${c}</option>`).join('')}</select></label>${field('Email', 'email', '', 'email', 'required autocomplete="off"')}<button class="cta">Send</button></form>`],
};
SCREENS.write = () => {
  const w = s.write, p = get(w.id);
  return `${bar(s.mine[w.id] ? 'Edit your review' : 'Write a review')}
    <div class="which"><img src="img/${p.img}.webp" alt=""><div><h2>${p.name}</h2><p>${p.kind}</p></div></div>
    <div class="rating"><h2>How was your visit?</h2>${pickStars('all', 'Overall rating', w.stars)}<p role="status" class="${w.err ? 'err' : ''}">${w.err ? 'Choose a star rating to post your review' : WORDS[w.stars]}</p></div>
    <div class="group"><h2>How did the space feel?</h2></div><div class="feel">${ASPECTS.map(([l, i, , tint], k) => `<div style="--w:${tint}">${ico(i)}<span>${l}</span>${pickStars(k, l, w.scores[k])}</div>`).join('')}</div>
    <div class="pad"><label class="fill">Tell people more (optional)<textarea id="say" rows="5" maxlength="400" placeholder="What did you like? Is there anything to know before going?">${esc(w.text)}</textarea></label>
      ${s.mine[w.id] ? `<button class="link" data-unwrite>${w.sure ? 'Tap again to delete' : 'Delete review'}</button>` : ''}</div>`;
};
SCREENS.page = () => { const [title, body] = PAGES[s.page]; return bar(title) + body(); };
const FEET = { // buttons fixed to the bottom of a screen
  place: () => { const on = s.saved.includes(s.place); return `<button class="keep" data-save="${s.place}" aria-pressed="${on}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-save"/></svg>${on ? 'Saved' : 'Save'}</button><button class="cta" data-dir="${s.place}">${ico('directions')}Directions</button>`; },
  write: () => `<button class="cta" data-post>${s.mine[s.write.id] ? 'Save changes' : 'Post review'}</button>`,
  interests: () => `<button class="cta" data-keep>Save interests</button>`,
};
const TABS = ['home', 'search', 'favourites', 'profile'];
const LABEL = { write: 'Write a review', directions: 'Directions', page: 'Account and help', categories: 'Categories', range: 'Select your range', search: 'Search', filters: 'Filters', place: 'Place', favourites: 'Favourites', profile: 'Profile', interests: 'Interests', partner: 'Partner with omo' };

// ---------- directions ----------
const MODES = { // label, icon, km/h, minutes of parking or waiting
  car: ['Drive', 'car', 28, 3], bus: ['Transit', 'bus', 20, 6], bike: ['Bike', 'bike', 15, 1], walk: ['Walk', 'walk', 5, 0],
};
const mins = (p, m) => Math.max(1, Math.round(p.km / MODES[m][2] * 60 + MODES[m][3]));
const long = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}`;
const far = km => km < .95 ? `${Math.max(50, Math.round(km * 20) * 50)} m` : `${km.toFixed(1)} km`;
const clock = m => { const t = NOW * 60 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.floor(t % 60)).padStart(2, '0')} ${t % 1440 < 720 ? 'am' : 'pm'}`; };
const modeFor = p => s.dir.mode === 'bus' && !p.access.includes('transit') ? 'car' : s.dir.mode;
function route(p) { // the line on the map, and how far along it (0 to 1) each street starts
  const { legs, side } = ROUTES[p.id], pts = [], starts = [];
  let len = 0;
  legs.forEach(([, , line], k) => { starts.push(len); line.forEach(([x, y], j) => { if (k && !j) return; const q = pts.at(-1); if (q) len += Math.hypot(x - q.x, y - q.y); pts.push({ x, y, at: len }); }); });
  return { pts, len, side, legs, starts: starts.map(v => v / len) };
}
function pointAt({ pts, len }, t) {
  const d = t * len, k = Math.max(1, pts.findIndex(q => q.at >= d - 1e-6)), a = pts[k - 1], b = pts[k], f = (d - a.at) / (b.at - a.at || 1);
  return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
}
function steps(p, m) { // [icon, instruction, where it happens (0 to 1)]
  const { legs, starts, side } = route(p), end = ['map-marker', `Arrive at ${p.name}, on your ${side}`, 1];
  if (m === 'bus') return [['walk', `Walk to the stop on ${legs[0][1]}`, 0], ['bus', `Take the bus to ${legs.at(-1)[1]}`, .1], ['walk', `Get off and walk to ${p.name}`, .9], end];
  return [...legs.map(([turn, street], k) => k ? [turn === 'straight' ? 'arrow-up' : 'turn-' + turn, turn === 'straight' ? `Continue onto ${street}` : `Turn ${turn} onto ${street}`, starts[k]] : ['arrow-up', `Head ${turn} on ${street}`, 0]), end];
}
SCREENS.directions = () => {
  const p = get(s.dir.id), m = modeFor(p), r = route(p), line = 'M' + r.pts.map(q => `${q.x} ${q.y}`).join('L'), [ex, ey] = p.at, e = r.pts.at(-1);
  const { on } = s.dir;
  const map = `<div class="map"><div class="cam">${MAP}<svg class="art way" viewBox="0 0 900 1000" aria-hidden="true"><path class="tail" d="M${e.x} ${e.y}L${ex} ${ey}"/><path class="case" d="${line}"/><path class="gone" d="${line}"/><path class="left" d="${line}" pathLength="1"/></svg>
      <span class="pin" style="--c:${p.mark[2]};${spot(p)}">${badge(...p.mark)}</span><i class="me">${on ? '' : '<b>You</b>'}</i></div></div>`;
  if (on === 'done') return `${map}<div class="going"><span class="badge" style="--c:${Y}"><svg aria-hidden="true"><use href="#circle"/></svg>${ico('map-marker')}</span><div role="status"><b>You’ve arrived</b><span>${p.name} is on your ${r.side}</span></div></div>
    <div class="trip"><button class="cta" data-arrive>Done</button></div>`;
  if (on) return `${map}<div class="going"><span class="badge" style="--c:${Y}"><svg aria-hidden="true"><use href="#circle"/></svg><i></i></span><div><b class="next"></b><span class="say" role="status"></span></div></div>
    <div class="trip run"><div><b class="togo"></b><span class="rest"></span></div><button class="keep" data-stop>End</button></div>`;
  return `${map}<div class="ends"><button class="round" data-back aria-label="Back">${ico('back')}</button><div><p>Directions to</p><h1>${p.name}</h1></div></div>
    ${sheet(p, m, s.dir.steps)}`;
};
function sheet(p, m, open) { // the panel under the map
  const t = mins(p, m), list = steps(p, m), closed = !openAt(p, NOW + t / 60);
  return `<div class="trip">${open ? '' : `<div class="modes" role="group" aria-label="Way of travelling">${Object.entries(MODES).map(([k, [l, i]]) => { const no = k === 'bus' && !p.access.includes('transit'); return `<button data-mode="${k}" aria-pressed="${k === m}" aria-label="${l}, ${no ? 'no stop nearby' : long(mins(p, k))}"${no ? ' disabled' : ''}>${ico(i)}<span>${no ? 'No stop' : `${mins(p, k)} min`}</span></button>`; }).join('')}</div>`}
      <div class="eta"><h2>${long(t)}</h2><p>${far(p.km)} · Arrive ${clock(t)}${closed ? ` · <b>Opens ${hour(p.open[0])}</b>` : ''}</p></div>
      <button class="hrs2" data-steps aria-expanded="${open}">${ico('format-list-bulleted')}${open ? 'Hide steps' : 'Show steps'}<svg class="chv" aria-hidden="true"><use href="#i-down"/></svg></button>
      ${open ? `<ol class="steps">${list.map(([i, l, at], k) => `<li>${ico(i)}<span>${l}</span>${k < list.length - 1 ? `<small>${far((list[k + 1][2] - at) * p.km)}</small>` : ''}</li>`).join('')}</ol>` : ''}
      <button class="cta" data-start>${ico('navigation-variant')}Start</button></div>`;
}
// Opening the steps or changing how to travel only swaps this panel, so the map behind it is left alone.
function swap() {
  const p = get(s.dir.id), key = s.dir.steps !== swap.was ? '[data-steps]' : '[aria-pressed=true]';
  swap.was = s.dir.steps;
  $('#directions .trip').outerHTML = sheet(p, modeFor(p), s.dir.steps);
  $('#directions .trip ' + key).focus({ preventScroll: true });
}
// How tall the panel gets with its steps open. The route is placed above that from the start.
function tallest(p) {
  const el = $('#directions'), all = ['car', 'bus'].map(m => {
    el.insertAdjacentHTML('beforeend', sheet(p, m, true));
    const h = el.lastElementChild.offsetHeight;
    el.lastElementChild.remove();
    return h;
  });
  return Math.max(...all);
}
// The camera fits the whole route first, then follows the person once they start.
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let cam = null, frame = 0;
function aim(p, r) {
  const box = $('#directions').getBoundingClientRect(), k = box.width / $('#directions').offsetWidth || 1, W = box.width / k, H = box.height / k;
  const size = q => { const b = $('#directions ' + q); return b ? b.offsetHeight : 0; }, top = Math.max(size('.ends'), size('.going')) + 60, shut = size('.trip') + 24;
  if (s.dir.on) { const q = pointAt(r, s.dir.t); return { x: q.x, y: q.y, z: 2.1, cx: W / 2, cy: top + (H - top - shut) * .55 }; }
  const tall = tallest(p) + 24, low = H - top - tall > 150 ? tall : Math.min(shut, tall); // on a short phone the steps cover the map instead
  const xs = [...r.pts.map(q => q.x), p.at[0]], ys = [...r.pts.map(q => q.y), p.at[1]], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const up = top - 14, room = Math.max(60, H - up - low), W2 = W - 110;
  let z = 2, y = y0; // the marker keeps its size, so it takes up more of the map the further out we are
  for (let k = 0; k < 8; k++) { y = Math.min(y0, p.at[1] - 60 / z); z = Math.min(2, W2 / (x1 - x0 || 1), room / (y1 - y)); }
  return { x: (x0 + x1) / 2, y: (y + y1) / 2, z, cx: W / 2, cy: up + room / 2 };
}
function place() { const c = $('#directions .cam'); c.style.transform = `translate(${cam.cx - cam.x * cam.z}px,${cam.cy - cam.y * cam.z}px) scale(${cam.z})`; c.style.setProperty('--k', 1 / cam.z); }
function trip(p, r) { // moves the dot and updates the instruction
  const { t, on } = s.dir, q = pointAt(r, t), me = $('#directions .me');
  me.style.left = q.x + 'px'; me.style.top = q.y + 'px';
  $('#directions .left').style.strokeDasharray = `0 ${t} 1 1`;
  if (on !== true) return;
  const m = modeFor(p), next = steps(p, m).find((x, k) => k && x[2] > t + 1e-6) || steps(p, m).at(-1), say = $('#directions .say');
  if (say.textContent !== next[1]) { say.textContent = next[1]; $('#directions .going .badge i').outerHTML = `<i>${ico(next[0])}</i>`; }
  $('#directions .next').textContent = 'In ' + far((next[2] - t) * p.km);
  $('#directions .togo').textContent = long(Math.max(1, Math.ceil(mins(p, m) * (1 - t))));
  $('#directions .rest').textContent = `${far(p.km * (1 - t))} · Arrive ${clock(mins(p, m))}`;
}
function ride() {
  cancelAnimationFrame(frame);
  const p = get(s.dir.id), r = route(p), goal0 = s.dir.on === true ? null : aim(p, r), time = Math.min(16, Math.max(8, r.len / 18)) * 1000;
  let last = performance.now();
  const tick = now => {
    if (here() !== 'directions') return;
    const dt = Math.max(0, Math.min(60, now - last)), goal = goal0 || aim(p, r); last = now;
    if (s.dir.on === true) {
      s.dir.t = Math.min(1, s.dir.t + dt / time);
      if (s.dir.t === 1) { s.dir.on = 'done'; return draw(); }
    }
    trip(p, r);
    const f = !cam || calm.matches ? 1 : 1 - Math.exp(-dt / 160);
    cam = cam ? Object.fromEntries(Object.keys(goal).map(k => [k, cam[k] + (goal[k] - cam[k]) * f])) : goal;
    place();
    const still = Object.keys(goal).every(k => Math.abs(goal[k] - cam[k]) < .02);
    $('#directions .cam').classList.toggle('move', s.dir.on === true || !still); // drawn sharp again once it stops
    if (s.dir.on === true || !still) frame = requestAnimationFrame(tick);
  };
  tick(last);
}
function directions(id) { Object.assign(s.dir, { id, steps: false, on: false, t: 0 }); swap.was = false; cam = null; go('directions'); }

// ---------- moving between screens ----------
const main = $('main'), nav = $('nav'), foot = document.createElement('div');
foot.className = 'foot'; main.append(foot);
for (const id in LABEL) {
  const el = document.createElement('section');
  el.id = id; el.tabIndex = -1; el.setAttribute('aria-label', LABEL[id]);
  el.className = 'screen' + (['range', 'search', 'filters', 'directions'].includes(id) ? '' : ' scroll') + (FEET[id] ? ' withfoot' : '');
  main.insertBefore(el, foot);
}
$('#home').tabIndex = -1;
let stack = ['home'];
const here = () => stack.at(-1);

function draw(id = here()) {
  const html = SCREENS[id]();
  if (html) $('#' + id).innerHTML = html;
  foot.hidden = !FEET[here()];
  if (FEET[here()]) foot.innerHTML = FEET[here()]();
  if (id === 'search') { $('#search').classList.toggle('list-open', s.listOpen); $('#q').value = s.q; }
  if (id === 'range') slide();
  if (id === 'directions' && here() === id) ride();
  if ($('#rq')) $('#rq').value = s.rv.q;
}
// The message goes away at once when the screen changes, so it never trails onto the next one.
function hush() { const el = $('#toast'); el.style.transition = 'none'; el.classList.remove('on'); el.offsetWidth; el.style.transition = ''; }
function show(flat) {
  hush();
  const id = here(), el = $('#' + id);
  document.querySelectorAll('.screen').forEach(x => x.classList.toggle('on', x === el));
  el.classList.toggle('flat', !!flat);
  nav.hidden = !TABS.includes(id);
  nav.querySelectorAll('button').forEach(b => { const on = b.dataset.tab === id; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  draw();
  if (id === 'search') centre();
  try { parent !== window && parent.postMessage({ omo: id === 'place' && s.tab === 'reviews' ? 'reviews' : id === 'search' && s.listOpen ? 'results' : id }, '*'); } catch {}
}
function go(id) {
  if (id === 'filters') s.draft = { ...s.f, price: new Set(s.f.price), cats: new Set(s.f.cats), high: new Set(s.f.high), access: new Set(s.f.access) };
  if (id === 'interests') s.likesDraft = new Set(s.likes);
  stack.push(id); show(); $('#' + id).scrollTop = 0; $('#' + id).focus({ preventScroll: true });
}
function tab(id) { stack = [id]; pages = []; show(true); }
let pages = []; // which account page each 'page' entry in the stack was
function back() {
  const left = stack.length > 1 ? stack.pop() : (stack = ['home'], '');
  if (left === 'page') { pages.pop(); s.page = pages.at(-1) || s.page; s.sent = null; }
  show(true);
}
async function copy(text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch {} t.remove();
  }
  toast(ok ? 'Name and address copied' : text);
}
function openPlace(id, t = 'overview') { s.place = id; Object.assign(s.rv, { q: '', stars: 0, talk: null, sort: 'recent', all: false }); s.tab = t; s.hoursOpen = false; go('place'); }
function results(list) { s.listOpen = list; stack = ['search']; show(true); }

let timer;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), 2200); }

// redraws a screen without losing where the person had scrolled to
function redraw(id = here()) {
  const own = $('#' + id).scrollTop, keep = ['.map', '.chips', '.results', '.in'].map(q => { const e = $(`#${id} ${q}`); return [q, e?.scrollLeft, e?.scrollTop]; });
  draw(id);
  $('#' + id).scrollTop = own;
  keep.forEach(([q, x, y]) => { const e = $(`#${id} ${q}`); if (e) { e.scrollLeft = x; e.scrollTop = y; } });
}
function centre() {
  const m = $('#search .map'), pin = $('#search .pin.sel') || $('#search .me');
  m.scrollLeft = pin.offsetLeft + (pin.matches('.pin') ? 0 : 9) - m.clientWidth / 2; m.scrollTop = pin.offsetTop + 9 - m.clientHeight * .45;
}
function slide() {
  const r = $('#range [name=km]');
  r.style.setProperty('--p', (r.value - 1) / 14 * 100 + '%');
  $('#range output').textContent = r.value + ' km';
  const d = 60 + r.value * 20, ring = $('.ring'); ring.style.width = ring.style.height = d + 'px';
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset, toggle = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
  if ('back' in d) return back();
  if (d.go) return go(d.go);
  if (d.tab) { if (d.tab === 'search') s.listOpen = false; return tab(d.tab); }
  if (d.place) return openPlace(d.place, d.to);
  if (d.page) { s.page = d.page; s.sent = null; s.faq = null; pages.push(d.page); return go('page'); }
  if (d.faq) { s.faq = s.faq === +d.faq ? null : +d.faq; return redraw(); }
  if ('share' in d) { const p = get(s.place); return copy(`${p.name}, ${p.address || 'Mississauga, ON'}`); }
  if (d.save) {
    const i = s.saved.indexOf(d.save);
    i < 0 ? s.saved.unshift(d.save) : s.saved.splice(i, 1);
    toast(i < 0 ? `${get(d.save).name} saved to Favourites` : `${get(d.save).name} removed from Favourites`);
    const x = $('#home .list').scrollLeft; redraw(); return void ($('#home .list').scrollLeft = x);
  }
  if ('all' in d) { s.q = ''; s.f = noFilters(); if (d.all) s.f.cats.add(d.all); else if (s.homeCat) s.f.cats.add(s.homeCat); return results(true); }
  if (d.k) { s.homeCat = s.homeCat === d.k ? null : d.k; draw('home'); return void ($('#list').scrollLeft = 0); }
  if (d.cat) { s.q = ''; s.f = noFilters(); s.f.cats.add(d.cat); return results(true); }
  if (d.chip) { const on = s.f.cats.has(d.chip); s.f.cats = new Set(on ? [] : [d.chip]); redraw(); return; }
  if (d.pin) {
    s.sel = s.sel === d.pin ? null : d.pin; redraw();
    const card = $('.peek'), m = $('#search .map'); // keep the marker clear of its own card
    if (card) { const over = $('#search .pin.sel').offsetTop - m.scrollTop - card.offsetTop + 24; if (over > 0) m.scrollTo({ top: m.scrollTop + over, behavior: calm.matches ? 'auto' : 'smooth' }); }
    return;
  }
  if (b.matches('.grab')) { s.listOpen = !s.listOpen; $('#search').classList.toggle('list-open', s.listOpen); b.setAttribute('aria-expanded', s.listOpen); b.textContent = grabText(matches(s.f).length); return; }
  if (d.write) return write(d.write);
  if (d.rate) {
    const w = s.write, v = +d.v;
    if (d.rate === 'all') { w.stars = v; w.err = false; } else w.scores[d.rate] = w.scores[d.rate] === v ? 0 : v; // the three smaller ratings can be cleared
    redraw(); return $(`#write [data-rate="${d.rate}"][data-v="${v}"]`).focus({ preventScroll: true });
  }
  if ('post' in d) {
    const w = s.write, was = s.mine[w.id];
    if (!w.stars) { w.err = true; redraw(); return void ($('#write').scrollTop = 0); }
    s.mine[w.id] = { stars: w.stars, scores: w.scores, text: w.text.trim() }; tally(w.id); s.write = null;
    Object.assign(s.rv, { q: '', stars: 0, talk: null, sort: 'recent' });
    back(); draw('home'); toast(was ? 'Review updated' : 'Thanks! Your review is posted');
    return here() === 'place' ? $('#place .own').scrollIntoView({ block: 'center' }) : undefined;
  }
  if ('unwrite' in d) {
    if (!s.write.sure) { s.write.sure = true; return redraw(); }
    const { id } = s.write; delete s.mine[id]; tally(id); s.write = null; back(); draw('home'); return toast('Review deleted');
  }
  if (d.dir) return directions(d.dir);
  if (d.mode) { s.dir.mode = d.mode; return swap(); }
  if ('steps' in d) { s.dir.steps = !s.dir.steps; return swap(); }
  if ('start' in d) { Object.assign(s.dir, { on: true, t: 0, steps: false }); swap.was = false; return draw(); }
  if ('stop' in d) { Object.assign(s.dir, { on: false, t: 0 }); return draw(); }
  if ('arrive' in d) { stack.pop(); return here() === 'place' ? show(true) : openPlace(s.dir.id); }
  if (d.map) { s.q = ''; s.f = noFilters(); s.sel = d.map; return results(false); }
  if ('unpin' in d) { s.sel = null; return redraw(); }
  if (d.more) { s.more[d.more] = !s.more[d.more]; return redraw(); }
  if (d.star) { s.rv.stars = s.rv.stars === +d.star ? 0 : +d.star; return redraw(); }
  if (d.talk) { s.rv.talk = s.rv.talk === d.talk ? null : d.talk; return redraw(); }
  if (d.likes) { toggle(s.rv.liked, d.likes); return redraw(); }
  if ('morerev' in d) { s.rv.all = true; return redraw(); }
  if ('allrev' in d) { Object.assign(s.rv, { q: '', stars: 0, talk: null }); return redraw(); }
  if ('reset' in d) { s.q = ''; s.f = noFilters(); return redraw(); }
  if (d.f) {
    const f = s.draft;
    if (f[d.f] instanceof Set) toggle(f[d.f], d.v); else f[d.f] = d.f === 'stars' ? +d.v : d.v;
    return redraw();
  }
  if (b.matches('.clear')) { s.draft = noFilters(); return redraw(); }
  if ('apply' in d) { s.f = s.draft; return results(true); }
  if (d.ptab) { s.tab = d.ptab; $('#place').scrollTop = 0; return show(true); }
  if (b.matches('.hrs')) { s.hoursOpen = !s.hoursOpen; return redraw(); }
  if (d.fav) { s.favCat = s.favCat === d.fav ? null : d.fav; return redraw(); }
  if (d.like) { toggle(s.likesDraft, d.like); return b.setAttribute('aria-pressed', s.likesDraft.has(d.like)); }
  if ('keep' in d) { s.likes = s.likesDraft; back(); return toast('Interests saved'); }
  if (b.matches('.here')) { $('#range [name=city]').value = 'Mississauga'; return toast('Location set to Mississauga'); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { s.q = t.value; const at = t.selectionStart; redraw(); const q = $('#q'); q.focus(); q.setSelectionRange(at, at); }
  if (t.id === 'rq') { s.rv.q = t.value; const at = t.selectionStart; redraw(); const q = $('#rq'); q.focus({ preventScroll: true }); q.setSelectionRange(at, at); }
  if (t.id === 'say') s.write.text = t.value;
  if (t.name === 'km') slide();
});
document.addEventListener('change', e => {
  if (e.target.matches('.tools select')) { s.rv.sort = e.target.value; redraw(); }
  if (e.target.dataset.on) { const k = e.target.dataset.on; s.on.has(k) ? s.on.delete(k) : s.on.add(k); }
  if (e.target.dataset.access) { const a = s.draft.access, k = e.target.dataset.access; a.has(k) ? a.delete(k) : a.add(k); redraw(); }
  if (e.target.type === 'time') { s.draft.at = e.target.value || '18:00'; redraw(); } });
document.addEventListener('keydown', e => { if (e.target.id === 'q' && e.key === 'Enter') { s.listOpen = true; redraw(); $('#q').blur(); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target.dataset.form;
  if (form === 'account') { s.user = { name: e.target.elements.name.value.trim() || s.user.name, email: e.target.elements.email.value.trim() }; back(); return toast('Changes saved'); }
  if (form) { s.sent = form; $('#page').scrollTop = 0; return redraw(); }
  s.range = +e.target.km.value; if (e.target.city.value.trim()) s.city = e.target.city.value.trim().slice(0, 24);
  back();
});

// drag the map with a mouse; touch screens already scroll it
let drag = null;
document.addEventListener('pointerdown', e => { const m = e.target.closest('#search .map'); if (m && e.pointerType === 'mouse' && !e.target.closest('button')) drag = { m, x: e.clientX + m.scrollLeft, y: e.clientY + m.scrollTop }; });
document.addEventListener('pointermove', e => { if (drag) { drag.m.scrollLeft = drag.x - e.clientX; drag.m.scrollTop = drag.y - e.clientY; } });
document.addEventListener('pointerup', () => { drag = null; });

const row = $('.featured'), dots = document.querySelectorAll('.dots i');
row.addEventListener('scroll', () => {
  const at = Math.round(row.scrollLeft / (row.firstElementChild.offsetWidth + 12));
  dots.forEach((d, i) => d.classList.toggle('on', i === at));
}, { passive: true });

// open any screen directly: index.html#reviews, or a message from the page around the phone
function jump(id) {
  if (id === 'reviews') { stack = ['home']; return openPlace('studio89', 'reviews'); }
  if (id === 'place') { stack = ['home']; return openPlace('studio89'); }
  if (id === 'results') return results(true);
  if (id === 'write') { stack = ['home']; openPlace('studio89', 'reviews'); return write('studio89'); }
  if (id === 'directions') { s.listOpen = false; s.sel = 'studio89'; stack = ['search']; return directions('studio89'); }
  if (TABS.includes(id)) { s.listOpen = false; return tab(id); }
  if (LABEL[id]) { stack = [{ filters: 'search', interests: 'profile', partner: 'profile' }[id] || 'home']; return go(id); }
}
addEventListener('message', e => { if (e.source === parent && e.data && typeof e.data.go === 'string') jump(e.data.go); });
SCREENS.home(); show(true);
if (location.hash) jump(location.hash.slice(1));
