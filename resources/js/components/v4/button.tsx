import type { ReactNode } from 'react';

interface CatalogueButtonProps {
    children: ReactNode;
    /** Renders an anchor when present; otherwise a form submit button. */
    href?: string;
    className?: string;
}

/**
 * The page's only button shape: a full-width 1px rectangle, never filled and
 * never rounded. Every action on the page routes through this so the catalogue
 * keeps a single control vocabulary.
 */
export function CatalogueButton({ children, href, className = '' }: CatalogueButtonProps) {
    const classes = `block w-full rounded-none border border-navy-900 px-4 py-3 text-center text-base tracking-[0.1em] text-navy-900 uppercase hover:bg-navy-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 sm:text-[0.8125rem] ${className}`;

    if (href) {
        return (
            <a href={href} className={classes}>
                {children}
            </a>
        );
    }

    return (
        <button type="submit" className={classes}>
            {children}
        </button>
    );
}
