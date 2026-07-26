import React from 'react'
import { cn } from './Button'

interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** Render a short leading rule before the label. */
    rule?: boolean
}

/**
 * Small uppercase tracked label used above headings — the quiet
 * structural counterpoint to the oversized editorial serif.
 */
export const Eyebrow = ({ rule = true, className, children, ...props }: EyebrowProps) => (
    <span
        className={cn(
            'inline-flex max-w-full items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-amber/90 md:tracking-[0.28em]',
            className
        )}
        {...props}
    >
        {rule && <span className="h-px w-8 bg-amber/50" aria-hidden />}
        {children}
    </span>
)
