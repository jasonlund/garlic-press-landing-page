import { Media } from '@/components/media';
import { images, product } from '@/content/press';

interface WordmarkProps {
    /** Inverted sits on the navy footer ground; the default sits on paper. */
    inverted?: boolean;
    className?: string;
}

/**
 * Catalogue masthead lockup — the etched mark beside a heavy Archivo name and a
 * letterspaced condensed descender line, the way a department store set its own
 * name at the top of a section.
 */
export function Wordmark({ inverted = false, className = '' }: WordmarkProps) {
    return (
        <div className={`flex items-center gap-3 ${inverted ? 'text-paper-50' : 'text-navy-900'} ${className}`}>
            <Media
                asset={{ image: images.mark, alt: product.brand }}
                decorative
                className={`size-7 shrink-0 object-contain ${inverted ? 'brightness-0 invert' : ''}`}
            />

            <div className="min-w-0">
                <p className="font-wishbook text-lg font-black tracking-tight uppercase sm:text-xl">Lagerstrom</p>
                <p className="font-wishbook-condensed text-base/4 font-semibold tracking-[0.28em] uppercase sm:text-sm/4">
                    Home Goods
                </p>
            </div>
        </div>
    );
}
