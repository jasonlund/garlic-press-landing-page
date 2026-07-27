import { images, product } from '@/content/press';

interface WordmarkProps {
    /** Height utilities for the mark; the type sits alongside it. */
    markClassName?: string;
}

/** The house lockup, set in the utility mono rather than the display sans. */
export function Wordmark({ markClassName = 'h-7' }: WordmarkProps) {
    return (
        <span className="flex items-center gap-3">
            <img src={images.mark} alt="" className={`w-auto shrink-0 ${markClassName}`} />
            <span className="max-w-[11ch] font-bauhaus-mono text-sm/4 tracking-wide uppercase sm:max-w-none">
                {product.brand}
            </span>
        </span>
    );
}
