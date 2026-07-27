import type { ReactNode } from 'react';

interface ButtonProps {
    href: string;
    /**
     * One filled `primary` on the page — the order block. Everything else is
     * the boxed `secondary`, which is the catalogue's own coupon-rule style.
     */
    variant?: 'primary' | 'secondary';
    size?: 'default' | 'compact';
    className?: string;
    children: ReactNode;
}

const variants = {
    primary: 'bg-navy-900 text-paper-50 hover:bg-navy-800 focus-visible:outline-navy-500',
    secondary: 'border-2 border-navy-900 text-navy-900 hover:bg-navy-900/5 focus-visible:outline-navy-500',
};

const paddings = {
    default: 'px-4 py-3',
    compact: 'px-3 py-2',
};

export function Button({ href, variant = 'secondary', size = 'default', className = '', children }: ButtonProps) {
    return (
        <a
            href={href}
            className={`inline-flex items-center justify-center text-center font-wishbook-condensed text-base/5 font-bold tracking-[0.12em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm/5 ${variants[variant]} ${paddings[size]} ${className}`}
        >
            {children}
        </a>
    );
}
