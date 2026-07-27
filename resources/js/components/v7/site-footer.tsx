import { Wordmark } from '@/components/v7/wordmark';
import { wishbook } from '@/content/concepts';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'The press', href: '#the-press' },
    { name: 'Features', href: '#features' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Specifications', href: '#specs' },
    { name: 'How to order', href: '#order' },
];

/**
 * Back cover. Department, catalogue number and folio one last time, then the
 * mailing address the way a wishbook printed it.
 */
export function SiteFooter() {
    return (
        <footer className="bg-navy-900 text-paper-50">
            <h2 className="sr-only">Footer</h2>

            <div className="border-b border-paper-50/25">
                <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-2 font-wishbook-condensed text-base/5 font-semibold tracking-[0.16em] uppercase sm:text-sm/5 lg:px-8">
                    <p>{wishbook.department}</p>
                    <p className="tabular-nums">
                        {wishbook.season} · {wishbook.page}
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <a href="/" aria-label="Homepage" className="inline-flex">
                            <Wordmark inverted />
                        </a>
                        <p className="mt-6 max-w-[48ch] text-base/6 text-paper-50/70 sm:text-sm/6">{product.address}</p>
                        <p className="mt-2 font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] text-paper-50/70 uppercase tabular-nums sm:text-sm/5">
                            {wishbook.catalogNo}
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
                        <nav aria-label="Footer">
                            <h3 className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.16em] text-paper-50/70 uppercase sm:text-sm/5">
                                In this section
                            </h3>
                            <ul role="list" className="mt-4 flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li key={link.name} className="text-base/6 font-normal text-paper-50/70 sm:text-sm/6">
                                        <a href={link.href} className="hover:text-paper-50">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <h3 className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.16em] text-paper-50/70 uppercase sm:text-sm/5">
                                Follow
                            </h3>
                            <ul role="list" className="mt-4 flex items-center gap-5">
                                {social.map((item) => (
                                    <li key={item.name} className="text-base/6">
                                        <a href={item.href} className="group">
                                            <span className="sr-only">{item.name}</span>
                                            <svg
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                                className="size-6 shrink-0 fill-paper-50/70 group-hover:fill-paper-50"
                                            >
                                                <path d={item.path} />
                                            </svg>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <p className="mt-12 border-t border-paper-50/25 pt-8 text-base/6 text-paper-50/60 sm:text-sm/6">
                    &copy; {new Date().getFullYear()} {product.brand}. Prices and specifications in this catalogue are
                    effective through {product.promoEnds}.
                </p>
            </div>
        </footer>
    );
}
