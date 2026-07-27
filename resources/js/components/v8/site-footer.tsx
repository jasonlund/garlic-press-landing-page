import { ConceptDisclaimer } from '@/components/concept-disclaimer';
import { Wordmark } from '@/components/wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'The problem', href: '#problem' },
    { name: 'The solution', href: '#solution' },
    { name: 'Before and after', href: '#before-after' },
    { name: 'But wait, there’s more', href: '#but-wait' },
    { name: 'Order now', href: product.shopUrl },
];

/**
 * Closes on the same navy the page opened on, and repeats the disclaimer — the
 * notice at the top is the one that matters, but a reader who lands here from a
 * deep link should not have to scroll up to find it.
 */
export function SiteFooter() {
    return (
        <footer className="border-t border-white/15 bg-navy-900 text-white">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <a href="/" aria-label="Homepage" className="inline-flex">
                            <Wordmark inverted markClassName="h-7" />
                        </a>

                        <p className="mt-6 max-w-[48ch] text-lg/7 text-white/70 sm:text-base/6">{product.address}</p>

                        <p className="mt-3 text-lg/7 text-white/50 sm:text-base/6">
                            Designed by {product.designer}. Shipping to the United States at launch.
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
                        <nav aria-label="Footer">
                            <p className="text-lg/6 font-medium tracking-[0.14em] uppercase text-white/60 sm:text-base/6">
                                On this page
                            </p>

                            <ul role="list" className="mt-4 flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li key={link.name} className="text-lg/6 font-normal sm:text-base/6">
                                        <a href={link.href} className="text-white/70 hover:text-white">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <p className="text-lg/6 font-medium tracking-[0.14em] uppercase text-white/60 sm:text-base/6">
                                Follow
                            </p>

                            <ul role="list" className="mt-4 flex items-center gap-5">
                                {social.map((item) => (
                                    <li key={item.name} className="text-lg/6">
                                        <a href={item.href} className="group">
                                            <span className="sr-only">{item.name}</span>
                                            <svg
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                                className="size-6 shrink-0 fill-white/70 group-hover:fill-white"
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

                <p className="mt-12 border-t border-white/15 pt-8 text-lg/6 text-white/50 sm:text-base/6">
                    &copy; {new Date().getFullYear()} {product.brand}. All rights reserved.
                </p>
            </div>

            <ConceptDisclaimer className="text-white/60" />
        </footer>
    );
}
