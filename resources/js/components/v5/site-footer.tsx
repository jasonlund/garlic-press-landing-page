import { Wordmark } from '@/components/v5/wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'brianlagerstrom.com', href: 'https://www.brianlagerstrom.com/' },
    { name: 'Shop all products', href: 'https://shop.brianlagerstrom.com/' },
    { name: 'Two baskets, one press', href: '#baskets' },
    { name: 'Specifications', href: '#specs' },
];

export function SiteFooter() {
    return (
        <footer className="bg-navy-900">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <a href="/" aria-label="Homepage">
                            <Wordmark inverted markClassName="h-7" />
                        </a>
                        <p className="mt-6 max-w-[40ch] text-base/7 tracking-[-0.01em] text-white/70 sm:text-sm/6">
                            {product.address}
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
                        <nav aria-label="Footer">
                            <ul role="list" className="flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li
                                        key={link.name}
                                        className="text-base/6 font-normal tracking-[-0.01em] text-white/70 sm:text-sm/6"
                                    >
                                        <a href={link.href} className="hover:text-white">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <ul role="list" className="flex items-center gap-5">
                            {social.map((item) => (
                                <li key={item.name} className="text-base/6">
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

                <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-8 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="text-base/6 tracking-[-0.01em] text-white/50 sm:text-sm/6">
                        &copy; {new Date().getFullYear()} {product.brand}. All rights reserved.
                    </p>
                    <p className="text-base/6 tracking-[-0.01em] text-white/50 tabular-nums sm:text-sm/6">
                        {product.sku} &middot; {product.material}
                    </p>
                </div>
            </div>
        </footer>
    );
}
