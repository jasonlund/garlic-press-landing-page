type RuleWeight = 'hair' | 'double' | 'triple';

interface RuleProps {
    /** Bar stack, thickest first: the letterpress thick/thin/thick vocabulary. */
    weight?: RuleWeight;
    className?: string;
}

const bars: Record<RuleWeight, string[]> = {
    hair: ['h-px'],
    double: ['h-1', 'h-px'],
    triple: ['h-1', 'h-px', 'h-1'],
};

/**
 * The compositor's horizontal rule. Real broadsides separate blocks with stacked
 * brass rules of differing weight rather than a single hairline, so this renders
 * two or three bars with a hair gap between them.
 */
export function Rule({ weight = 'double', className = '' }: RuleProps) {
    return (
        <div className={`flex flex-col gap-1 ${className}`} aria-hidden="true">
            {bars[weight].map((bar, index) => (
                <div key={index} className={`${bar} bg-ink`} />
            ))}
        </div>
    );
}

/**
 * A centred hairline broken by a lozenge — the printer's ornament used where a
 * full rule would be too heavy, e.g. inside the masthead stack.
 */
export function Ornament({ className = '' }: { className?: string }) {
    return (
        <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
            <div className="h-px flex-1 bg-ink/40" />
            <div className="size-2 shrink-0 rotate-45 bg-ink" />
            <div className="h-px flex-1 bg-ink/40" />
        </div>
    );
}
