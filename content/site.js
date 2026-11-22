'use strict';

// ─────────────────────────────────────────────────────────────────────────────
// House of Nails · business details
// Everything about the business that shows on the page lives here (plus
// services.js). Gathered Nov 22, 2026 from their Vagaro page
// (vagaro.com/houseofnails2) and Facebook page. Re-check before launch.
// ─────────────────────────────────────────────────────────────────────────────

module.exports = {
  name: 'House of Nails',
  tagline: 'Nails, lashes & brows',
  promise: 'Dip, designs, Gel-X and acrylic nails, plus waxing, threading, lashes and facials',
  description:
    'House of Nails is a nail salon in South Portland, ME, in the Dick’s Sporting Goods plaza on Maine Mall Road. Dip, nail designs, Gel-X, acrylics, manicures and pedicures, plus waxing, threading, lash and brow tints, lash extensions and facials. Book online or walk in.',

  street: '220 Maine Mall Road',
  landmark: 'Next to Mr. Bagel in the Dick’s Sporting Goods plaza',
  town: 'South Portland',
  state: 'ME',
  zip: '04106',
  region: 'Greater Portland, Maine',

  phone: '(207) 808-8032',
  phoneHref: '+12078088032',

  // Online booking (Vagaro). BOOK_URL in the environment wins.
  bookUrl: process.env.BOOK_URL || 'https://www.vagaro.com/houseofnails2',

  facebook: { url: 'https://www.facebook.com/HouseOfNailsScarborough', followers: '2.5K' },

  // Proof points shown in the hero. Keep them true: re-check the numbers.
  facts: [
    { big: '5.0', small: 'on Vagaro · 71 reviews' },
    { big: '98%', small: 'recommend us on Facebook' },
    { big: '10th', small: 'Christmas in business this year' }
  ],

  // [day, open, close]  (null = closed)
  hours: [
    ['Monday', '9:30 am', '7:00 pm'],
    ['Tuesday', '9:30 am', '7:00 pm'],
    ['Wednesday', '9:30 am', '7:00 pm'],
    ['Thursday', '9:30 am', '7:00 pm'],
    ['Friday', '9:30 am', '7:00 pm'],
    ['Saturday', '9:30 am', '6:00 pm'],
    ['Sunday', null, null]
  ],

  // The team as listed on Vagaro (Nov 2026). Confirm with the owner before launch.
  team: [
    { name: 'Monica C.', bio: 'Going on 15 years in nails. Gel, dip, acrylics and modern nail art, in coffin, stiletto and almond shapes.' },
    { name: 'Ruby T.', bio: 'Known as the girl with the lion tattoo, and all about flawless nails.' },
    { name: 'Tutu T.', bio: 'About 7 years in the salon. Gels, dipping powder and pedis, with plenty of laughs.' },
    { name: 'Trinh T.', bio: 'Loves making a fun, happy space where clients can laugh and have a good time.' },
    { name: 'T K.', bio: 'Hand-painted art, long-lasting Gel-X, builder gel and dip powder.' },
    { name: 'Liliana W.', bio: 'Esthetician: lash and brow enhancements, makeup, skincare and facials, and waxing.' },
    { name: 'Sophia S.', bio: 'Licensed esthetician with 10+ years: full-body waxing, lash lifts, brow lamination and tinting.' },
    { name: 'Lucy N.' }, { name: 'Jasmin N.' }, { name: 'Chan N.' }, { name: 'Lina B.' }, { name: 'Diem T.' },
    { name: 'Phila K.' }, { name: 'Thao L.' }, { name: 'Tina D.' }, { name: 'Tyna N.' }, { name: 'Molika M.' },
    { name: 'Samantha P.' }, { name: 'Alaysha S.' }, { name: 'John T.' }, { name: 'Pyta R.' }, { name: 'Reese M.' }
  ],

  // Real reviews only (Vagaro, 2025–2026). Never invent one.
  reviews: [
    { quote: 'I absolutely love House of Nails! The atmosphere is bright, sunny, and welcoming, and it just has such a positive energy.', name: 'Heidi G.', source: 'Vagaro' },
    { quote: 'Big, beautiful space, everyone is super friendly and easy to talk to! Highly recommend.', name: 'Mary L.', source: 'Vagaro' },
    { quote: 'Booked Lucy twice now and each time I walk away with the most gorgeous, dreamy set of Pinterest-worthy nails that I’ve ever laid eyes on.', name: 'Elizabeth K.', source: 'Vagaro' },
    { quote: 'This was my first time in, and now I will not go anywhere else. The salon is very clean, open and very welcoming.', name: 'Laura M.', source: 'Vagaro' },
    { quote: 'She took the picture I gave her of the idea I wanted and she knocked it out of the park! I will definitely be a return customer!', name: 'Kayla B.', source: 'Vagaro' },
    { quote: 'Diem was amazing… she squeezed me in for a repair and matched the repair nail to my other nails flawlessly.', name: 'Amber D.', source: 'Vagaro' }
  ],

  siteUrl: (process.env.SITE_URL || 'https://house-of-nails-xx74.onrender.com').replace(/\/$/, '')
};
