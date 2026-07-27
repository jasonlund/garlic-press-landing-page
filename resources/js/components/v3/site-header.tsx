import { railGrid } from '@/components/v3/rail';
import { SwissWordmark } from '@/components/v3/wordmark';
import { product } from '@/content/press';

const navigation = [
    { name: 'Origin', href: '#origin' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specifications', href: '#specs' },
];

export function SiteHeader() {
    return (
        <header className="border-b border-navy-900/20 bg-sage-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className={`${railGrid} items-baseline py-6 max-md:gap-4`}>
                    <a href="/" aria-label="Homepage" className="shrink-0">
                        <SwissWordmark />
                    </a>

                    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
                        <nav aria-label="Sections">
                            <ul role="list" className="flex flex-wrap gap-x-8 gap-y-2">
                                {navigation.map((item) => (
                                    <li
                                        key={item.name}
                                        className="text-base uppercase text-navy-900/60 sm:text-sm"
                                    >
                                        <a href={item.href} className="hover:text-navy-900">
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <p className="text-base uppercase tabular-nums sm:text-sm">
                            <a href="#buy" className="underline-offset-4 hover:underline">
                                Shop &mdash; {product.price}
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
