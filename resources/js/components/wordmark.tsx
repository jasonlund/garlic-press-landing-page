interface WordmarkProps {
    /** Renders the mark and type in white for use on navy surfaces. */
    inverted?: boolean;
    /** Height utilities for the mark; the type scales alongside it. */
    markClassName?: string;
}

/**
 * The Lagerstrom Home Goods lockup: the negative-space mark alongside the
 * wide-tracked, two-line uppercase wordmark used across the brand's sites.
 */
export function Wordmark({ inverted = false, markClassName = 'h-9 sm:h-8' }: WordmarkProps) {
    return (
        <span className="flex items-center gap-3">
            <img
                src="/images/mark.png"
                alt=""
                className={`w-auto shrink-0 ${markClassName} ${inverted ? 'brightness-0 invert' : ''}`}
            />
            <span
                className={`text-[0.8125rem]/4 font-medium tracking-[0.18em] uppercase ${
                    inverted ? 'text-white' : 'text-navy-900'
                }`}
            >
                Lagerstrom
                <br />
                Home Goods
            </span>
        </span>
    );
}
