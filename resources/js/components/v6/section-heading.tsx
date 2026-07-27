interface SectionHeadingProps {
    /** Mono metadata label above the headline — counts, part numbers, units. */
    kicker: string;
    title: string;
    description?: string;
    /** Anchor target, applied to the headline for skip links. */
    id?: string;
    /** Flips the type to white for the navy sections. */
    inverted?: boolean;
}

/**
 * The page's one heading pattern: a mono kicker, a light headline, and a rule
 * that runs off the headline's baseline to the right.
 */
export function SectionHeading({ kicker, title, description, id, inverted = false }: SectionHeadingProps) {
    return (
        <div>
            <p
                className={`font-instrument-mono text-[0.75rem]/4 tracking-wide uppercase ${
                    inverted ? 'text-white/60' : 'text-navy-900/50'
                }`}
            >
                {kicker}
            </p>

            <div className="mt-5 flex items-center gap-6">
                <h2
                    id={id}
                    className={`min-w-0 max-w-[35ch] text-3xl font-light tracking-tight text-balance sm:text-4xl ${
                        inverted ? 'text-white' : 'text-navy-900'
                    }`}
                >
                    {title}
                </h2>
                <span
                    aria-hidden="true"
                    className={`h-px max-w-[160px] flex-1 bg-current max-sm:hidden ${
                        inverted ? 'text-white/30' : 'text-navy-900/25'
                    }`}
                />
            </div>

            {description && (
                <p
                    className={`mt-6 max-w-[48ch] text-lg/8 text-pretty sm:text-base/7 ${
                        inverted ? 'text-white/70' : 'text-navy-900/70'
                    }`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
