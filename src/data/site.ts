/**
 * Everything the host supplies in DETAILS.md lives here.
 *
 * A value of `null` means "not filled in yet": the page shows a bracketed
 * placeholder and an HTML TODO comment naming the DETAILS.md field.
 * Replace `null` with a string in 'quotes' and the placeholder disappears.
 */
type Blank = string | null;

export const site = {
  // 1. Basics
  name: 'The Canalside Cottage', // TODO(DETAILS.md: Cottage name) – made up during design; change if it has a real name
  town: 'Stratford-upon-Avon',
  region: 'Warwickshire',
  hosts: 'James & Isobel',
  airbnbUrl: 'https://www.airbnb.co.uk/rooms/20201218',

  // 3. Rating shown on the homepage (refresh on launch day)
  rating: {
    show: true, // TODO(DETAILS.md: Show it at all?) – set to false to hide the line
    value: '4.95',
    reviews: '574',
    badge: 'Guest Favourite',
  },

  // 2. Facts
  ev: { power: '7 kW', connector: 'Type 2', price: '25p per kWh' },
  discounts: { week: '10%', month: '25%' },
  stationWalk: 'about 5 min',
};

export const routes = {
  town: {
    landmark: 'the centre of town' as Blank, // from the Airbnb listing; a named landmark (e.g. 'the Royal Shakespeare Theatre') would be more precise
    towpathTime: 'about 30 min' as Blank, // from the Airbnb listing
    detourTime: null as Blank,
    // Based on the Airbnb listing.
    tip: 'The first stretch of towpath has subsided and is officially closed. It’s still passable in dry weather if you’re sure-footed and in sensible shoes – otherwise walk down Timothy’s Bridge Road to the next bridge and rejoin the canal there.',
  },
  wilmcote: {
    distance: 'about 1.5 miles',
    time: null as Blank,
    tip: 'Mary Arden’s Farm and two country pubs are waiting at the end – our favourite Sunday morning walk.',
  },
  station: {
    step1: null as Blank,
    step2: null as Blank,
    step3: null as Blank,
    missedTurning: null as Blank,
  },
  car: {
    approach: null as Blank,
  },
};

export const guide = {
  breakfastName: null as Blank,
  breakfastWhy: null as Blank,
  afternoon: null as Blank,
  preTheatreName: null as Blank,
  preTheatreDetail: null as Blank,
  homeAfterTheatre: null as Blank,
  sundayWalkName: null as Blank,
  sundayWalkPasses: null as Blank,
  maryArden: null as Blank,
  pubName: null as Blank,
  pubWhy: null as Blank,
};
