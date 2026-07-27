import type { ComponentType } from 'react';

import { BasketsMark, BuyMark, PressMark, SpecMark } from '@/components/v6/pictograms';
import { Wordmark } from '@/components/wordmark';
import { product } from '@/content/press';

interface SubLink {
    name: string;
    href: string;
    /** Counts, prices, and codes are set in mono; everything else is not. */
    mono?: boolean;
}

interface NavItem {
    name: string;
    href: string;
    Mark: ComponentType;
    links: SubLink[];
}

const navigation: NavItem[] = [
    {
        name: 'press',
        href: '#press',
        Mark: PressMark,
        links: [
            { name: 'Overview', href: '#press' },
            { name: 'Why it took two years', href: '#origin' },
        ],
    },
    {
        name: 'baskets',
        href: '#baskets',
        Mark: BasketsMark,
        links: [
            { name: 'Chopped', href: '#baskets' },
            { name: 'Minced', href: '#baskets' },
        ],
    },
    {
        name: 'spec',
        href: '#spec',
        Mark: SpecMark,
        links: [
            { name: 'Dimensional data', href: '#spec' },
            { name: '232 g · 178 mm', href: '#spec', mono: true },
        ],
    },
    {
        name: 'buy',
        href: '#buy',
        Mark: BuyMark,
        links: [
            { name: product.price, href: '#buy', mono: true },
            { name: product.promoCode, href: '#buy', mono: true },
        ],
    },
];

export function SiteHeader() {
    return (
        <header className="bg-sage-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex items-center justify-between gap-6 border-b border-navy-900/15 py-5">
                    <a href="/" aria-label="Homepage" className="shrink-0">
                        <Wordmark />
                    </a>

                    <p className="font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 uppercase max-sm:hidden">
                        {product.sku} / 304-SS
                    </p>

                    <a
                        href="#buy"
                        className="shrink-0 rounded-none text-base/5 font-medium text-navy-900 hover:text-navy-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-500 sm:text-sm/5"
                    >
                        Shop <span aria-hidden="true">&rarr;</span>
                    </a>
                </div>

                <nav aria-label="Sections" className="py-8">
                    <ul role="list" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
                        {navigation.map(({ name, href, Mark, links }) => (
                            <li key={name} className="flex items-start gap-4">
                                <Mark />

                                <div className="min-w-0">
                                    <p className="text-base/5 font-medium text-navy-900 sm:text-sm/5">
                                        <a href={href} className="hover:text-navy-600">
                                            {name}
                                        </a>
                                    </p>

                                    <ul role="list" className="mt-3 flex flex-col gap-2">
                                        {links.map((link) => (
                                            <li
                                                key={link.name}
                                                className={
                                                    link.mono
                                                        ? 'font-instrument-mono text-[0.8125rem]/4 tabular-nums text-navy-900/50 uppercase'
                                                        : 'text-sm/5 font-normal text-navy-900/60'
                                                }
                                            >
                                                <a href={link.href} className="hover:text-navy-900">
                                                    {link.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
