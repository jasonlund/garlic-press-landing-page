interface ProductLabelProps {
    /** The muted upper line — the catalogue's memory of a part number. */
    collection: string;
    /** The product or component name. */
    name: string;
    className?: string;
}

/**
 * The two-line catalogue label: a small muted collection line above the name.
 * Both lines are the same weight; only size and colour separate them.
 */
export function ProductLabel({ collection, name, className = '' }: ProductLabelProps) {
    return (
        <div className={className}>
            <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">{collection}</p>
            <p className="mt-1 text-base text-navy-900 sm:text-[0.9375rem]">{name}</p>
        </div>
    );
}
