import { CatalogEyebrow } from '@/components/v2/catalog-section';
import { CatalogWordmark } from '@/components/v2/catalog-wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'The press', href: '#the-press' },
    { name: 'Two baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specifications', href: '#specs' },
    { name: 'Order online', href: product.shopUrl },
];

export function CatalogFooter() {
    return (
        <footer className="bg-navy-900 text-white">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <a href="/" aria-label="Homepage" className="inline-block">
                            <CatalogWordmark inverted />
                        </a>
                        <p className="mt-8 max-w-[48ch] text-base/7 text-white/70 sm:text-sm/6">{product.address}</p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
                        <nav aria-label="Footer">
                            <CatalogEyebrow className="text-white/60">Catalog</CatalogEyebrow>
                            <ul role="list" className="mt-4 flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li key={link.name} className="text-base/6 font-normal text-white/70 sm:text-sm/6">
                                        <a href={link.href} className="hover:text-white">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <CatalogEyebrow className="text-white/60">Follow</CatalogEyebrow>
                            <ul role="list" className="mt-4 flex items-center gap-5">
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
                </div>

                <p className="mt-12 border-t border-white/20 pt-8 text-base/6 text-white/50 sm:text-sm/6">
                    &copy; {new Date().getFullYear()} {product.brand}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
