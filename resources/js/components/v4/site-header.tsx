import { Wordmark } from '@/components/v4/wordmark';

const navigation = [
    { name: 'The press', href: '#the-press' },
    { name: 'Story', href: '#story' },
    { name: 'Baskets', href: '#baskets' },
    { name: 'Specifications', href: '#specs' },
];

export function SiteHeader() {
    return (
        <header className="border-b border-navy-900/10 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-8 lg:px-8">
                <a href="/" aria-label="Homepage" className="shrink-0">
                    <Wordmark />
                </a>

                {/* The tracking is the entire hierarchy here — no weight, no colour shift. */}
                <nav aria-label="Sections" className="max-lg:hidden">
                    <ul
                        role="list"
                        className="flex items-center gap-x-17.5 text-[0.8125rem] tracking-[0.1em] uppercase"
                    >
                        {navigation.map((item) => (
                            <li key={item.name} className="text-navy-900/55">
                                <a href={item.href} className="hover:text-navy-900">
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <p className="shrink-0 text-sm tracking-[0.1em] uppercase sm:text-[0.8125rem]">
                    <a href="#buy" className="text-navy-900/55 hover:text-navy-900">
                        Shop
                    </a>
                </p>
            </div>

            <nav aria-label="Sections" className="border-t border-navy-900/10 lg:hidden">
                <ul
                    role="list"
                    className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-6 py-4 text-sm tracking-[0.1em] uppercase"
                >
                    {navigation.map((item) => (
                        <li key={item.name} className="text-navy-900/55">
                            <a href={item.href} className="hover:text-navy-900">
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
