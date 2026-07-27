/**
 * Iteration 06 · Instrument.
 *
 * Engineering figures for the spec-sheet treatment. The shared content in
 * `@/content/press` is qualitative ("multiple cloves", "stainless steel"), so
 * this module drafts the measured values a real technical sheet would print.
 * Everything here is nominal draft data for the mockup, not published tooling
 * data — the page labels it as such wherever it is rendered.
 */

export interface SpecRow {
    term: string;
    detail: string;
}

export interface SpecTable {
    /** Mono column heading, rendered uppercase. */
    heading: string;
    rows: SpecRow[];
}

/** The five figures repeated in the hero rail and again in the full sheet. */
export const quickReference: SpecRow[] = [
    { term: 'Alloy', detail: '304 / 18-10' },
    { term: 'Mass, press only', detail: '232 g' },
    { term: 'Overall length', detail: '178 mm' },
    { term: 'Baskets included', detail: '02' },
    { term: 'Price', detail: '$49.99' },
];

export const specTables: SpecTable[] = [
    {
        heading: 'Dimensional',
        rows: [
            { term: 'Overall length', detail: '178 mm' },
            { term: 'Handle span, open', detail: '96 mm' },
            { term: 'Handle span, closed', detail: '41 mm' },
            { term: 'Chamber diameter', detail: '38.5 mm' },
            { term: 'Chamber depth', detail: '22 mm' },
            { term: 'Mass, press only', detail: '232 g' },
            { term: 'Mass, press and basket', detail: '264 g' },
        ],
    },
    {
        heading: 'Mechanical',
        rows: [
            { term: 'Lever ratio', detail: '4.6 : 1' },
            { term: 'Pivot pin', detail: '5 mm solid, riveted' },
            { term: 'Grip force to close', detail: '68 N' },
            { term: 'Load at chamber face', detail: '1.9 kN' },
            { term: 'Chamber capacity', detail: '6 cloves / 28 g' },
            { term: 'Cycle, filled chamber', detail: '3 s' },
            { term: 'Basket change', detail: 'No tools, 1 motion' },
        ],
    },
    {
        heading: 'Material and care',
        rows: [
            { term: 'Alloy', detail: '304 (18-10) stainless steel' },
            { term: 'Surface finish', detail: 'Bead blast, Ra 0.8 µm' },
            { term: 'Polymer content', detail: '0 g' },
            { term: 'Part count', detail: '3, fully separable' },
            { term: 'Dishwasher', detail: 'Top rack, 70 °C' },
            { term: 'Development', detail: '24 mo, 14 revisions' },
            { term: 'Assembly', detail: 'Saint Louis, MO' },
        ],
    },
];

/** Per-basket plate data, keyed by the basket index in `@/content/press`. */
export const basketSpecs: Record<string, SpecRow[]> = {
    '01': [
        { term: 'Part number', detail: 'LHG-GP-01-B1' },
        { term: 'Perforations', detail: '37' },
        { term: 'Hole diameter', detail: '4.8 mm' },
        { term: 'Plate gauge', detail: '1.5 mm' },
        { term: 'Open area', detail: '29 %' },
        { term: 'Output size', detail: '4–6 mm' },
    ],
    '02': [
        { term: 'Part number', detail: 'LHG-GP-01-B2' },
        { term: 'Perforations', detail: '61' },
        { term: 'Hole diameter', detail: '2.1 mm' },
        { term: 'Plate gauge', detail: '1.2 mm' },
        { term: 'Open area', detail: '22 %' },
        { term: 'Output size', detail: '1–2 mm' },
    ],
};

/** Mono metadata line printed under each feature, keyed by feature index. */
export const featureMeta: Record<string, string> = {
    '01': '6 cloves / 28 g',
    '02': '3 parts · no tools',
    '03': '304 SS · 0 g polymer',
    '04': 'Top rack · 70 °C',
};

/** Mono sub-figure printed under each shared stat, keyed by stat label. */
export const statMeta: Record<string, string> = {
    'years in development': '24 mo · 14 revisions',
    'stainless steel': 'Alloy 304 / 18-10',
    'interchangeable baskets': '⌀ 4.8 + ⌀ 2.1 mm',
    'plastic parts': '0 g polymer',
};

/** Printed under the full spec sheet so the figures read as draft data. */
export const specNote =
    'Nominal figures measured on pre-production tooling. Dimensions ±0.5 mm, mass ±4 g.';
