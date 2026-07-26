import React from 'react'
import { cn } from './Button'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    /** Constrain and center the inner content. Default true. */
    container?: boolean
    /** Vertical rhythm. */
    spacing?: 'sm' | 'md' | 'lg'
    as?: 'section' | 'div' | 'footer' | 'header'
}

const spacingMap = {
    sm: 'py-14 md:py-20',
    md: 'py-20 md:py-28',
    lg: 'py-28 md:py-40',
}

/**
 * Consistent page-section wrapper — handles vertical rhythm and the
 * centered content container so every section shares the same measure.
 */
export const Section = ({
    container = true,
    spacing = 'md',
    as = 'section',
    className,
    children,
    ...props
}: SectionProps) => {
    const Tag = as
    return (
        <Tag className={cn(spacingMap[spacing], className)} {...props}>
            {container ? (
                <div className="mx-auto w-full max-w-7xl px-6 md:px-10">{children}</div>
            ) : (
                children
            )}
        </Tag>
    )
}
