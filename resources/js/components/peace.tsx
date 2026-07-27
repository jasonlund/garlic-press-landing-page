/**
 * Nine peace signs, one per iteration, each drawn in that era's own convention
 * for illustrating a hand.
 *
 * These are hand-authored rather than pulled from an icon set: no icon library
 * ships a V-sign, and these are illustrations rather than UI icons — the same
 * exception already taken for the social brand marks and v6's nav pictograms.
 *
 * All nine share a 64×64 box and inherit `currentColor`, so an iteration sets
 * size and colour with utilities and nothing needs to know about the internals.
 * Every one is `aria-hidden`; the adjacent greeting text carries the meaning.
 */

interface PeaceProps {
    className?: string;
}

const box = 'shrink-0';

/**
 * 01 · Bauhaus — assembled from primitives only. A circle, two rotated bars and
 * a quarter-round cuff, in the same flat two-tone vocabulary as the page's
 * existing quarter-circles and triangles. No outline, no modelling.
 */
export function PeaceBauhaus({ className = '' }: PeaceProps) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={`${box} ${className}`}>
            {/* Cuff and thumb sit behind the palm so the shapes read as assembled, not scattered. */}
            <rect x="24" y="44" width="20" height="18" className="opacity-40" />
            <path d="M26 34a11 11 0 1 0 0 22z" className="opacity-40" />
            <rect x="23" y="6" width="9" height="32" transform="rotate(-15 27.5 22)" />
            <rect x="35" y="6" width="9" height="32" transform="rotate(15 39.5 22)" />
            <circle cx="34" cy="40" r="14" />
        </svg>
    );
}

/**
 * 02 · 1950s catalogue — a mid-century spot illustration. One uniform ink
 * weight, no fill, gently idealised, the way a housewares catalogue drew a
 * helping hand beside a product cell.
 */
export function PeaceCatalog({ className = '' }: PeaceProps) {
    return (
        <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${box} stroke-current ${className}`}
        >
            <path d="M25 31 21 12a3.5 3.5 0 0 1 6.8-1.6L32 27" />
            <path d="M39 31 43 12a3.5 3.5 0 0 0-6.8-1.6L32 27" />
            <path d="M24 30h16a9 9 0 0 1 9 9v4a13 13 0 0 1-13 13h-6a13 13 0 0 1-13-13v-9a6 6 0 0 1 6-6z" />
            <path d="M18 38c-5.5 1.5-7.5 7.5-4.5 11.5 2 2.5 4.5 3.5 7.5 3" />
            <path d="M24 51h16" className="opacity-40" />
        </svg>
    );
}

/**
 * 03 · Braun / Swiss — an Aicher-style pictogram. Solid silhouette, radiused
 * terminals, drawn on a strict grid. No outline, no interior detail, nothing
 * that could be called decoration.
 */
export function PeaceBraun({ className = '' }: PeaceProps) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={`${box} fill-current ${className}`}>
            <path d="M23.6 8.6a4 4 0 0 1 7.8-1.7l4.2 19.3 4.2-19.3a4 4 0 0 1 7.8 1.7L43.2 30H41a8 8 0 0 1 8 8v5a15 15 0 0 1-15 15h-5a15 15 0 0 1-15-15V36a6 6 0 0 1 6-6h5.4z" />
        </svg>
    );
}

/**
 * 04 · Japanese catalogue — a single hairline of constant weight, open at the
 * wrist. Drawn as though it were one uninterrupted stroke and left unfinished.
 */
export function PeaceMuji({ className = '' }: PeaceProps) {
    return (
        <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${box} stroke-current ${className}`}
        >
            <path d="M26 29 22.5 11" />
            <path d="M38 29 41.5 11" />
            <path d="M20 34a7 7 0 0 1 7-7h10a10 10 0 0 1 10 10v6a13 13 0 0 1-13 13h-4a10 10 0 0 1-10-10z" />
        </svg>
    );
}

/**
 * 05 · Editorial — the contemporary line-icon convention: even 1.75px stroke,
 * round joins, generous curves. Restrained rather than characterful.
 */
export function PeaceEditorial({ className = '' }: PeaceProps) {
    return (
        <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            fill="none"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${box} stroke-current ${className}`}
        >
            <path d="M26.5 30 22.5 11.5a3.2 3.2 0 0 1 6.3-1.4L32.5 27" />
            <path d="M37.5 30l4-18.5a3.2 3.2 0 0 0-6.3-1.4L31.5 27" />
            <path d="M24.5 29.5h13.8A9.7 9.7 0 0 1 48 39.2v4.3A13.5 13.5 0 0 1 34.5 57h-4.9A12.6 12.6 0 0 1 17 44.4v-8.6a6.3 6.3 0 0 1 6.3-6.3z" />
            <path d="M17 37c-5.5 1.5-7.5 7.5-4.5 11.5 2 2.5 4.5 4 7.5 4" />
        </svg>
    );
}

/**
 * 06 · Instrument — the hand as a drawing rather than a picture. Wireframe
 * outline, dimension lines with arrow terminals, an included-angle callout and
 * a part number, in the register of the page's other spec tables.
 */
export function PeaceInstrument({ className = '' }: PeaceProps) {
    return (
        <svg
            viewBox="0 0 96 64"
            aria-hidden="true"
            fill="none"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${box} stroke-current ${className}`}
        >
            {/* Extension and dimension lines for the included angle. */}
            <g className="opacity-40">
                <path d="M22.5 11.5 18 5M41.5 11.5 46 5" strokeDasharray="2 2" />
                <path d="M24 16a14 14 0 0 1 16 0" />
                <path d="m24 16 3-1.4M40 16l-3-1.4" />
            </g>

            {/* The hand itself, as an outline only. */}
            <path d="M26.5 30 22.5 11.5a3.2 3.2 0 0 1 6.3-1.4L32.5 27" />
            <path d="M37.5 30l4-18.5a3.2 3.2 0 0 0-6.3-1.4L31.5 27" />
            <path d="M24.5 29.5h13.8A9.7 9.7 0 0 1 48 39.2v4.3A13.5 13.5 0 0 1 34.5 57h-4.9A12.6 12.6 0 0 1 17 44.4v-8.6a6.3 6.3 0 0 1 6.3-6.3z" />

            {/* Overall-height dimension down the right-hand side. */}
            <g className="opacity-40">
                <path d="M56 8v49" />
                <path d="m53.5 10.5 2.5-2.5 2.5 2.5M53.5 54.5 56 57l2.5-2.5" />
                <path d="M48 8h10M50 57h8" strokeDasharray="2 2" />
            </g>

            <text
                x="62"
                y="27"
                className="fill-current stroke-none font-instrument-mono text-[6px]"
            >
                32°
            </text>
            <text
                x="62"
                y="39"
                className="fill-current stroke-none font-instrument-mono text-[6px] opacity-55"
            >
                LHG-
            </text>
            <text
                x="62"
                y="47"
                className="fill-current stroke-none font-instrument-mono text-[6px] opacity-55"
            >
                HAND-01
            </text>
        </svg>
    );
}

/**
 * 07 · Wishbook — catalogue clip art as it reproduced on newsprint: a coarse
 * dot screen rather than flat ink, with a hard outline holding the shape.
 */
export function PeaceWishbook({ className = '' }: PeaceProps) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={`${box} ${className}`}>
            <defs>
                <pattern id="peace-halftone" width="4" height="4" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1.15" className="fill-current" />
                    <circle cx="3" cy="3" r="0.6" className="fill-current" />
                </pattern>
            </defs>

            <g>
                <path
                    d="M23.6 8.6a4 4 0 0 1 7.8-1.7l4.2 19.3 4.2-19.3a4 4 0 0 1 7.8 1.7L43.2 30H41a8 8 0 0 1 8 8v5a15 15 0 0 1-15 15h-5a15 15 0 0 1-15-15V36a6 6 0 0 1 6-6h5.4z"
                    fill="url(#peace-halftone)"
                />
                <path
                    d="M23.6 8.6a4 4 0 0 1 7.8-1.7l4.2 19.3 4.2-19.3a4 4 0 0 1 7.8 1.7L43.2 30H41a8 8 0 0 1 8 8v5a15 15 0 0 1-15 15h-5a15 15 0 0 1-15-15V36a6 6 0 0 1 6-6h5.4z"
                    fill="none"
                    strokeWidth="2"
                    className="stroke-current"
                />
            </g>
        </svg>
    );
}

/**
 * 08 · Infomercial — filled, heavily outlined and sitting on a starburst. The
 * loudest of the nine, which is the correct amount of loud for the format.
 */
export function PeaceInfomercial({ className = '' }: PeaceProps) {
    return (
        <svg viewBox="0 0 72 72" aria-hidden="true" className={`${box} ${className}`}>
            {/* Starburst, drawn as an outline so it reads as a burst and not a smudge. */}
            <g
                className="fill-none stroke-current"
                strokeWidth="2.5"
                strokeLinejoin="round"
            >
                {/* 12-point burst on r33/r24 about (36,36) — sits inside the box with room for the stroke. */}
                <path d="M36 3 42.2 12.8 52.5 7.4 53 19 64.6 19.5 59.2 29.8 69 36 59.2 42.2 64.6 52.5 53 53 52.5 64.6 42.2 59.2 36 69 29.8 59.2 19.5 64.6 19 53 7.4 52.5 12.8 42.2 3 36 12.8 29.8 7.4 19.5 19 19 19.5 7.4 29.8 12.8Z" />
            </g>

            <g transform="translate(4 4)">
                <path
                    d="M23.6 8.6a4 4 0 0 1 7.8-1.7l4.2 19.3 4.2-19.3a4 4 0 0 1 7.8 1.7L43.2 30H41a8 8 0 0 1 8 8v5a15 15 0 0 1-15 15h-5a15 15 0 0 1-15-15V36a6 6 0 0 1 6-6h5.4z"
                    className="fill-current"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    stroke="currentColor"
                />
            </g>
        </svg>
    );
}

/**
 * 09 · Frontier — a woodcut manicule, adapted. The Victorian printer's fist was
 * cast as metal type and used to point readers at the price; this is the same
 * engraved cuff and cross-hatched modelling with two fingers raised instead of
 * one pointing.
 */
export function PeaceFrontier({ className = '' }: PeaceProps) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={`${box} ${className}`}>
            <defs>
                <clipPath id="peace-cuff">
                    <path d="M18 48h30v14H18z" />
                </clipPath>
                <clipPath id="peace-palm">
                    <path d="M24.5 29.5h13.8A9.7 9.7 0 0 1 48 39.2v4.3A13.5 13.5 0 0 1 34.5 57h-4.9A12.6 12.6 0 0 1 17 44.4v-8.6a6.3 6.3 0 0 1 6.3-6.3z" />
                </clipPath>
            </defs>

            <g
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-current"
            >
                <path d="M26.5 30 22.5 11.5a3.2 3.2 0 0 1 6.3-1.4L32.5 27" />
                <path d="M37.5 30l4-18.5a3.2 3.2 0 0 0-6.3-1.4L31.5 27" />
                <path d="M24.5 29.5h13.8A9.7 9.7 0 0 1 48 39.2v4.3A13.5 13.5 0 0 1 34.5 57h-4.9A12.6 12.6 0 0 1 17 44.4v-8.6a6.3 6.3 0 0 1 6.3-6.3z" />
                <path d="M17 37c-5.5 1.5-7.5 7.5-4.5 11.5 2 2.5 4.5 4 7.5 4" />
            </g>

            {/* Engraver's hatching, ruled close on the shaded side of the palm. */}
            <g clipPath="url(#peace-palm)" strokeWidth="1.1" className="stroke-current">
                <path d="M34 24l26 26M37.5 24l26 26M41 24l26 26M44.5 24l26 26M48 24l26 26" />
            </g>

            {/* The cuff, ruled the way a wood engraving ruled a sleeve. */}
            <g
                clipPath="url(#peace-cuff)"
                strokeWidth="1.4"
                className="stroke-current"
                fill="none"
            >
                <path d="M20 50h26M20 53.5h26M20 57h26" />
            </g>
        </svg>
    );
}
