import * as React from "react";

/**
 * Shared section heading used across the tour details page.
 * Renders a small gold pre-label, a large display title, an optional
 * gold rule, and an optional subtitle / right-aligned action slot.
 */
export function SectionHeading({
    pre,
    title,
    subtitle,
    align = "left",
    action,
    className,
}: {
    pre?: string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    align?: "left" | "center";
    action?: React.ReactNode;
    className?: string;
}) {
    const centered = align === "center";
    return (
        <div
            className={[
                "flex flex-col gap-3",
                centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
                className ?? "",
            ].join(" ")}
        >
            <div className={centered ? "max-w-2xl" : "max-w-3xl"}>
                {pre ? (
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-px w-8 bg-accent" />
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
                            {pre}
                        </span>
                    </div>
                ) : null}
                <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-foreground md:text-4xl">
                    {title}
                </h2>
                {subtitle ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {subtitle}
                    </p>
                ) : null}
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
        </div>
    );
}
