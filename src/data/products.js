// Demo product data. Prices are in Indian Rupees (INR).
// Converted from the old USD prices at roughly 1 USD = 95 INR, then rounded to retail-style prices.
// Images live in /public/images/ (file names must match the "image" fields below).
// Replace this file with an API call (fetch from your backend) later.
export const products = [
  {
    id: 1,
    name: 'Ridgeback 9',
    category: 'Handgun',
    caliber: '9mm',
    capacity: '15+1',
    price: 61999,
    rating: 4.7,
    badge: 'Best Seller',
    image: '/images/ridgeback-9.jpg',
    description:
      'A reliable full-size 9mm pistol with a textured grip, ambidextrous controls and a crisp trigger. Built for range days and home defense.',
  },
  {
    id: 2,
    name: 'Falcon Compact .380',
    category: 'Handgun',
    caliber: '.380 ACP',
    capacity: '7+1',
    price: 37999,
    rating: 4.4,
    badge: 'Concealed Carry',
    image: '/images/falcon-compact-380.jpg',
    cutout: true, // white-background product shot
    description:
      'Slim, lightweight and easy to handle. A great first firearm for new owners who want a small, comfortable carry option.',
  },
  {
    id: 3,
    name: 'Timberline Hunter .308',
    category: 'Rifle',
    caliber: '.308 Win',
    capacity: '5+1',
    price: 107999,
    rating: 4.8,
    badge: 'Top Rated',
    image: '/images/timberline-hunter-308.jpg',
    cutout: true, // white-background product shot
    description:
      'Bolt-action hunting rifle with a free-floating barrel and adjustable cheek riser. Sub-MOA accuracy out of the box.',
  },
  {
    id: 4,
    name: 'Prairie Lite .22 LR',
    category: 'Rifle',
    caliber: '.22 LR',
    capacity: '10+1',
    price: 27999,
    rating: 4.6,
    badge: 'Beginner Friendly',
    image: '/images/prairie-lite-22-lr.jpg',
    cutout: true, // white-background product shot
    description:
      'Light recoil, low cost per round and smooth handling. The classic choice for target practice and training.',
  },
  {
    id: 5,
    name: 'Stormfront 12 Pump',
    category: 'Shotgun',
    caliber: '12 Gauge',
    capacity: '4+1',
    price: 43999,
    rating: 4.5,
    badge: null,
    image: '/images/stormfront-12-pump.jpg',
    cutout: true, // white-background product shot
    description:
      'Dependable pump-action shotgun with a 3-inch chamber and interchangeable chokes for clay shooting and field use.',
  },
  {
    id: 6,
    name: 'Ironclad Over/Under 20',
    category: 'Shotgun',
    caliber: '20 Gauge',
    capacity: '2',
    price: 128999,
    rating: 4.9,
    badge: 'Premium',
    image: '/images/ironclad-over-under-20.jpg',
    description:
      'Hand-finished walnut stock, engraved receiver and balanced swing. A showpiece for sporting clays and upland birds.',
  },
]

export const categories = ['All', 'Handgun', 'Rifle', 'Shotgun']
