'use strict';

// ─────────────────────────────────────────────────────────────────────────────
// House of Nails · service menu
// Prices from their Vagaro menu (Nov 22, 2026). Most are "starting at" prices,
// so `from: true` shows "from $X". Re-check when Vagaro changes.
// Each group is one tab in the "Menu" section. `note` is a small booking tip.
// ─────────────────────────────────────────────────────────────────────────────

module.exports = [
  {
    id: 'manicures', title: 'Manicures',
    intro: 'Every manicure includes a trim, cuticle cleanup, a hand massage and a hot towel.',
    items: [
      { name: 'Regular mani', price: 25, from: true, desc: 'Trim, cuticle cleanup, massage and hot towel, with regular polish.' },
      { name: 'Dazzle Dry mani', price: 30, from: true, desc: 'Non-toxic polish that dries in five minutes and wears up to a week. Not gel.' },
      { name: 'Gel mani', price: 38, from: true, desc: 'Gel polish on natural nails that lasts up to two weeks. With removal $40.' },
      { name: 'Builder gel mani', price: 42, from: true, desc: 'A builder-gel base for extra strength with a lightweight feel. With removal $45.' },
      { name: 'Spa mani', price: 38, from: true, desc: 'Adds a sugar scrub and collagen gloves. Spa gel mani from $48, $50 with removal.' },
      { name: 'Polish change', price: 20, from: true, desc: 'Trim, buff and regular polish. Gel polish change from $30.' },
      { name: 'Paraffin treatment', price: 12, from: true, desc: 'Warm paraffin for dry, cracked hands.' }
    ]
  },
  {
    id: 'pedicures', title: 'Pedicures',
    intro: 'Add gel to any pedicure. If you have gel on now, choose a service with removal when you book.',
    items: [
      { name: 'Express pedi', price: 30, from: true, desc: 'With gel from $45.' },
      { name: 'Regular pedi', price: 40, from: true, desc: 'With gel from $55.' },
      { name: 'Spa pedi', price: 50, from: true, desc: 'With gel from $65.' },
      { name: 'Deluxe pedi', price: 46, from: true, desc: 'With gel from $78.' },
      { name: 'Jelly pedi', price: 63, from: true, desc: 'With gel from $78.' },
      { name: 'Organic collagen pedi', price: 73, from: true, desc: 'With gel from $88.' },
      { name: 'Polish change, toes', price: 22, from: true, desc: 'Gel polish change on toes from $35, removal included.' }
    ]
  },
  {
    id: 'combos', title: 'Mani + pedi',
    intro: 'Prices change with the pedicure you pick, nail length and whether old product comes off.',
    items: [
      { name: 'Regular mani + regular pedi', price: 68, from: true },
      { name: 'Gel mani + express pedi', price: 70, from: true },
      { name: 'Gel mani + pedi', price: 80, from: true, desc: 'With a gel pedi from $95.' },
      { name: 'Dip + express pedi', price: 80, from: true },
      { name: 'Dip + pedi', price: 90, from: true, desc: 'With a gel pedi from $105.' },
      { name: 'Full-set dip + pedi', price: 98, from: true },
      { name: 'Full-set acrylic + pedi', price: 105, from: true, desc: 'Fill + pedi from $95.' }
    ]
  },
  {
    id: 'dip', title: 'Dip',
    intro: 'Dip powder: strong, glossy and long-wearing.',
    items: [
      { name: 'Dip, no removal', price: 45, from: true, desc: 'With removal from $50.' },
      { name: 'French dip', price: 55, desc: 'Pink and white. With removal $60. Colored French costs a little more.' },
      { name: 'Ombré dip', price: 60, from: true, desc: 'With removal from $65.' },
      { name: 'Full-set dip', price: 58, from: true, desc: 'Dip with tips for added length. Price depends on length.' },
      { name: 'Dip fill', price: 53, from: true, desc: 'For dip with tips when you want to keep the length.' }
    ]
  },
  {
    id: 'acrylic', title: 'Acrylic & Gel-X',
    intro: 'Extensions finished with gel polish, a hand massage and a hot towel.',
    items: [
      { name: 'Acrylic full set', price: 65, from: true, desc: 'With gel polish. Removal + full set from $85.' },
      { name: 'Acrylic fill', price: 55, from: true, desc: 'With gel polish. More for extra length.' },
      { name: 'Ombré or pink & white full set', price: 70, from: true, desc: 'Fill from $60. Pink-only fill from $45.' },
      { name: 'Gel-X full set', price: 65, from: true, desc: 'With removal of an old set from $80.' },
      { name: 'Gel-X fill', price: 55, from: true },
      { name: 'Acrylic on toes', price: 58, from: true, desc: 'Full set with gel polish. Fill from $48. Pedicure booked separately.' }
    ]
  },
  {
    id: 'kids', title: 'Kids',
    intro: 'For ages 8 and under.',
    items: [
      { name: 'Kids manicure', price: 23, from: true, desc: 'Trim, cuticles, shaping, hand massage, hot towel and polish.' },
      { name: 'Kids mani-pedi', price: 58, from: true },
      { name: 'Kids polish change', price: 15, from: true, desc: 'Toes from $17.' },
      { name: 'Kids makeup', price: 15, desc: 'Blush, cheek glitter, eye shimmer and lip gloss.' },
      { name: 'Kids facial', price: 50 }
    ]
  },
  {
    id: 'wax', title: 'Waxing & threading',
    intro: 'Face and body waxing, or brow shaping with thread instead of wax.',
    items: [
      { name: 'Brows, wax or thread', price: 15 },
      { name: 'Lip', price: 10, desc: 'Chin, nose or cheeks $15–16.' },
      { name: 'Full face, wax or thread', price: 50, from: true, desc: 'Brows, lip, chin and cheeks.' },
      { name: 'Underarms', price: 20, from: true },
      { name: 'Lower legs', price: 45, from: true, desc: 'Full legs from $70.' },
      { name: 'Bikini line', price: 50, desc: 'Full bikini from $60. Brazilian from $70.' },
      { name: 'Arms', price: 30, from: true, desc: 'Half arms. Full arms from $40.' }
    ]
  },
  {
    id: 'lash', title: 'Lashes & brows',
    intro: 'Lifts, tints, clusters and full lash extensions.',
    items: [
      { name: 'Lash lift', price: 70, desc: 'With a lash tint $80. Lift & tint for brows and lashes $100.' },
      { name: 'Brow tint & wax', price: 55, desc: 'Brow tint or lash tint on its own $40.' },
      { name: 'Lash cluster full set', price: 35, desc: 'Removal + new set $40.' },
      { name: 'Classic lash extensions', price: 190, from: true, desc: 'Fills $80 (2 weeks) or $90 (3 weeks).' },
      { name: 'Hybrid lash extensions', price: 220, desc: 'Fills $90 (2 weeks) or $105 (3 weeks).' },
      { name: 'Volume lash extensions', price: 240, desc: 'Fills $100 (2 weeks) or $115 (3 weeks).' }
    ]
  },
  {
    id: 'spa', title: 'Facials & more',
    intro: 'Skin, scalp and makeup.',
    items: [
      { name: '30-minute express facial', price: 50, from: true },
      { name: 'Classic hydrating facial', price: 80, from: true },
      { name: 'Signature facial', price: 100, from: true },
      { name: 'Blackberry Delight (Korean facial)', price: 140 },
      { name: 'Waterless head spa', price: 50, desc: 'Scalp treatment. Add tea tree & eucalyptus aromatherapy for $10.' },
      { name: 'Makeup', price: 45, desc: 'Basic $45 · Everyday full face $60 · Everyday glam $70 · Full glam $80.' }
    ]
  }
];

// What a group can tick on the party & group request form.
module.exports.groupServices = [
  'Manicures', 'Pedicures', 'Nail art / designs', 'Kids’ manis & pedis', 'Lashes or brows', 'Makeup'
];
