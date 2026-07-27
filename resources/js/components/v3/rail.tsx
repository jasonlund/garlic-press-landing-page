import type { ReactNode } from 'react';

/**
 * The two-column label rail: a fixed 176px column for the section label and a
 * fluid body column for everything else. Collapses to a single column below
 * `md`, where the label stacks above the body as a short flush-left row.
 */
export const railGrid = 'grid grid-cols-1 gap-8 md:grid-cols-[176px_1fr]';

export type RailTone = 'light' | 'dark';

const toneStyles: Record<RailTone, { rule: string; muted: string }> = {
    light: { rule: 'border-navy-900/20', muted: 'text-navy-900/60' },
    dark: { rule: 'border-sage-50/25', muted: 'text-sage-50/60' },
};

interface RailLabelProps {
    /** Two-digit section index, set in the rail above the label. */
    index: string;
    label: string;
    tone?: RailTone;
}

export function RailLabel({ index, label, tone = 'light' }: RailLabelProps) {
    return (
        <div className={`flex gap-4 md:flex-col ${toneStyles[tone].muted}`}>
            <p className="text-base uppercase tabular-nums">{index}</p>
            <p className="text-base text-pretty uppercase">{label}</p>
        </div>
    );
}

interface SectionHeaderProps {
    title: string;
    /** Right-aligned link sitting on the same baseline as the heading. */
    action?: { name: string; href: string };
    tone?: RailTone;
}

export function SectionHeader({ title, action, tone = 'light' }: SectionHeaderProps) {
    return (
        <div className="flex items-baseline justify-between gap-x-8">
            <h2 className="max-w-[40ch] font-swiss-display text-2xl font-medium text-balance uppercase sm:text-3xl">
                {title}
            </h2>

            {action ? (
                <p className={`shrink-0 text-base uppercase sm:text-sm ${toneStyles[tone].muted}`}>
                    <a href={action.href} className="underline-offset-4 hover:underline">
                        {action.name}
                    </a>
                </p>
            ) : null}
        </div>
    );
}

interface RailSectionProps {
    id?: string;
    index: string;
    label: string;
    tone?: RailTone;
    /** Background utilities for the full-bleed band behind the section. */
    background?: string;
    children: ReactNode;
}

/**
 * A standard page section: hairline rule at the top edge of the container, the
 * label in the rail, everything else in the body column, all top-aligned.
 */
export function RailSection({
    id,
    index,
    label,
    tone = 'light',
    background = 'bg-sage-50',
    children,
}: RailSectionProps) {
    return (
        <section id={id} className={`scroll-mt-4 py-16 sm:py-24 ${background}`}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className={`${railGrid} border-t ${toneStyles[tone].rule} pt-6`}>
                    <RailLabel index={index} label={label} tone={tone} />
                    <div>{children}</div>
                </div>
            </div>
        </section>
    );
}
