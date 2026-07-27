import type { ReactNode } from 'react';

type CatalogButtonVariant = 'primary' | 'secondary';
type CatalogButtonSize = 'default' | 'compact';

interface CatalogButtonProps {
    href: string;
    children: ReactNode;
    variant?: CatalogButtonVariant;
    size?: CatalogButtonSize;
    /** Layout utilities only — spacing from surrounding content. */
    className?: string;
}

const variants: Record<CatalogButtonVariant, string> = {
    primary: 'border-navy-900 bg-navy-900 text-white hover:bg-navy-800',
    secondary: 'border-navy-900 text-navy-900 hover:bg-navy-900/5',
};

const sizes: Record<CatalogButtonSize, string> = {
    default: 'h-14 w-50 justify-between py-4 pr-4 pl-5 text-base/6',
    compact: 'h-11 gap-4 py-2 pr-3 pl-4 text-base/5 sm:h-10 sm:text-sm/5',
};

/**
 * A hard rectangle with a trailing arrow glyph, sized like a coupon block.
 * Zero radius, matching the rest of the page.
 */
export function CatalogButton({
    href,
    children,
    variant = 'primary',
    size = 'default',
    className = '',
}: CatalogButtonProps) {
    return (
        <a
            href={href}
            className={`inline-flex items-center border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 ${sizes[size]} ${variants[variant]} ${className}`}
        >
            {children}
            <span aria-hidden="true">&rarr;</span>
        </a>
    );
}
