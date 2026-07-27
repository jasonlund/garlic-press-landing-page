import type { ReactNode } from 'react';

interface CatalogEyebrowProps {
    children: ReactNode;
    /** Extra utilities, typically a color override on dark surfaces. */
    className?: string;
}

/**
 * The 10px caps label that heads every block in this catalog. Nothing on the
 * page starts without one.
 */
export function CatalogEyebrow({ children, className = 'text-navy-600' }: CatalogEyebrowProps) {
    return (
        <p className={`text-[0.6875rem] font-bold tracking-[0.08em] uppercase sm:text-[0.625rem] ${className}`}>
            {children}
        </p>
    );
}

interface CatalogSectionProps {
    id?: string;
    /** Background and rule utilities for the full-bleed outer element. */
    className?: string;
    children: ReactNode;
}

/** Outer element carries the field color and vertical rhythm, inner the gutter. */
export function CatalogSection({ id, className = '', children }: CatalogSectionProps) {
    return (
        <section id={id} className={`scroll-mt-4 py-20 sm:py-24 ${className}`}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>
        </section>
    );
}

interface CatalogHeadingProps {
    eyebrow: string;
    title: string;
    sub?: string;
}

export function CatalogHeading({ eyebrow, title, sub }: CatalogHeadingProps) {
    return (
        <div>
            <CatalogEyebrow>{eyebrow}</CatalogEyebrow>
            <h2 className="mt-4 max-w-[35ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {title}
            </h2>
            {sub ? (
                <p className="mt-5 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">{sub}</p>
            ) : null}
        </div>
    );
}
