/**
 * Navigation pictograms. Solid navy geometry drawn on a fixed 40 × 56 grid and
 * rendered at exactly that size — these carry the header instead of borders or
 * backgrounds, so they are built here rather than pulled from an icon set.
 *
 * The perforation dots in the basket mark are knocked out in the header's own
 * surface colour; these marks are only ever used on `sage-50`.
 */

const markClass = 'h-14 w-10 shrink-0 fill-navy-900';

/** Lever, stem, chamber, spout. */
export function PressMark() {
    return (
        <svg viewBox="0 0 40 56" aria-hidden="true" className={markClass}>
            <rect x="2" y="2" width="34" height="7" />
            <rect x="16" y="9" width="7" height="13" />
            <rect x="9" y="22" width="22" height="24" />
            <rect x="15" y="46" width="10" height="8" />
        </svg>
    );
}

/** Two perforated cylinders at different heights. */
export function BasketsMark() {
    return (
        <svg viewBox="0 0 40 56" aria-hidden="true" className={markClass}>
            <rect x="1" y="16" width="16" height="38" />
            <rect x="23" y="6" width="16" height="48" />
            <g className="fill-sage-50">
                <rect x="4" y="21" width="3" height="3" />
                <rect x="11" y="21" width="3" height="3" />
                <rect x="4" y="28" width="3" height="3" />
                <rect x="11" y="28" width="3" height="3" />
                <rect x="26" y="11" width="2" height="2" />
                <rect x="31" y="11" width="2" height="2" />
                <rect x="36" y="11" width="2" height="2" />
                <rect x="26" y="16" width="2" height="2" />
                <rect x="31" y="16" width="2" height="2" />
                <rect x="36" y="16" width="2" height="2" />
                <rect x="26" y="21" width="2" height="2" />
                <rect x="31" y="21" width="2" height="2" />
                <rect x="36" y="21" width="2" height="2" />
            </g>
        </svg>
    );
}

/** A stack of data rules at descending measures. */
export function SpecMark() {
    return (
        <svg viewBox="0 0 40 56" aria-hidden="true" className={markClass}>
            <rect x="0" y="6" width="40" height="7" />
            <rect x="0" y="19" width="27" height="7" />
            <rect x="0" y="32" width="34" height="7" />
            <rect x="0" y="45" width="18" height="7" />
        </svg>
    );
}

/** Carton and lid. */
export function BuyMark() {
    return (
        <svg viewBox="0 0 40 56" aria-hidden="true" className={markClass}>
            <rect x="6" y="6" width="28" height="9" />
            <rect x="2" y="19" width="36" height="31" />
            <rect x="15" y="19" width="10" height="12" className="fill-sage-50" />
        </svg>
    );
}
