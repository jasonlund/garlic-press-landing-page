import { Media } from '@/components/media';
import { PeaceInfomercial } from '@/components/peace';
import { ActLabel, Shout } from '@/components/v8/display';
import { infomercial } from '@/content/concepts';
import { greeting, media, whyAPress } from '@/content/press';

/**
 * Act one. The format always opens in the grim world: the footage is drained of
 * colour, the ground is newsprint rather than white, and the figure is the four
 * minutes the reader is about to be sold out of.
 *
 * Left-aligned rather than centred, because the opening body copy runs well past
 * the length a centred heading group can carry.
 */
export function ActOneProblem() {
    return (
        <section id="problem" aria-labelledby="problem-title" className="bg-newsprint py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-2 lg:px-8">
                <div>
                    {/*
                     * The host greets the camera before the act card comes up. Set as a
                     * `p` at banner scale so it shouts without outranking the `h1` below
                     * it, and so it never competes with the act label, which is the
                     * small condensed marker the format actually uses as an eyebrow.
                     */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <PeaceInfomercial className="h-10 w-auto text-navy-900 sm:h-12 lg:h-14" />
                        <Shout as="p" size="banner" className="text-navy-900">
                            {greeting.byIteration.v8}
                        </Shout>
                    </div>

                    <ActLabel className="mt-6 text-navy-900/60">Act one &middot; the problem</ActLabel>

                    <Shout as="h1" size="hero" id="problem-title" className="mt-6 max-w-[14ch] text-navy-900">
                        {infomercial.problem}
                    </Shout>

                    <p className="mt-8 max-w-[48ch] text-xl/8 text-pretty text-navy-900/80 sm:text-lg/7">
                        {infomercial.problemBody}
                    </p>

                    <p className="mt-6 max-w-[48ch] text-xl/8 text-pretty text-navy-900/80 sm:text-lg/7">
                        Sound familiar? It happens four to six times a week in this kitchen alone.
                    </p>

                    <p className="mt-10 font-infomercial text-[clamp(2.5rem,9vw,4rem)]/[0.95] uppercase text-navy-900/50 tabular-nums">
                        {whyAPress.knife.value} &middot; every single time!
                    </p>
                </div>

                <div className="lg:pl-8">
                    <Media
                        asset={media.story}
                        className="aspect-4/3 w-full object-cover brightness-90 contrast-125 grayscale outline-1 -outline-offset-1 outline-black/10"
                    />
                </div>
            </div>
        </section>
    );
}
