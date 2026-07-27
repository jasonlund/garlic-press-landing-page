/**
 * Shared product content. Every design iteration renders this same material so
 * the comparison isolates visual direction rather than copy.
 *
 * ── COPY PROVENANCE ──────────────────────────────────────────────────────────
 * Two sources only:
 *   EMAIL  — the launch email (Sendinblue), "I made a garlic press (why it took
 *            2 years)"
 *   VIDEO  — the launch video transcript, .context/fancy-dinner-clip.en.vtt
 *
 * Every user-facing string is tagged with its source. Strings tagged TODO have
 * no equivalent in either source and are placeholders awaiting client copy —
 * they are wording invented to fill a layout slot, not anything Brian said.
 * See `unsourcedCopy` at the bottom for the full list.
 *
 * Do not paraphrase source lines to fit a layout. If a line is too long for a
 * slot, that is a copy decision for the client, not a silent edit here.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Media slots carry a still plus an optional `video`. Adding a `video` path to a
 * slot swaps it to autoplaying b-roll across all nine iterations at once — the
 * still stays on as the poster frame and the fallback.
 */

import type { MediaAsset } from '@/components/media';

export const product = {
    brand: 'Lagerstrom Home Goods',
    name: 'Heavy Duty Garlic Press',
    sku: 'LHG-GP-01',
    material: '304 Stainless Steel',
    price: '$49.99',
    priceNumeric: 49.99,
    promoCode: 'CRUSH5OFF',
    promoValue: '$5 off',
    promoEnds: 'July 31',
    designer: 'Chef Brian Lagerstrom',
    city: 'Saint Louis, MO',
    address: '5850 Macklind Ave. Saint Louis, MO 63109',
    shopUrl:
        'https://www.amazon.com/stores/LagerstromHomeGoods/page/7988A438-61ED-4DE4-BB94-E6D445B26050',
};

/**
 * Headlines are verbatim source FRAGMENTS — a source sentence truncated to fit
 * a slot. Words are only ever removed, never added or reworded, so every string
 * still traces to something Brian actually wrote or said. The full sentence each
 * one came from is quoted in its comment.
 */
/**
 * CLIENT — Brian opens his videos with "Hey! What's up??" and a peace sign.
 * Supplied by the client rather than the email or the transcript, so it is
 * sourced, just from a third place.
 *
 * This is the one string the client has explicitly licensed us to adapt: both
 * the wording and the punctuation flex per iteration so the greeting sits in
 * each era's voice. A woodcut handbill would not print a double question mark,
 * and a frontier barker would sooner say "Howdy". `canonical` is the original;
 * `byIteration` is what each page actually renders.
 */
export const greeting = {
    canonical: "Hey! What's up??",
    byIteration: {
        v1: "Hey — what's up?",
        v2: "Hey! What's up?",
        v3: 'Hey. What’s up.',
        v4: "Hey. What's up?",
        v5: "Hey! What's up?",
        v6: "Hey — what's up?",
        v7: "HEY! WHAT'S UP?",
        v8: "HEY!! WHAT'S UP?!",
        v9: 'Howdy — how’s it going there, partner?',
    },
};

export const headlines = {
    /** EMAIL: "The Lagerstrom Home Goods Garlic Press is finally available!" */
    eyebrow: 'Finally available',
    /** EMAIL: "Most garlic presses annoyed me, so I spent two years making one I actually wanted to use." */
    hero: 'Most garlic presses annoyed me.',
    /** EMAIL — same sentence, second half. Pairs with `hero` to reconstruct it. */
    sub: 'So I spent two years making one I actually wanted to use.',
    /** EMAIL — subject line. */
    heroShort: 'I made a garlic press (why it took 2 years)',
    /** VIDEO: "So I designed a garlic press that works exactly the way I want it to." */
    subShort: 'A garlic press that works exactly the way I want it to.',
    /** TODO — no source equivalent. Placeholder awaiting client copy. */
    storyEyebrow: 'From the kitchen of Brian Lagerstrom',
    /** EMAIL — subject line fragment. */
    storyTitle: 'Why it took 2 years',
    /** TODO — no source equivalent. Placeholder awaiting client copy. */
    basketsEyebrow: 'Two baskets, one press',
    /** EMAIL — section heading. */
    basketsTitle: 'It comes with 2 baskets',
    /** VIDEO: "Another thing that I really like about this garlic press is that it has two different basket sizes included with the purchase." */
    basketsSub: 'Two different basket sizes, included with the purchase.',
    /** TODO — no source equivalent. Placeholder awaiting client copy. */
    featuresEyebrow: 'Built for everyday use',
    /** VIDEO: "So, why is this a good garlic press?" */
    featuresTitle: 'Why is this a good garlic press?',
    /** TODO — no source equivalent. Placeholder awaiting client copy. */
    ctaEyebrow: 'Launch offer',
    /** EMAIL: "here's a launch code for $5 off" */
    ctaTitle: "Here's a launch code for $5 off",
    /** EMAIL. */
    ctaSub: "We'll keep the code active until July 31st",
};

/**
 * EMAIL, verbatim — the two paragraphs Brian wrote for the launch email, in
 * order. `storyExtra` below adds VIDEO lines for iterations with more room.
 */
export const story = [
    "The problem I kept running into with most garlic presses is that they usually work OK, but with a lot of caveats. They only press one clove at a time, they're hard to clean, they break after a few months, or they all give you the same fine, wet paste no matter what you're cooking.",
    'So I designed a garlic press that works exactly the way I want it to.',
];

/**
 * VIDEO, verbatim — the creator-product objection and Brian's answer to it.
 * Longer and more pointed than the email; use where the layout has room.
 */
export const storyExtra = [
    'A lot of the creator products that are on the market are just pre-existing products that have a logo slapped on them and there has been no development and the products kind of suck. This is not that.',
    'I spent the last 2 years designing and developing this thing from scratch so that I could make the best garlic press on the market.',
];

/**
 * Verbatim lines from the launch video transcript
 * (.context/fancy-dinner-clip.en.vtt). Not paraphrased — if a line needs
 * shortening for a layout, that is a copy decision for the client, not a
 * silent edit here.
 */
export const quotes = [
    {
        text: "It honestly feels like that wrench that's been in your grandpa's toolbox since like 1955.",
        attribution: 'Chef Brian Lagerstrom',
    },
    {
        text: "It's actually my goal for this garlic press to last your entire life. Like, this thing should be present at your funeral.",
        attribution: 'Chef Brian Lagerstrom',
    },
    {
        text: 'A nice garlic press can turn that four minutes of garlic drudgery into 10 seconds of garlic ecstasy.',
        attribution: 'Chef Brian Lagerstrom',
    },
];

/**
 * Values are facts from EMAIL/VIDEO. The short labels are descriptive, not
 * quoted — there is no source line that reads "years in development".
 */
export const stats = [
    { value: '2', label: 'years in development' },
    { value: '4', label: 'cloves per press' },
    { value: '2', label: 'interchangeable baskets' },
    { value: '0', label: 'plastic parts' },
];

/**
 * Answers the objection upstream of every feature on the page: why own a garlic
 * press at all.
 *
 * EVERY string here is verbatim from the launch video transcript
 * (.context/fancy-dinner-clip.en.vtt). Nothing is paraphrased or written for the
 * page. The chef framing is carried by the attribution — `product.designer` is
 * "Chef Brian Lagerstrom" — rather than by any claim about whose four minutes it
 * is, because the transcript does not say.
 *
 * `seconds` drives the proportional bars; render to scale, never eyeballed.
 */
export const whyAPress = {
    /** The reader's thought, as Brian voices it. */
    objection:
        "A garlic press seems like a pretty stupid single-use tool that's just going to waste space and waste my money.",
    concession: "I could see why you'd think that",
    frequency: 'At home, I use a garlic press like four to six times per week.',
    reason: 'Mainly because I like garlic. I think it should go in most dishes.',
    /** Verbatim, profanity included. Trimming it would be an edit, so it is left as-is. */
    problem:
        "And chopping it with a knife sucks ass. It gets sticky. It takes a long time and it's just overall not fun.",
    payoff:
        'A nice garlic press can turn that four minutes of garlic drudgery into 10 seconds of garlic ecstasy.',
    knife: { value: '4 min', seconds: 240, label: 'garlic drudgery' },
    press: { value: '10 sec', seconds: 10, label: 'garlic ecstasy' },
    attribution: 'Chef Brian Lagerstrom',
};

/**
 * Baskets keep their still photography on purpose — these show the *output*
 * texture, which a short loop of the basket itself would not communicate.
 */
export const baskets = [
    {
        index: '01',
        name: 'Chopped Garlic Basket',
        description: 'For sautéing, wok cooking, and higher-heat dishes.',
        short: 'Sauté, wok, high heat',
        image: '/images/basket-chopped.jpg',
        alt: 'Coarsely chopped garlic in a small ceramic bowl',
    },
    {
        index: '02',
        name: 'Minced Garlic Basket',
        description: 'For sauces, braises, vinaigrettes, and raw applications.',
        short: 'Sauces, braises, raw',
        image: '/images/basket-minced.jpg',
        alt: 'Finely minced garlic in a small ceramic bowl',
    },
];

/**
 * `name` is EMAIL verbatim (the exact heading Brian wrote), `description` is a
 * VIDEO fragment carrying the fact the email omits, and `detail` is the full
 * VIDEO sentence for iterations with room. The email's own captions were
 * written to sit under a picture — "no plastic", "!!" — so they survive as
 * `short` for tight slots but do not carry a section on their own.
 */
export const features = [
    {
        index: '01',
        name: 'The baskets are BIG',
        /** VIDEO fragment: "…you can press up to four cloves at once or one very large garlic clove that hasn't been peeled." */
        description: "Press up to four cloves at once, or one very large clove that hasn't been peeled.",
        detail: "It has a basket that is about two times as large as any other garlic press that I've seen. And that means that you can press up to four cloves at once or one very large garlic clove that hasn't been peeled.",
        /** EMAIL caption. */
        short: 'so you can press multiple cloves at once',
        image: '/images/posters/06-pressing-closeup.jpg',
        video: '/video/06-pressing-closeup.mp4',
        videoWebm: '/video/06-pressing-closeup.webm',
        alt: 'Garlic extruding through the basket perforations as the press closes',
    },
    {
        index: '02',
        name: 'The baskets are also removable',
        /** VIDEO fragment: "…that means that the entire thing is super easy to wash." */
        description: 'The entire thing is super easy to wash.',
        detail: 'Since these baskets are removable, that means that the entire thing is super easy to wash.',
        /** EMAIL caption. */
        short: 'for easy cleaning',
        image: '/images/posters/17-basket-removed.jpg',
        video: '/video/17-basket-removed.mp4',
        videoWebm: '/video/17-basket-removed.webm',
        alt: 'The basket lifted clear of the press body, both held in hand',
    },
    {
        index: '03',
        name: "It's 100% stainless steel",
        /** VIDEO fragment. Keeps Brian's own hedge — do not harden into an absolute. */
        description:
            'As far as I know, there are no other garlic presses on the market that have opted to go 100% stainless.',
        detail: 'As far as I know, there are no other garlic presses on the market that have opted to go 100% stainless.',
        /** EMAIL caption. */
        short: 'no plastic',
        image: '/images/posters/02-branding-closeup.jpg',
        video: '/video/02-branding-closeup.mp4',
        videoWebm: '/video/02-branding-closeup.webm',
        alt: 'The Lagerstrom name etched into the brushed stainless handle',
    },
    {
        index: '04',
        /** EMAIL: "and it's dishwasher safe" — leading conjunction dropped for a standalone heading. */
        name: "It's dishwasher safe",
        /** VIDEO fragment: "And since it's stainless steel, it is dishwasher safe." */
        description: "Since it's stainless steel, it is dishwasher safe.",
        detail: "And since it's stainless steel, it is dishwasher safe.",
        /** EMAIL caption. */
        short: '!!',
        image: '/images/posters/13-dishwasher.jpg',
        video: '/video/13-dishwasher.mp4',
        videoWebm: '/video/13-dishwasher.webm',
        alt: 'The press being set into a dishwasher rack',
    },
];

export const specs = [
    { term: 'Material', detail: '100% stainless steel, no plastic components' },
    { term: 'Included', detail: 'Press, chopped garlic basket, minced garlic basket' },
    { term: 'Capacity', detail: 'Up to four cloves per press, peeled or unpeeled' },
    { term: 'Cleaning', detail: 'Removable baskets, dishwasher safe' },
    { term: 'Designed by', detail: 'Chef Brian Lagerstrom, Saint Louis, MO' },
    { term: 'Shipping', detail: 'United States only at launch' },
    { term: 'Price', detail: '$49.99' },
];

/**
 * Stills that never become video. The product shot stays a still because
 * several iterations knock its white background out with `mix-blend-multiply`
 * or invert it onto navy, which needs a clean seamless background.
 */
export const images = {
    mark: '/images/mark.png',
    product: '/images/press-product.jpg',
};

/**
 * Media slots awaiting b-roll. Each keeps its current still until a `video`
 * path is added; nothing else in the codebase needs to change.
 *
 * Slot 00 (`product`) stays a still on purpose — v1/v3/v4/v5 knock its white
 * background out with `mix-blend-multiply` and v6 inverts it onto navy, which
 * only works on a clean seamless background.
 */
export const media = {
    product: {
        image: '/images/press-product.jpg',
        alt: 'The Lagerstrom garlic press with both interchangeable baskets',
    },
    story: {
        image: '/images/posters/04-pressing-cloves.jpg',
        video: '/video/04-pressing-cloves.mp4',
        videoWebm: '/video/04-pressing-cloves.webm',
        alt: 'Brian Lagerstrom pressing garlic at a walnut board in his kitchen',
    },
    baskets: {
        image: '/images/posters/09-both-baskets.jpg',
        video: '/video/09-both-baskets.mp4',
        videoWebm: '/video/09-both-baskets.webm',
        alt: 'Both baskets held up side by side, coarse and fine perforations visible',
    },
    capacity: {
        image: '/images/posters/06-pressing-closeup.jpg',
        video: '/video/06-pressing-closeup.mp4',
        videoWebm: '/video/06-pressing-closeup.webm',
        alt: 'Garlic extruding through the basket perforations as the press closes',
    },
    removable: {
        image: '/images/posters/17-basket-removed.jpg',
        video: '/video/17-basket-removed.mp4',
        videoWebm: '/video/17-basket-removed.webm',
        alt: 'The basket lifted clear of the press body, both held in hand',
    },
    steel: {
        image: '/images/posters/02-branding-closeup.jpg',
        video: '/video/02-branding-closeup.mp4',
        videoWebm: '/video/02-branding-closeup.webm',
        alt: 'The Lagerstrom name etched into the brushed stainless handle',
    },
    cleaning: {
        image: '/images/posters/12-basket-scrubbing.jpg',
        video: '/video/12-basket-scrubbing.mp4',
        videoWebm: '/video/12-basket-scrubbing.webm',
        alt: 'A basket being scrubbed clean under running water',
    },
    dishwasher: {
        image: '/images/posters/13-dishwasher.jpg',
        video: '/video/13-dishwasher.mp4',
        videoWebm: '/video/13-dishwasher.webm',
        alt: 'The press being set into a dishwasher rack',
    },
    context: {
        image: '/images/posters/15-midzoom-in-hands.jpg',
        video: '/video/15-midzoom-in-hands.mp4',
        videoWebm: '/video/15-midzoom-in-hands.webm',
        alt: 'The press held in both hands in a home kitchen',
    },
    /** Pairs with the grandpa's-wrench quote — the clip is about heft. */
    heft: {
        image: '/images/posters/08-lift-and-palm-slap.jpg',
        video: '/video/08-lift-and-palm-slap.mp4',
        videoWebm: '/video/08-lift-and-palm-slap.webm',
        alt: 'The press lifted and set down into an open palm, showing its weight',
    },
    hinges: {
        image: '/images/posters/14-hinges.jpg',
        video: '/video/14-hinges.mp4',
        videoWebm: '/video/14-hinges.webm',
        alt: 'The riveted pivot and hinge worked open and closed by hand',
    },
} satisfies Record<string, MediaAsset>;

export const social = [
    {
        name: 'YouTube',
        href: 'https://www.youtube.com/@BrianLagerstrom',
        path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    },
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/brian_lagerstrom/',
        path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z',
    },
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/brianlagerstrom',
        path: 'M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.6 4.5-4.6 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z',
    },
];

export const iterations = [
    {
        slug: 'v1',
        number: '01',
        era: '1920s–30s',
        title: 'Bauhaus',
        blurb: 'Geometric modernism. The grid drawn on screen as ornament.',
        type: 'Jost + Space Mono',
    },
    {
        slug: 'v2',
        number: '02',
        era: '1950s',
        title: 'Catalog',
        blurb: 'American housewares mail-order. Price-forward, boxed, flat.',
        type: 'Libre Franklin + Roboto Slab',
    },
    {
        slug: 'v3',
        number: '03',
        era: '1960s–70s',
        title: 'Braun',
        blurb: 'Swiss objective functionalism. Label rail, hairline rules.',
        type: 'Jost + Archivo',
    },
    {
        slug: 'v4',
        number: '04',
        era: '1980s–90s',
        title: 'Muji',
        blurb: 'Japanese catalogue minimal. One weight, staggered grid.',
        type: 'Hanken Grotesk',
    },
    {
        slug: 'v5',
        number: '05',
        era: '2010s–20s',
        title: 'Editorial',
        blurb: 'Warm industrial DTC. The category default, as control.',
        type: 'Work Sans + Fraunces',
    },
    {
        slug: 'v6',
        number: '06',
        era: '2030s',
        title: 'Instrument',
        blurb: 'Spec-sheet futurism. Part numbers, units, raw material.',
        type: 'Geist + Geist Mono',
    },
];

/**
 * Audit trail. Every user-facing string that has NO equivalent in the launch
 * email or the video transcript — i.e. wording invented to fill a layout slot.
 * These need client copy before anything ships. Everything not listed here is
 * verbatim from one of the two sources, or is a plain fact (price, SKU, address).
 */
export const unsourcedCopy = [
    { path: 'headlines.storyEyebrow', text: 'From the kitchen of Brian Lagerstrom' },
    { path: 'headlines.basketsEyebrow', text: 'Two baskets, one press' },
    { path: 'headlines.featuresEyebrow', text: 'Built for everyday use' },
    { path: 'headlines.ctaEyebrow', text: 'Launch offer' },
    { path: 'stats[].label', text: 'years in development / cloves per press / interchangeable baskets / plastic parts' },
    { path: 'specs[].term', text: 'Material / Included / Capacity / Cleaning / Designed by / Shipping / Price' },
    { path: 'media[].alt', text: 'All image and video alt text (descriptive, written for accessibility)' },
    { path: 'v6 engineering figures', text: 'components/v6/data.ts — ~25 invented dimensional and mechanical specs' },
    { path: 'v3/pull-quote.tsx', text: 'Section title "The weight is the point" — visible, invented' },
    { path: 'v6/field-note.tsx', text: 'Section title "Recorded in use" + kicker "field note 01" — visible, invented' },
    {
        path: 'sr-only headings',
        text: 'v1/v2/v5 quote sections carry invented screen-reader-only <h2> text. Accessibility scaffolding rather than page copy, same category as alt text.',
    },
];
