import { CheckIcon } from '@/components/v8/check-icon';
import { ActLabel, Shout } from '@/components/v8/display';
import { infomercial } from '@/content/concepts';

/**
 * The tick list. Six claims, all caps, one line each, no elaboration — the point
 * of the device is that it can be read out loud faster than it can be doubted.
 */
export function BulletList() {
    return (
        <section id="bullets" aria-labelledby="bullets-title" className="bg-navy-900 py-20 text-white sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ActLabel className="text-white/60">Everything it does</ActLabel>

                <Shout as="h2" id="bullets-title" className="mt-6 max-w-[20ch]">
                    Look at all this!
                </Shout>

                <ul role="list" className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    {infomercial.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-2xl/8 sm:text-xl/7">
                            <CheckIcon className="fill-white" />
                            {bullet}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
