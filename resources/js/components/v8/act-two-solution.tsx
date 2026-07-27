import { Media } from '@/components/media';
import { ActLabel, Shout } from '@/components/v8/display';
import { OrderLink } from '@/components/v8/order-cta';
import { infomercial } from '@/content/concepts';
import { media, product } from '@/content/press';

/**
 * Act two. Colour returns, the ground goes white, and the product is centred on
 * it with nothing else in frame — the reveal shot.
 *
 * Centred is safe here: the subheadline is short enough to hold, and the change
 * of ground from act one's newsprint gives the switch in alignment a hard edge
 * to sit against.
 */
export function ActTwoSolution() {
    return (
        <section id="solution" aria-labelledby="solution-title" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center">
                    <ActLabel className="text-navy-900/60">Act two &middot; the solution</ActLabel>

                    <Shout as="h2" id="solution-title" className="mx-auto mt-6 max-w-[20ch] text-navy-900">
                        {infomercial.solution}
                    </Shout>

                    <p className="mx-auto mt-8 max-w-[48ch] text-xl/8 text-pretty text-navy-900/80 sm:text-lg/7">
                        {infomercial.solutionBody}
                    </p>
                </div>

                <Media
                    asset={media.product}
                    className="mx-auto mt-16 block w-4/5 max-w-2xl mix-blend-multiply sm:w-3/5"
                />

                <OrderLink href="#offer" className="mt-16 text-center">
                    Yes, I want one
                </OrderLink>

                <p className="mx-auto mt-4 max-w-[56ch] text-center text-lg/7 text-pretty text-navy-900/60 sm:text-base/6">
                    {product.name}. {product.material}. {product.price}.
                </p>
            </div>
        </section>
    );
}
