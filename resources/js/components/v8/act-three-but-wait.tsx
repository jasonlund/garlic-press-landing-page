import { Media } from '@/components/media';
import { CheckIcon } from '@/components/v8/check-icon';
import { ActLabel, Shout } from '@/components/v8/display';
import { OrderLink } from '@/components/v8/order-cta';
import { infomercial } from '@/content/concepts';
import { baskets, media } from '@/content/press';

/**
 * Act three. The one line the format is remembered for, set on a banner tipped
 * off the horizontal and run wider than the page so its ends disappear past the
 * edges; the section clips the overhang.
 *
 * The heading is a banner with no subheadline under it, so the content below is
 * free to stay left-aligned like the rest of the page.
 */
export function ActThreeButWait() {
    return (
        <section id="but-wait" aria-labelledby="but-wait-title" className="overflow-hidden bg-white py-20 sm:py-28">
            <div className="-mx-8 -rotate-2 bg-navy-900 py-6">
                <Shout as="h2" size="banner" id="but-wait-title" className="mx-auto max-w-[24ch] px-6 text-center text-white">
                    {infomercial.butWait}
                </Shout>
            </div>

            <div className="mx-auto mt-20 grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-2 lg:px-8">
                <div>
                    <ActLabel className="text-navy-900/60">Not one basket &middot; two</ActLabel>

                    <p className="mt-6 max-w-[48ch] text-xl/8 text-pretty text-navy-900/80 sm:text-lg/7">
                        {infomercial.butWaitBody}
                    </p>

                    <dl className="mt-10">
                        {baskets.map((basket) => (
                            <div key={basket.index} className="border-t border-navy-900/15 py-6 first:border-t-0 first:pt-0 last:pb-0">
                                <dt className="flex items-start gap-3 text-2xl/8 font-medium text-navy-900 sm:text-xl/7">
                                    <CheckIcon className="fill-navy-900" />
                                    {basket.name}
                                </dt>
                                <dd className="mt-2 max-w-[48ch] pl-9 text-xl/8 text-pretty text-navy-900/70 sm:text-lg/7">
                                    {basket.description}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <OrderLink href="#offer" className="mt-10">
                        Both baskets included
                    </OrderLink>
                </div>

                <div className="lg:pl-8">
                    <Media
                        asset={media.baskets}
                        className="aspect-square w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                    />
                </div>
            </div>
        </section>
    );
}
