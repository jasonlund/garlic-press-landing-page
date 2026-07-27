interface WordmarkProps {
    /** Renders the mark and type in white for use on navy surfaces. */
    inverted?: boolean;
    /** Height utilities for the mark; the type sits beside it at a fixed size. */
    markClassName?: string;
}

/**
 * The Lagerstrom lockup rebuilt for the catalogue: the mark beside two lines of
 * wide-tracked type at the single weight this page allows.
 */
export function Wordmark({ inverted = false, markClassName = 'h-8 sm:h-7' }: WordmarkProps) {
    return (
        <span className="flex items-center gap-3">
            <img
                src="/images/mark.png"
                alt=""
                className={`w-auto shrink-0 ${markClassName} ${inverted ? 'brightness-0 invert' : ''}`}
            />
            <span
                className={`text-[0.8125rem]/4 tracking-[0.18em] uppercase ${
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
