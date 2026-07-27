import { images, product } from '@/content/press';

interface SwissWordmarkProps {
    /** Renders the mark and type in the off-white for use on navy surfaces. */
    inverted?: boolean;
}

/**
 * The house lockup set the objective way: mark at a fixed height, name in
 * uppercase Futura-alike at zero tracking. No letterspacing anywhere.
 */
export function SwissWordmark({ inverted = false }: SwissWordmarkProps) {
    return (
        <span className="flex items-center gap-3">
            <img
                src={images.mark}
                alt=""
                className={`h-7 w-auto shrink-0 ${inverted ? 'brightness-0 invert' : ''}`}
            />
            <span
                className={`font-swiss-display font-medium uppercase ${
                    inverted ? 'text-sage-50' : 'text-navy-900'
                }`}
            >
                {product.brand}
            </span>
        </span>
    );
}
