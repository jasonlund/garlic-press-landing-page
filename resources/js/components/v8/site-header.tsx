import { OrderLink } from '@/components/v8/order-cta';
import { Wordmark } from '@/components/wordmark';

const sections = [
    { name: 'The problem', href: '#problem' },
    { name: 'The solution', href: '#solution' },
    { name: 'But wait', href: '#but-wait' },
];

/**
 * Kept deliberately thin. The format does not really have navigation — the
 * header exists to hold the lockup and to point at the offer, and its call to
 * action is the same link-style secondary used everywhere else so it can never
 * outweigh the order button at the foot of the page.
 */
export function SiteHeader() {
    return (
        <header className="bg-navy-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
                    <a href="/" aria-label="Homepage" className="shrink-0">
                        <Wordmark inverted />
                    </a>

                    <nav aria-label="Sections" className="min-w-0">
                        <ul role="list" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            {sections.map((section) => (
                                <li
                                    key={section.name}
                                    className="text-lg/6 font-medium tracking-[0.1em] uppercase sm:text-base/6"
                                >
                                    <a href={section.href} className="text-white/70 hover:text-white">
                                        {section.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <OrderLink href="#offer" inverted className="shrink-0">
                        Order now
                    </OrderLink>
                </div>
            </div>
        </header>
    );
}
