import type { ReactNode } from 'react';

interface OrderProps {
    href: string;
    children: ReactNode;
    className?: string;
}

/**
 * The page's one and only filled button. Every other call to action on the page
 * is the link-style `OrderLink` below, so nothing competes with it.
 *
 * It is deliberately bigger than an application-UI button would ever be: in this
 * format the order button is the loudest object on the page.
 */
export function OrderButton({ href, children, className = '' }: OrderProps) {
    return (
        <a
            href={href}
            className={`inline-flex items-center justify-center bg-white px-8 py-4 font-infomercial text-[clamp(1.5rem,5vw,2.5rem)]/[1] uppercase text-navy-900 hover:bg-sage-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
        >
            {children}
        </a>
    );
}

interface OrderLinkProps extends OrderProps {
    /** Colours for a navy ground. Off means a light ground. */
    inverted?: boolean;
}

/**
 * The secondary action, reused unchanged in the header and in every act. Font
 * size sits on the block wrapper rather than the anchor itself.
 */
export function OrderLink({ href, children, inverted = false, className = '' }: OrderLinkProps) {
    return (
        <p className={`font-infomercial text-xl/6 uppercase sm:text-lg/6 ${className}`}>
            <a
                href={href}
                className={
                    inverted
                        ? 'text-white underline underline-offset-4 hover:text-sage-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
                        : 'text-navy-900 underline underline-offset-4 hover:text-navy-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-500'
                }
            >
                {children} <span aria-hidden="true">&rarr;</span>
            </a>
        </p>
    );
}
