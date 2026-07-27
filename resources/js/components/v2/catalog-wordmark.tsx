interface CatalogWordmarkProps {
    /** Renders the stamp in white for use on the navy footer. */
    inverted?: boolean;
}

/**
 * The catalog stamp: the brand name set on two lines inside a hairline
 * rectangle, with an internal rule dividing them. Used in the masthead and
 * repeated in the footer the way a mail-order house repeats its imprint.
 */
export function CatalogWordmark({ inverted = false }: CatalogWordmarkProps) {
    const edge = inverted ? 'border-white text-white' : 'border-navy-900 text-navy-900';

    return (
        <div className={`inline-block border text-[0.8125rem]/4 font-bold tracking-[0.06em] uppercase ${edge}`}>
            <div className="px-3 py-2">Lagerstrom</div>
            <div className={`border-t px-3 py-2 ${inverted ? 'border-white' : 'border-navy-900'}`}>Home Goods</div>
        </div>
    );
}
