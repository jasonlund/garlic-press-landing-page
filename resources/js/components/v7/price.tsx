import { wishbook } from '@/content/concepts';
import { product } from '@/content/press';

interface PriceProps {
    /** `display` is the hero figure; `medium` repeats it in the order block. */
    size?: 'display' | 'medium';
    className?: string;
}

/**
 * The price, set the way a wishbook set it: dollars enormous, the cents small
 * and raised, the sign smaller still. Bigger than the product name on purpose.
 */
const sizes = {
    display: {
        sign: 'text-3xl sm:text-4xl',
        dollars: 'text-7xl sm:text-8xl',
        cents: 'text-3xl sm:text-4xl',
    },
    medium: {
        sign: 'text-xl',
        dollars: 'text-5xl sm:text-6xl',
        cents: 'text-xl sm:text-2xl',
    },
};

export function Price({ size = 'display', className = '' }: PriceProps) {
    const scale = sizes[size];

    return (
        <div className={`flex items-start font-black tracking-tight tabular-nums ${className}`}>
            <span className="sr-only">{product.price}</span>
            <div aria-hidden="true" className={scale.sign}>
                $
            </div>
            <div aria-hidden="true" className={scale.dollars}>
                {wishbook.price}
            </div>
            <div aria-hidden="true" className={scale.cents}>
                {wishbook.cents}
            </div>
        </div>
    );
}
