import type { ReactNode } from 'react';

/**
 * The two type gestures the whole iteration is built from.
 *
 * `Shout` is Anton — one weight only, so headings stay `font-normal` rather
 * than the usual `font-semibold`; asking the browser for a heavier cut would
 * synthesise a faux bold. Sizes are `clamp()` so the display type can be
 * genuinely enormous on desktop without ever overflowing a phone. Tailwind's
 * arbitrary font sizes carry no line height of their own, so each size supplies
 * the ratio the equivalent step on the type scale would have had.
 *
 * Anton is a condensed headline face, so no `tracking-tight` — it is already
 * drawn tight and negative tracking closes the counters up.
 */
const shoutSizes = {
    /** Page opener. Peaks a little above `text-8xl`. */
    hero: 'text-[clamp(2.75rem,11vw,7rem)]/[0.9]',
    /** Section headings. Peaks at `text-7xl`. */
    section: 'text-[clamp(2.25rem,7vw,4.5rem)]/[0.95]',
    /** Banners and the price. Peaks at `text-6xl`. */
    banner: 'text-[clamp(1.75rem,5vw,3.5rem)]/[0.95]',
} as const;

interface ShoutProps {
    /**
     * Heading level. The page has exactly one `h1`, in act one. `p` is for the
     * display lines that shout at heading scale without being section headings —
     * the greeting above act one, which must not outrank that `h1`.
     */
    as?: 'h1' | 'h2' | 'h3' | 'p';
    size?: keyof typeof shoutSizes;
    id?: string;
    /** Colour and width constraint, supplied per ground. */
    className?: string;
    children: ReactNode;
}

export function Shout({ as: Tag = 'h2', size = 'section', id, className = '', children }: ShoutProps) {
    return (
        <Tag id={id} className={`font-infomercial font-normal uppercase text-balance ${shoutSizes[size]} ${className}`}>
            {children}
        </Tag>
    );
}

interface ActLabelProps {
    className?: string;
    children: ReactNode;
}

/**
 * The act marker above each section heading. Set in the condensed body face,
 * uppercase and widely tracked — the format has no register below a shout.
 */
export function ActLabel({ className = '', children }: ActLabelProps) {
    return (
        <p className={`text-lg/6 font-medium tracking-[0.14em] uppercase sm:text-base/6 ${className}`}>{children}</p>
    );
}
