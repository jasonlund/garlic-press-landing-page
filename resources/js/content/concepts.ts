/**
 * ⚠️  INVENTED COPY — PARODY / PERIOD PASTICHE. NOT ATTRIBUTABLE TO ANYONE.
 *
 * Everything in this file was written for the three "fun" concept iterations
 * (v7 wishbook, v8 infomercial, v9 frontier). None of it is from the launch
 * email or the video transcript, and none of it is anything Brian Lagerstrom
 * said. It is deliberately in the voice of the period being parodied.
 *
 * Kept in a separate module from `press.ts` on purpose: `press.ts` is
 * source-verbatim and must stay that way. Never import from here into v1–v6.
 *
 * Every page using this content must render `<ConceptDisclaimer />`.
 *
 * Real facts only, dressed in period voice: $49.99, 100% stainless, two
 * baskets, four cloves, dishwasher safe, two years of development, US-only at
 * launch, code CRUSH5OFF through July 31.
 */

export const disclaimer =
    'Concept mockup. Period pastiche — the copy on this page is invented for the format and is not a real Lagerstrom Home Goods claim, quotation, offer, or endorsement.';

/** 07 · 1980s–90s Sears wishbook. Catalogue voice: terse, spec-dense, price-led. */
export const wishbook = {
    catalogNo: 'CAT. NO. 49-9137',
    season: 'FALL / WINTER',
    page: 'PAGE 412',
    department: 'HOUSEWARES · KITCHEN GADGETS',
    headline: 'HEAVY-DUTY GARLIC PRESS',
    kicker: 'ALL-STEEL CONSTRUCTION · 2 BASKETS INCLUDED',
    blurb: 'Solid stainless press handles up to 4 cloves at a time — peeled or unpeeled. Two interchangeable baskets give you coarse chopped or fine minced. Baskets lift out for cleaning. Dishwasher safe. No plastic parts.',
    price: '49',
    cents: '99',
    priceNote: 'EACH',
    shipping: 'SHIPPED FROM OUR WAREHOUSE · U.S. ORDERS ONLY',
    orderLine: 'ORDER BY CAT. NO. 49-9137',
    guarantee: 'SATISFACTION GUARANTEED OR YOUR MONEY BACK',
    /** Spec table in catalogue shorthand. */
    specs: [
        { term: 'MATERIAL', detail: '100% stainless steel' },
        { term: 'CAPACITY', detail: 'Up to 4 cloves, peeled or unpeeled' },
        { term: 'BASKETS', detail: '2, interchangeable — chopped / minced' },
        { term: 'CLEANING', detail: 'Removable baskets, dishwasher safe' },
        { term: 'PLASTIC', detail: 'None' },
        { term: 'DEVELOPED', detail: '2 yrs.' },
        { term: 'SHIP WT.', detail: '8 oz.' },
    ],
    features: [
        { code: 'A', name: 'OVERSIZE BASKET', detail: 'Holds up to 4 cloves. Approx. 2× competitors.' },
        { code: 'B', name: 'LIFT-OUT BASKETS', detail: 'Both baskets remove for washing. No tools.' },
        { code: 'C', name: 'ALL-STEEL BODY', detail: 'No plastic to crack, stain or retain odor.' },
        { code: 'D', name: 'DISHWASHER SAFE', detail: 'Top rack. Will not warp.' },
    ],
};

/** 08 · 1990s–2000s infomercial. Voice: urgent, second person, all caps, promises. */
export const infomercial = {
    problem: "THERE'S GOT TO BE A BETTER WAY!",
    problemBody:
        "You're standing at the counter. Again. Sticky fingers. Garlic under your nails. Four minutes gone and dinner hasn't even started.",
    solution: 'INTRODUCING THE LAGERSTROM HEAVY DUTY GARLIC PRESS',
    solutionBody:
        'Load it. Squeeze it. Done in ten seconds. Four cloves at a time — you don\'t even have to peel them!',
    butWait: 'BUT WAIT — THERE\'S MORE!',
    butWaitBody:
        'Every press ships with NOT ONE but TWO interchangeable baskets. Coarse chopped for the wok. Fine minced for the sauce. Swap them in one motion.',
    bullets: [
        'PRESSES UP TO 4 CLOVES AT ONCE',
        'WORKS ON UNPEELED CLOVES',
        '100% STAINLESS STEEL — NO PLASTIC',
        'BASKETS LIFT OUT FOR EASY CLEANING',
        'DISHWASHER SAFE — TOP RACK',
        '2 FULL YEARS IN DEVELOPMENT',
    ],
    offer: 'ONLY $49.99',
    offerNote: 'PLUS $5 OFF WITH CODE CRUSH5OFF',
    urgency: 'OFFER ENDS JULY 31',
    cta: 'ORDER NOW',
    ctaSub: 'U.S. ORDERS ONLY',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    beforeValue: '4 MINUTES',
    afterValue: '10 SECONDS',
    /** Deliberately over-the-top; the disclaimer covers it. */
    testimonials: [
        { text: "I threw out my old press. I'm never going back!", name: 'PAT M.' },
        { text: "Four cloves at once? In TEN SECONDS? Unbelievable.", name: 'JORDAN R.' },
        { text: 'It goes right in the dishwasher. I still cannot believe it.', name: 'ALEX T.' },
    ],
};

/** 09 · 1890s frontier handbill. Voice: patent-medicine barker, tall claims, long dashes. */
export const frontier = {
    overline: 'NOW ARRIVED BY RAIL — SAINT LOUIS, MISSOURI',
    headline: 'THE LAGERSTROM PRESS',
    subhead: 'A MARVEL OF MODERN STEEL FOR THE DISCERNING COOK',
    proclamation:
        'Ladies & Gentlemen — cast off the drudgery of the blade! This handsome instrument reduces FOUR WHOLE CLOVES to a fine mince in the time it takes to strike a match. Wrought entire of stainless steel. Not one particle of plastic upon it.',
    chiliLine:
        'A WORD ON CHILI — the proprietor holds that no honest pot was ever built upon that grey paste sold in jars back east in NEW YORK CITY. Press it fresh, or do not press it at all.',
    claims: [
        'FOUR CLOVES AT A SINGLE STROKE — peeled or in their very skins',
        'TWO BASKETS SUPPLIED — the COARSE and the FINE',
        'BASKETS LIFT CLEAN AWAY for the washing',
        'ENTIRE OF STAINLESS STEEL — no plastic whatsoever',
        'SUFFERS THE DISHWASHING MACHINE without complaint',
        'TWO YEARS IN THE MAKING by CHEF BRIAN LAGERSTROM',
    ],
    price: '$49.99',
    priceNote: 'DELIVERED. UNITED STATES ONLY.',
    coupon: 'PRESENT THE WORD "CRUSH5OFF" AND DEDUCT FIVE DOLLARS',
    couponNote: 'GOOD UNTIL THE 31st DAY OF JULY',
    cta: 'SEND FOR ONE TO-DAY',
    testimonial: {
        text: 'I have not chopped a clove by hand since the day it arrived.',
        name: 'A SATISFIED PATRON',
        place: 'ST. LOUIS',
    },
    footer: 'LAGERSTROM HOME GOODS — 5850 MACKLIND AVE., SAINT LOUIS, MO.',
};

export const conceptIterations = [
    {
        slug: 'v7',
        number: '07',
        era: '1980s–90s',
        title: 'Wishbook',
        blurb: 'Sears catalogue. Catalogue number, price-forward, spec-dense.',
        type: 'Archivo + Barlow Condensed',
    },
    {
        slug: 'v8',
        number: '08',
        era: '1990s–2000s',
        title: 'Infomercial',
        blurb: "There's got to be a better way. Before/after, but wait, order now.",
        type: 'Anton + Barlow Condensed',
    },
    {
        slug: 'v9',
        number: '09',
        era: '1890s',
        title: 'Frontier',
        blurb: 'Woodtype handbill. Patent-medicine barker with opinions about chili.',
        type: 'Rye + IM Fell English',
    },
];
