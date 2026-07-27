/**
 * ⚠️  INVENTED COPY — PARODY / PERIOD PASTICHE. NOT ATTRIBUTABLE TO ANYONE.
 *
 * Added handbill copy for v9 only, written in the same 1890s patent-medicine
 * barker voice as `frontier` in `content/concepts.ts`. It lives here rather than
 * in the shared content module because every line exists to fill a slot in this
 * one broadside layout — section labels, a masthead standfirst, and one note
 * under each of the six particulars.
 *
 * The facts underneath are the real ones: $49.99 delivered, four cloves, two
 * baskets, 100% stainless, dishwasher safe, two years of development, United
 * States only at launch, CRUSH5OFF through July 31.
 *
 * The page renders `<ConceptDisclaimer />` above all of it.
 */

/** Last line of the masthead stack — the price shouted in words, period style. */
export const standfirst =
    'TWO FULL YEARS IN THE MAKING — FORTY-NINE DOLLARS & NINETY-NINE CENTS, DELIVERED';

/** Eyebrow and headline pairs for each block of the sheet. */
export const sections = {
    proclamation: {
        label: 'TO THE PUBLIC',
        title: 'READ IT, THEN JUDGE FOR YOURSELF',
    },
    particulars: {
        label: 'THE PARTICULARS',
        title: 'SIX PLAIN FACTS, SET IN TYPE',
    },
    chili: {
        label: 'A NOTE FROM THE PROPRIETOR',
    },
    baskets: {
        label: 'SUPPLIED WITH EVERY PRESS',
        title: 'TWO BASKETS — THE COARSE & THE FINE',
    },
    testimonial: {
        label: 'UNSOLICITED TESTIMONY',
    },
    coupon: {
        label: 'CUT HERE ALONG THE DOTTED LINE',
        title: 'FIVE DOLLARS OFF',
    },
    order: {
        label: 'TERMS OF PURCHASE',
        title: 'THE PRICE, PLAINLY STATED',
    },
};

/**
 * One barker's note per claim in `frontier.claims`, in the same order. The
 * claims are the terms of the particulars list; these are the details.
 */
export const particularNotes = [
    'The flesh passes clean through and the papery husk stays behind in the basket.',
    'Coarse for the skillet and the wok. Fine for the sauce, the braise and the dressing.',
    'They lift out with the fingers alone. No tool, no trick, no soaking overnight.',
    'Handle, hopper and pin alike. Nothing upon it will crack, stain or hold an odour.',
    'Set it upon the top rack and think no more about it.',
    'Drawn, tooled and argued over until it was right, and not one day sooner.',
];

/** Imprint links along the foot of the sheet. */
export const footerLinks = [
    { name: 'THE MAKER’S OWN PAGE', href: 'https://www.brianlagerstrom.com/' },
    { name: 'THE FULL LINE OF GOODS', href: 'https://shop.brianlagerstrom.com/' },
];
