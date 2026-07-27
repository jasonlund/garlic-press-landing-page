import type { ReactNode } from 'react';

type CtaVariant = 'solid' | 'outline' | 'inverted';
type CtaSize = 'sm' | 'md';

interface CtaProps {
    href: string;
    children: ReactNode;
    /** `solid` is reserved for the single primary buy action at the foot of the page. */
    variant?: CtaVariant;
    size?: CtaSize;
    className?: string;
}

const variants: Record<CtaVariant, string> = {
    solid: 'bg-navy-900 text-white hover:bg-navy-800',
    outline: 'text-navy-900 outline-1 -outline-offset-1 outline-navy-900/25 hover:bg-navy-900/5',
    inverted: 'text-white outline-1 -outline-offset-1 outline-white/40 hover:bg-white/10',
};

const sizes: Record<CtaSize, string> = {
    sm: 'px-3 py-2 text-base/5 sm:text-sm/5',
    md: 'px-4 py-3 text-base/5 sm:text-sm/5',
};

/**
 * The one button shape on the page: 2px corners, uppercase Work Sans, wide
 * letterspacing. Outline everywhere, solid only for the launch-offer buy button.
 */
export function Cta({ href, children, variant = 'outline', size = 'md', className = '' }: CtaProps) {
    return (
        <a
            href={href}
            className={`inline-flex shrink-0 items-center justify-center rounded-sm font-medium tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </a>
    );
}

interface ArrowLinkProps {
    href: string;
    children: ReactNode;
    /** White type for links sitting on imagery or the navy band. */
    inverted?: boolean;
    className?: string;
}

/** The page's only secondary action style: a link with a trailing arrow. */
export function ArrowLink({ href, children, inverted = false, className = '' }: ArrowLinkProps) {
    return (
        <p className={`text-base/6 font-medium tracking-[-0.01em] sm:text-sm/6 ${className}`}>
            <a
                href={href}
                className={inverted ? 'text-white hover:text-sage-200' : 'text-navy-900 hover:text-navy-600'}
            >
                {children} <span aria-hidden="true">&rarr;</span>
            </a>
        </p>
    );
}
