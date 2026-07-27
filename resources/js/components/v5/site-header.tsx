import { Cta } from '@/components/v5/cta';
import { Wordmark } from '@/components/v5/wordmark';
import { product } from '@/content/press';

const navigation = [
    { name: 'Two baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specifications', href: '#specs' },
];

export function SiteHeader() {
    return (
        <header className="bg-sage-50">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 lg:px-8">
                <a href="/" aria-label="Homepage" className="shrink-0">
                    <Wordmark />
                </a>

                <nav aria-label="Sections" className="max-lg:hidden">
                    <ul role="list" className="flex items-center gap-10">
                        {navigation.map((item) => (
                            <li key={item.name} className="text-sm/6 font-normal tracking-[-0.01em] text-navy-900/70">
                                <a href={item.href} className="hover:text-navy-900">
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Cta href={product.shopUrl} size="sm">
                    Shop
                </Cta>
            </div>
        </header>
    );
}
