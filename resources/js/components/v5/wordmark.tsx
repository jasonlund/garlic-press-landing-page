import { images } from '@/content/press';

interface WordmarkProps {
    /** Renders the mark and type in white for use on the navy bands. */
    inverted?: boolean;
    /** Height utilities for the mark; the type sits beside it. */
    markClassName?: string;
}

/**
 * The Lagerstrom lockup in the editorial voice: the negative-space mark beside a
 * two-line, wide-tracked wordmark set in Work Sans.
 */
export function Wordmark({ inverted = false, markClassName = 'h-9 sm:h-8' }: WordmarkProps) {
    return (
        <span className="flex items-center gap-3">
            <img
                src={images.mark}
                alt=""
                className={`w-auto shrink-0 ${markClassName} ${inverted ? 'brightness-0 invert' : ''}`}
            />
            <span
                className={`text-[0.8125rem]/4 font-medium tracking-[0.16em] uppercase ${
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
