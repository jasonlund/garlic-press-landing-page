import { Media } from '@/components/media';
import { Rule } from '@/components/v9/rule';
import { sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';
import { media } from '@/content/press';

/**
 * The address to the reader, and the engraving of the goods. The product still is
 * pushed through `sepia` and `contrast` and multiplied into the paper so its
 * studio white drops out and it reads as a struck plate rather than a photograph.
 */
export function Proclamation() {
    return (
        <section className="py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <div>
                    <p className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                        {sections.proclamation.label}
                    </p>
                    <h2 className="mx-auto mt-5 max-w-[35ch] font-frontier text-[clamp(1.5rem,5vw,2.25rem)]/[1.15] text-balance text-ink">
                        {sections.proclamation.title}
                    </h2>
                </div>

                <Rule weight="hair" className="mx-auto mt-8 w-24" />

                <p className="mx-auto mt-8 max-w-[52ch] text-lg/8 text-pretty text-ink sm:text-base/7">
                    {frontier.proclamation}
                </p>

                <div className="mt-10 border border-ink p-3 sm:p-5">
                    <Media
                        asset={media.product}
                        className="mx-auto w-full max-w-md object-contain contrast-125 sepia mix-blend-multiply"
                    />
                </div>
            </div>
        </section>
    );
}
