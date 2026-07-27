import { Wordmark } from '@/components/v1/wordmark';
import { product, social } from '@/content/press';

const footerLinks = [
    { name: 'brianlagerstrom.com', href: 'https://www.brianlagerstrom.com/' },
    { name: 'Shop all products', href: 'https://shop.brianlagerstrom.com/' },
    { name: 'The press', href: '#the-press' },
    { name: 'Specs', href: '#specs' },
];

export function Footer() {
    return (
        <footer className="bg-sage-100">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 lg:px-12">
                <div className="flex flex-col gap-12 border-t-2 border-navy-900 pt-10 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <a href="/" aria-label="Homepage" className="hover:text-navy-600">
                            <Wordmark />
                        </a>
                        <p className="mt-6 max-w-[32ch] font-bauhaus-mono text-base/6 tracking-wide text-navy-900/70 uppercase sm:text-sm/6">
                            {product.address}
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
                        <nav aria-label="Footer">
                            <ul role="list" className="flex flex-col gap-3">
                                {footerLinks.map((link) => (
                                    <li
                                        key={link.name}
                                        className="font-bauhaus-mono text-base/5 font-normal tracking-wide text-navy-900/70 uppercase sm:text-sm/5"
                                    >
                                        <a href={link.href} className="hover:text-navy-900">
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <ul role="list" className="flex items-center gap-5">
                            {social.map((item) => (
                                <li key={item.name} className="text-base/6">
                                    <a href={item.href} className="group relative">
                                        <span className="sr-only">{item.name}</span>
                                        <svg
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                            className="size-6 shrink-0 fill-navy-900/70 group-hover:fill-navy-900"
                                        >
                                            <path d={item.path} />
                                        </svg>
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="mt-12 border-t border-navy-900/20 pt-6 font-bauhaus-mono text-base/6 tracking-wide text-navy-900/50 tabular-nums uppercase sm:text-sm/6">
                    &copy; {new Date().getFullYear()} {product.brand} / {product.sku}
                </p>
            </div>
        </footer>
    );
}
