export const phone = '+91 91725 88398'
export const telephone = 'tel:+919172588398'
export const whatsapp = 'https://wa.me/919172588398'

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Tours', href: '/tours/' },
  { label: 'Our Fleet', href: '/fleet/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
]

export const tours = [
  {
    id: 'coast',
    category: 'Coastal trips',
    title: 'Goa & the Konkan',
    description: 'Goa, the Konkan coast and Ganpatipule',
    image: 'goa',
    alt: 'Goa coastline at Polem Beach',
  },
  {
    id: 'hills',
    category: 'Hill stations',
    title: 'Sahyadri escapes',
    description: 'Lonavala and Mahabaleshwar',
    image: 'lonavala',
    alt: 'Green hills and valley between Lonavala and Khandala',
  },
  {
    id: 'darshan',
    category: 'Dev Darshan',
    title: 'Temple journeys',
    description: 'Tuljapur and custom pilgrimage routes',
    image: 'tuljapur',
    alt: 'Tulja Bhavani Temple in Tuljapur',
  },
  {
    id: 'forts',
    category: 'Forts & heritage',
    title: 'Historic forts',
    description: 'Raigad and other fort visits',
    image: 'raigad',
    alt: 'Stone walls of Raigad Fort in the Western Ghats',
  },
]

export const reviews = [
  { trip: 'Family getaways' },
  { trip: 'Dev Darshan' },
  { trip: 'Hill station trips' },
  { trip: 'Coastal holidays' },
  { trip: 'Fort visits' },
  { trip: 'Corporate outings' },
  { trip: 'Tempo Traveller hire' },
  { trip: 'Group bus bookings' },
]

export const fleet = [
  {
    title: 'Tempo Traveller',
    description: 'A spacious ride for family outings, pilgrimages and group getaways.',
    image: 'traveller-side',
    alt: 'Side view of the white Swara Force Traveller',
  },
  {
    title: 'Group bus booking',
    description: 'Transport for larger groups, corporate outings and sightseeing trips.',
    image: 'group-bus-front',
    alt: 'Two buses shown from the front',
  },
]

export const photos = [
  { image: 'traveller-hero', alt: 'Swara Traveller parked beneath flowering trees' },
  { image: 'traveller-road', alt: 'Swara Traveller with its headlights on' },
  { image: 'cabin', alt: 'The Traveller cabin with rows of high-backed seats' },
  { image: 'cabin-blue', alt: 'The Traveller cabin under blue lighting' },
  { image: 'group-bus-side', alt: 'Two group buses beside a palm-lined road' },
  { image: 'group-bus-front', alt: 'Two group buses viewed from the front' },
]

export const services = [...tours.map((tour) => tour.title), ...fleet.map((vehicle) => vehicle.title), 'Car rental', 'Custom trip']

export function enquiryFor(service) {
  return '/contact/?trip=' + encodeURIComponent(service)
}

export function imagePath(name) {
  return '/images/' + name + '.webp'
}
export const photoCredits = [
  ['Polem Beach', 'Polem-Beach-Goa.jpg', 'Vikram2784', ['CC BY-SA 4.0', 'licenses/by-sa/4.0/']],
  ['Lonavala and Khandala', 'Hills_in_Lonavala_and_Khandala.jpg', 'Anurag Singh', ['CC BY-SA 4.0', 'licenses/by-sa/4.0/']],
  ['Tulja Bhavani Temple', 'तुळजाभवानी_मंदिर,_तुळजापूर.jpg', 'Dhondudagde', ['CC0 1.0', 'publicdomain/zero/1.0/']],
  ['Raigad Fort', 'Raigad_fort_walls_hidden_in_the_green.JPG', 'Chetan Karkhanis', ['CC BY-SA 3.0', 'licenses/by-sa/3.0/']],
]
