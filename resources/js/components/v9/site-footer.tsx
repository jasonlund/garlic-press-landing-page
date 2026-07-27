import { Media } from '@/components/media';
import { Rule } from '@/components/v9/rule';
import { footerLinks } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';
import { images, product, social } from '@/content/press';

const markAsset = { image: images.mark, alt: `${product.brand} mark` };

/**
 * The imprint: the printer's line at the foot of the sheet, carrying the house,
 * the street and the town, then the links out.
 */
export function SiteFooter() {
    return (
        <footer className="pt-12 pb-10 text-center sm:pt-16 sm:pb-12">
            <h2 className="sr-only">Footer</h2>

            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <Rule weight="triple" />

                <a href="/" aria-label="Homepage" className="mt-8 inline-block">
                    <Media asset={markAsset} className="h-7 w-auto" decorative />
                </a>

                <p className="mx-auto mt-6 max-w-[52ch] text-base/7 tracking-[0.14em] text-pretty text-ink sm:text-sm/6">
                    {frontier.footer}
                </p>

                <nav aria-label="Footer" className="mt-8">
                    <ul
                        role="list"
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10"
                    >
                        {footerLinks.map((link) => (
                            <li
                                key={link.name}
                                className="text-base/6 font-normal tracking-[0.18em] text-ink/80 sm:text-sm/6"
                            >
                                <a
                                    href={link.href}
                                    className="underline underline-offset-4 hover:text-ink"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <ul role="list" className="mt-8 flex items-center justify-center gap-6">
                    {social.map((item) => (
                        <li key={item.name} className="text-base/6">
                            <a href={item.href} className="group">
                                <span className="sr-only">{item.name}</span>
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    className="size-6 shrink-0 fill-ink/70 group-hover:fill-ink"
                                >
                                    <path d={item.path} />
                                </svg>
                            </a>
                        </li>
                    ))}
                </ul>

                <Rule weight="hair" className="mx-auto mt-10 w-24" />

                <p className="mt-6 text-base/6 tracking-[0.14em] text-ink/60 tabular-nums sm:text-sm/6">
                    &copy; {new Date().getFullYear()} {product.brand}. {product.sku} &middot;{' '}
                    {product.material}.
                </p>
            </div>
        </footer>
    );
}
