import type { ReactNode } from 'react';

interface ActionProps {
    href: string;
    children: ReactNode;
    /**
     * `lead` is the page's primary action and carries the same 2px stroke as the
     * rules between rows; everything else uses the hairline stroke.
     */
    size?: 'lead' | 'base' | 'compact';
    /** Hover/colour utilities supplied by the surface the action sits on. */
    className?: string;
}

/**
 * Every action on this page is an unfilled rectangle: no fill, no radius, and a
 * stroke that inherits the surrounding text colour.
 */
export function Action({ href, children, size = 'base', className = '' }: ActionProps) {
    const sizing = {
        lead: 'border-2 px-6 py-4 text-base/5 sm:text-sm/5',
        base: 'border px-6 py-3 text-base/5 sm:text-sm/5',
        compact: 'border px-4 py-2.5 text-base/5 sm:text-sm/5',
    }[size];

    return (
        <a
            href={href}
            className={`inline-block rounded-none border-current bg-transparent font-bauhaus-mono tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${sizing} ${className}`}
        >
            {children}
        </a>
    );
}
