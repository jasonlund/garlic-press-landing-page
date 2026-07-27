import { Link } from '@inertiajs/react';

/**
 * A chooser card for one design direction.
 *
 * The index used to set all nine cards in the page's own face, which flattened
 * the one thing the page exists to compare. Each card now renders in its own
 * iteration's type, so the grid reads as nine specimens rather than nine
 * paragraphs about type.
 *
 * The brand palette is fixed (see `app.css`) — only type and layout vary. That
 * holds here too: no card invents a hue. The three concept cards use the paper
 * and ink stocks `app.css` already provisions for them, and everything else
 * sits on sage with navy ink.
 *
 * The card is a single link. The "View" control is a `<span>` styled as a
 * button, not a nested `<button>`/`<a>` — nesting interactive elements is
 * invalid and breaks keyboard order. It reacts to `group-hover` and
 * `group-focus-visible` so it lights up for pointer and keyboard alike, and is
 * `aria-hidden` because it only restates the link a screen reader has already
 * announced.
 */

export type IterationSummary = {
    slug: string;
    number: string;
    era: string;
    title: string;
    blurb: string;
    type: string;
};

type CardStyle = {
    /** Frame and stock. Also sets ink color for the paper-stock concepts. */
    card: string;
    number: string;
    era: string;
    title: string;
    blurb: string;
    meta: string;
    /** The button. Era vernacular: box, fill, rule, or nothing. */
    cta: string;
};

const styles: Record<string, CardStyle> = {
    /* 01 · Bauhaus — geometric, mono captions, a heavy rule for the drawn grid. */
    v1: {
        card: 'border-t-4 border-navy-900 bg-sage-50 p-6 hover:bg-white',
        number: 'font-bauhaus-mono text-sm text-navy-600 tabular-nums',
        era: 'font-bauhaus-mono text-[0.6875rem] tracking-[0.2em] uppercase text-navy-900/45',
        title: 'mt-5 font-bauhaus text-2xl font-medium tracking-tight',
        blurb: 'mt-2 font-bauhaus text-base/7 text-pretty text-navy-900/70',
        meta: 'mt-4 font-bauhaus-mono text-[0.6875rem] tracking-[0.15em] uppercase text-navy-900/45',
        cta: 'border border-navy-900 px-4 py-2 font-bauhaus-mono text-[0.6875rem] tracking-[0.2em] uppercase group-hover:bg-navy-900 group-hover:text-sage-50 group-focus-visible:bg-navy-900 group-focus-visible:text-sage-50',
    },

    /* 02 · Catalog — boxed, slab, a filled order block. */
    v2: {
        card: 'border border-navy-900/25 bg-white p-6 hover:border-navy-900',
        number: 'font-catalog-slab text-sm font-bold text-navy-700 tabular-nums',
        era: 'font-catalog text-[0.6875rem] font-semibold tracking-wide uppercase text-navy-900/45',
        title: 'mt-5 font-catalog-slab text-2xl font-bold tracking-tight',
        blurb: 'mt-2 font-catalog text-base/7 text-pretty text-navy-900/70',
        meta: 'mt-4 font-catalog text-[0.6875rem] font-semibold tracking-wide uppercase text-navy-900/45',
        cta: 'bg-navy-900 px-4 py-2 font-catalog text-[0.6875rem] font-bold tracking-wide uppercase text-white group-hover:bg-navy-600 group-focus-visible:bg-navy-600',
    },

    /* 03 · Braun — hairline rule, no box anywhere, the label rail as underline. */
    v3: {
        card: 'border-t border-navy-900/25 p-6 hover:border-navy-900',
        number: 'font-swiss text-xs font-semibold tracking-[0.1em] text-navy-600 tabular-nums',
        era: 'font-swiss text-[0.6875rem] tracking-[0.1em] text-navy-900/45',
        title: 'mt-5 font-swiss-display text-2xl font-medium tracking-tight',
        blurb: 'mt-2 font-swiss text-base/7 text-pretty text-navy-900/70',
        meta: 'mt-4 font-swiss text-[0.6875rem] tracking-[0.1em] text-navy-900/45',
        cta: 'border-b border-navy-900 pb-1 font-swiss text-[0.6875rem] tracking-[0.25em] uppercase group-hover:border-navy-600 group-hover:text-navy-600 group-focus-visible:border-navy-600 group-focus-visible:text-navy-600',
    },

    /* 04 · Muji — one weight, no frame, the quietest control on the page. */
    v4: {
        card: 'bg-sage-50/70 p-6 hover:bg-sage-50',
        number: 'font-japan text-sm font-light text-navy-900/50 tabular-nums',
        era: 'font-japan text-[0.6875rem] font-light text-navy-900/40',
        title: 'mt-5 font-japan text-2xl font-normal tracking-tight',
        blurb: 'mt-2 font-japan text-base/7 font-light text-pretty text-navy-900/70',
        meta: 'mt-4 font-japan text-[0.6875rem] font-light text-navy-900/40',
        cta: 'border border-navy-900/25 px-4 py-2 font-japan text-sm font-light group-hover:border-navy-900/60 group-focus-visible:border-navy-900/60',
    },

    /* 05 · Editorial — the only rounded card, the only pill. The category default. */
    v5: {
        card: 'rounded-2xl border border-navy-900/10 bg-white p-6 hover:border-navy-900/30',
        number: 'font-dtc text-sm font-medium text-navy-600 tabular-nums',
        era: 'font-dtc text-[0.6875rem] text-navy-900/45',
        title: 'mt-5 font-dtc-display text-2xl font-semibold tracking-tight',
        blurb: 'mt-2 font-dtc text-base/7 text-pretty text-navy-900/70',
        meta: 'mt-4 font-dtc text-[0.6875rem] text-navy-900/45',
        cta: 'rounded-full bg-navy-900 px-5 py-2.5 font-dtc text-sm font-medium text-white group-hover:bg-navy-700 group-focus-visible:bg-navy-700',
    },

    /* 06 · Instrument — mono captions, thin frame, a control that reads as a field. */
    v6: {
        card: 'border border-navy-900/20 bg-sage-50 p-6 hover:border-navy-500',
        number: 'font-instrument-mono text-xs text-navy-600 tabular-nums',
        era: 'font-instrument-mono text-[0.6875rem] tracking-wide uppercase text-navy-900/45',
        title: 'mt-5 font-instrument text-2xl font-medium tracking-tight',
        blurb: 'mt-2 font-instrument text-base/7 font-light text-pretty text-navy-900/70',
        meta: 'mt-4 font-instrument-mono text-[0.6875rem] text-navy-900/45',
        cta: 'border border-navy-900/40 px-3 py-2 font-instrument-mono text-[0.6875rem] tracking-wide uppercase group-hover:bg-navy-900 group-hover:text-sage-50 group-focus-visible:bg-navy-900 group-focus-visible:text-sage-50',
    },

    /* 07 · Wishbook — catalogue stock, condensed caps, an order box. */
    v7: {
        card: 'border border-ink/25 bg-paper-100 p-6 text-ink hover:border-ink',
        number: 'font-wishbook-condensed text-sm font-semibold text-ink/70 tabular-nums',
        era: 'font-wishbook-condensed text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-ink/55',
        title: 'mt-5 font-wishbook text-2xl font-bold tracking-tight uppercase',
        blurb: 'mt-2 font-wishbook-condensed text-base/6 text-pretty text-ink/75',
        meta: 'mt-4 font-wishbook-condensed text-[0.6875rem] tracking-[0.12em] uppercase text-ink/55',
        cta: 'border border-ink px-4 py-1.5 font-wishbook-condensed text-sm font-semibold tracking-[0.12em] uppercase group-hover:bg-ink group-hover:text-paper-100 group-focus-visible:bg-ink group-focus-visible:text-paper-100',
    },

    /* 08 · Infomercial — newsprint, heavy rule, the loudest control of the nine. */
    v8: {
        card: 'border-2 border-ink bg-newsprint p-6 text-ink hover:bg-white',
        number: 'font-infomercial text-sm text-ink/70 tabular-nums',
        era: 'font-infomercial-body text-[0.6875rem] font-semibold tracking-wide uppercase text-ink/55',
        title: 'mt-5 font-infomercial text-3xl/8 tracking-tight uppercase',
        blurb: 'mt-2 font-infomercial-body text-base/6 font-medium text-pretty text-ink/75',
        meta: 'mt-4 font-infomercial-body text-[0.6875rem] font-semibold tracking-wide uppercase text-ink/55',
        cta: 'bg-ink px-5 py-2.5 font-infomercial text-sm tracking-wide uppercase text-paper-50 group-hover:bg-navy-900 group-focus-visible:bg-navy-900',
    },

    /* 09 · Frontier — handbill stock, double rule on the frame and on the control. */
    v9: {
        card: 'border-4 border-double border-ink bg-paper-50 p-6 text-ink hover:bg-paper-100',
        number: 'font-frontier-text text-sm text-ink/70 tabular-nums',
        era: 'font-frontier-text text-[0.6875rem] tracking-[0.12em] uppercase text-ink/60',
        title: 'mt-5 font-frontier text-xl/7 tracking-tight uppercase',
        blurb: 'mt-2 font-frontier-text text-base/6 text-pretty text-ink/75',
        meta: 'mt-4 font-frontier-text text-[0.6875rem] tracking-[0.12em] uppercase text-ink/60',
        cta: 'border-4 border-double border-ink px-4 py-2 font-frontier text-[0.6875rem] tracking-wide uppercase group-hover:bg-ink group-hover:text-paper-50 group-focus-visible:bg-ink group-focus-visible:text-paper-50',
    },
};

/** Drawn rather than typed — none of the nine display faces carries an arrow. */
function Arrow() {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
        >
            <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="square" />
        </svg>
    );
}

export default function IterationCard({
    iteration,
    level = 'h2',
}: {
    iteration: IterationSummary;
    /** The concepts grid sits under its own h2, so its cards step down to h3. */
    level?: 'h2' | 'h3';
}) {
    const style = styles[iteration.slug];
    const Heading = level;

    return (
        <li className="flex">
            <Link
                href={`/${iteration.slug}`}
                className={`group flex w-full flex-col transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-500 ${style.card}`}
            >
                <div className="flex items-baseline justify-between gap-4">
                    <span className={style.number}>{iteration.number}</span>
                    <span className={style.era}>{iteration.era}</span>
                </div>

                <Heading className={style.title}>{iteration.title}</Heading>

                <p className={style.blurb}>{iteration.blurb}</p>

                <p className={style.meta}>{iteration.type}</p>

                <span className="mt-auto block pt-6">
                    <span
                        aria-hidden="true"
                        className={`inline-flex items-center gap-2 transition-colors ${style.cta}`}
                    >
                        View {iteration.title}
                        <Arrow />
                    </span>
                </span>
            </Link>
        </li>
    );
}
