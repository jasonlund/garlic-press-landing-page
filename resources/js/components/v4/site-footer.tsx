import { CatalogueButton } from '@/components/v4/button';
import { Wordmark } from '@/components/v4/wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'brianlagerstrom.com', href: 'https://www.brianlagerstrom.com/' },
    { name: 'Shop all products', href: 'https://shop.brianlagerstrom.com/' },
    { name: 'Knife care', href: 'https://shop.brianlagerstrom.com/' },
    { name: 'Contact', href: 'https://shop.brianlagerstrom.com/' },
];

export function SiteFooter() {
    return (
        <footer className="border-t border-navy-900/10 bg-white">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
                <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-16">
                    <div>
                        <a href="/" aria-label="Homepage">
                            <Wordmark markClassName="h-6" />
                        </a>
                        <p className="mt-8 max-w-[36ch] text-base/7 text-navy-900/55 sm:text-sm/6">
                            {product.address}
                        </p>
                    </div>

                    <nav aria-label="Footer">
                        <h3 className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                            Lagerstrom
                        </h3>
                        <ul role="list" className="mt-6 flex flex-col gap-3 text-base/6 text-navy-900/55 sm:text-sm/6">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="hover:text-navy-900">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3 className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                            Elsewhere
                        </h3>
                        <ul role="list" className="mt-6 flex items-center gap-5 text-base/6">
                            {social.map((item) => (
                                <li key={item.name}>
                                    <a href={item.href} className="group">
                                        <span className="sr-only">{item.name}</span>
                                        <svg
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                            className="size-6 shrink-0 fill-navy-900/55 group-hover:fill-navy-900"
                                        >
                                            <path d={item.path} />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Bare bottom-border field — no box, in keeping with the page. */}
                    <form>
                        <label
                            htmlFor="footer-email"
                            className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]"
                        >
                            Email address
                        </label>
                        <input
                            id="footer-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="mt-6 w-full rounded-none border-b border-navy-900/25 bg-transparent px-0 py-2 text-base text-navy-900 placeholder:text-navy-900/35 focus:border-navy-900 sm:text-[0.9375rem]"
                        />
                        <CatalogueButton className="mt-8">Sign up</CatalogueButton>
                    </form>
                </div>

                <p className="mt-24 border-t border-navy-900/10 pt-8 text-base/6 text-navy-900/45 sm:text-sm/6">
                    &copy; {new Date().getFullYear()} {product.brand}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
