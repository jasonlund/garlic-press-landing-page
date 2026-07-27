import { CatalogButton } from '@/components/v2/catalog-button';
import { CatalogWordmark } from '@/components/v2/catalog-wordmark';
import { product } from '@/content/press';

const utilityLinks = [
    { name: 'Order online', href: product.shopUrl },
    { name: 'Full specifications', href: '#specs' },
];

const navigation = [
    { name: 'The press', href: '#the-press' },
    { name: 'Two baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specifications', href: '#specs' },
];

export function CatalogHeader() {
    return (
        <header className="bg-sage-50">
            <div className="border-b border-navy-900/20">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 lg:px-8">
                    <p className="text-[0.8125rem]/6 text-navy-900/60 max-sm:hidden">
                        {product.promoValue} through {product.promoEnds} with code {product.promoCode}.
                    </p>

                    <ul role="list" className="flex items-center gap-6 max-sm:w-full max-sm:justify-between">
                        {utilityLinks.map((link) => (
                            <li key={link.name} className="text-base/6 text-navy-900/70 sm:text-[0.8125rem]/6">
                                <a href={link.href} className="underline underline-offset-2 hover:text-navy-900">
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="border-b border-navy-900">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 lg:px-8">
                    <a href="/" aria-label="Homepage" className="shrink-0">
                        <CatalogWordmark />
                    </a>

                    <nav
                        aria-label="Sections"
                        className="order-last w-full border-t border-navy-900/20 pt-4 lg:order-none lg:w-auto lg:border-t-0 lg:pt-0"
                    >
                        <ul role="list" className="flex flex-wrap items-center gap-x-8 gap-y-2">
                            {navigation.map((item) => (
                                <li
                                    key={item.name}
                                    className="text-base/6 font-semibold tracking-[0.06em] text-navy-900/70 uppercase sm:text-[0.8125rem]/6"
                                >
                                    <a href={item.href} className="hover:text-navy-900">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <CatalogButton href={product.shopUrl} variant="secondary" size="compact" className="shrink-0">
                        Shop
                    </CatalogButton>
                </div>
            </div>
        </header>
    );
}
