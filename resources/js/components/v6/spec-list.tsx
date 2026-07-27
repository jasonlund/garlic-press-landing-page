import type { SpecRow } from '@/components/v6/data';

interface SpecListProps {
    rows: SpecRow[];
    /** Optional mono column heading printed above the rule. */
    heading?: string;
    /** Flips the type to white for the navy sections. */
    inverted?: boolean;
    /**
     * Sets the values in the sans face. Use it when a value is a sentence
     * rather than a count, a unit, or a part number — mono is reserved for
     * measured data.
     */
    prose?: boolean;
}

/**
 * A hairline-ruled term/value table. Values are set in mono so the sheet reads
 * as measured data; terms stay in the sans face.
 */
export function SpecList({ rows, heading, inverted = false, prose = false }: SpecListProps) {
    const termColor = inverted ? 'text-white' : 'text-navy-900';
    const detailColor = inverted ? 'text-white/60' : 'text-navy-900/60';
    const ruleColor = inverted ? 'border-white/20' : 'border-navy-900/15';

    return (
        <div>
            {heading && (
                <h3
                    className={`font-instrument-mono text-[0.75rem]/4 tracking-wide uppercase ${
                        inverted ? 'text-white/60' : 'text-navy-900/50'
                    }`}
                >
                    {heading}
                </h3>
            )}

            <dl className={`${heading ? 'mt-5' : ''} border-t ${ruleColor}`}>
                {rows.map((row) => (
                    <div
                        key={row.term}
                        className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-3 ${ruleColor}`}
                    >
                        <dt className={`text-base/6 font-medium sm:text-sm/6 ${termColor}`}>{row.term}</dt>
                        <dd
                            className={`text-base/6 sm:text-sm/6 ${detailColor} ${
                                prose ? 'max-w-[56ch] text-pretty' : 'font-instrument-mono tabular-nums'
                            }`}
                        >
                            {row.detail}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
