import { railGrid } from '@/components/v3/rail';
import { SwissWordmark } from '@/components/v3/wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'Origin', href: '#origin' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specifications', href: '#specs' },
    { name: 'Shop on Amazon', href: product.shopUrl },
];

export function SiteFooter() {
    return (
        <footer className="bg-sage-100 py-16 sm:py-20">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className={`${railGrid} border-t border-navy-900/20 pt-6`}>
                    <div>
                        <a href="/" aria-label="Homepage">
                            <SwissWordmark />
                        </a>
                        <p className="mt-6 max-w-[32ch] text-base text-pretty text-navy-900/60 sm:text-sm">
                            {product.address}
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
                        <nav aria-label="Footer">
                            <ul role="list" className="flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li
                                        key={link.name}
                                        className="text-base font-normal uppercase text-navy-900/60 sm:text-sm"
                                    >
                                        <a href={link.href} className="hover:text-navy-900">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <ul role="list" className="flex items-center gap-5">
                                {social.map((item) => (
                                    <li key={item.name}>
                                        <a href={item.href} className="group">
                                            <span className="sr-only">{item.name}</span>
                                            <svg
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                                className="size-6 shrink-0 fill-navy-900/60 group-hover:fill-navy-900"
                                            >
                                                <path d={item.path} />
                                            </svg>
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <p className="mt-8 text-base uppercase tabular-nums text-navy-900/60 sm:text-sm">
                                {product.sku} &middot; {product.material}
                            </p>
                            <p className="mt-2 text-base text-navy-900/50 sm:text-sm">
                                &copy; {new Date().getFullYear()} {product.brand}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
