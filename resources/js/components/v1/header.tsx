import { Action } from '@/components/v1/action';
import { Wordmark } from '@/components/v1/wordmark';
import { product } from '@/content/press';

const navigation = [
    { name: 'Story', href: '#the-press' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Features', href: '#features' },
    { name: 'Specs', href: '#specs' },
];

export function Header() {
    return (
        <header>
            <div className="mx-auto max-w-[90rem] px-6 sm:px-8 lg:px-12">
                <div className="flex items-center justify-between gap-6 border-b-2 border-navy-900 py-5">
                    <a href="/" aria-label="Homepage" className="shrink-0 hover:text-navy-600">
                        <Wordmark />
                    </a>

                    <nav aria-label="Sections" className="max-lg:hidden">
                        <ul role="list" className="flex items-center gap-10">
                            {navigation.map((item) => (
                                <li
                                    key={item.name}
                                    className="font-bauhaus-mono text-base/5 tracking-wide text-navy-900/70 uppercase sm:text-sm/5"
                                >
                                    <a href={item.href} className="hover:text-navy-900">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <Action
                        href={product.shopUrl}
                        size="compact"
                        className="shrink-0 text-navy-900 hover:text-navy-600"
                    >
                        Shop
                    </Action>
                </div>

                <nav aria-label="Sections" className="-mx-6 overflow-x-auto px-6 lg:hidden">
                    <ul role="list" className="flex items-center gap-8 border-b border-navy-900/20 py-3">
                        {navigation.map((item) => (
                            <li
                                key={item.name}
                                className="font-bauhaus-mono text-base/5 tracking-wide whitespace-nowrap text-navy-900/70 uppercase sm:text-sm/5"
                            >
                                <a href={item.href} className="hover:text-navy-900">
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
