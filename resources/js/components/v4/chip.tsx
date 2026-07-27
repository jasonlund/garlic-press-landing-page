interface ChipProps {
    /** The quiet upper line — what the number is. */
    label: string;
    /** The value itself. */
    value: string;
}

/**
 * A square accent chip pinned inside an image tile's bottom-left corner. The
 * tile it sits in must be `relative`.
 */
export function Chip({ label, value }: ChipProps) {
    return (
        <div className="absolute bottom-0 left-0 flex size-28 flex-col justify-between rounded-none bg-navy-900 p-4 sm:size-32">
            <p className="text-sm text-white/55 sm:text-[0.8125rem]">{label}</p>
            <p className="text-base tabular-nums text-white sm:text-[0.9375rem]">{value}</p>
        </div>
    );
}
