import { Button } from '@/components/v7/button';
import { Wordmark } from '@/components/v7/wordmark';
import { wishbook } from '@/content/concepts';
import { product } from '@/content/press';

const navigation = [
    { name: 'The press', href: '#the-press' },
    { name: 'Features', href: '#features' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Specifications', href: '#specs' },
    { name: 'How to order', href: '#order' },
];

/**
 * Catalogue masthead. Three bands: the catalogue-number rule, the name and
 * section index, then the department bar reversed out of navy.
 */
export function Masthead() {
    return (
        <header className="bg-paper-50">
            <div className="border-b border-navy-900/25">
                <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-2 font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] uppercase sm:text-sm/5 lg:px-8">
                    <p className="tabular-nums">{wishbook.catalogNo}</p>
                    <p className="max-sm:hidden">{wishbook.season}</p>
                    <p className="tabular-nums">{wishbook.page}</p>
                </div>
            </div>

            <div className="border-b-2 border-navy-900">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-5 px-6 py-5 lg:px-8">
                    <a href="/" aria-label="Homepage" className="shrink-0">
                        <Wordmark />
                    </a>

                    <nav
                        aria-label="Sections"
                        className="order-last w-full border-t border-navy-900/25 pt-4 lg:order-none lg:w-auto lg:border-t-0 lg:pt-0"
                    >
                        <ul role="list" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            {navigation.map((item) => (
                                <li
                                    key={item.name}
                                    className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.12em] text-navy-900/70 uppercase sm:text-sm/5"
                                >
                                    <a href={item.href} className="hover:text-navy-900">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <Button href={product.shopUrl} size="compact" className="shrink-0">
                        Order
                    </Button>
                </div>
            </div>

            <div className="bg-navy-900">
                <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-2 font-wishbook-condensed text-base/5 font-semibold tracking-[0.18em] text-paper-50 uppercase sm:text-sm/5 lg:px-8">
                    <p>{wishbook.department}</p>
                    <p>{wishbook.shipping}</p>
                </div>
            </div>
        </header>
    );
}
