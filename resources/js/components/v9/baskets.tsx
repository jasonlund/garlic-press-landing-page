import { Media } from '@/components/media';
import { Rule } from '@/components/v9/rule';
import { sections } from '@/components/v9/copy';
import { baskets, media } from '@/content/press';

/**
 * The two baskets, each boxed like a plate in a mail-order sheet. Both stills run
 * through `sepia` and `contrast` so modern studio photography sits down into the
 * paper instead of floating on top of it.
 */
export function Baskets() {
    return (
        <section id="baskets" className="py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <div>
                    <p className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                        {sections.baskets.label}
                    </p>
                    <h2 className="mx-auto mt-5 max-w-[35ch] font-frontier text-[clamp(1.5rem,5vw,2.25rem)]/[1.15] text-balance text-ink">
                        {sections.baskets.title}
                    </h2>
                </div>

                <Rule weight="double" className="mx-auto mt-8" />

                <div className="mt-8 border border-ink p-3 sm:p-4">
                    <Media
                        asset={media.baskets}
                        className="aspect-16/9 w-full object-cover contrast-125 sepia"
                    />
                </div>

                <ul role="list" className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {baskets.map((basket) => (
                        <li key={basket.index} className="border border-ink p-4 sm:p-5">
                            <Media
                                asset={basket}
                                className="aspect-4/3 w-full object-cover contrast-125 outline-1 -outline-offset-1 outline-black/10 sepia"
                            />

                            <p className="mt-4 text-base/6 tracking-[0.22em] text-ink/75 tabular-nums sm:text-sm/6">
                                NO. {basket.index}
                            </p>

                            {/* Rye's floor. The cards are narrow, so this stays at 24px
                                rather than scaling up and breaking out of the column. */}
                            <h3 className="mt-2 font-frontier text-2xl text-balance text-ink">
                                {basket.name}
                            </h3>

                            <p className="mt-3 text-base/7 text-pretty text-ink/80 sm:text-sm/6">
                                {basket.description}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
