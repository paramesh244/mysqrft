import React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'glass' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    isLoading?: boolean
}

export const buttonVariants = {
    // Warm amber pill — the primary "lights on" action
    primary: 'bg-amber text-ink font-semibold hover:bg-amber-deep shadow-[0_0_32px_-8px_rgba(242,200,121,0.5)] border border-transparent',
    // Ivory pill for CTAs sitting over photography (ELYSE "Book a visit")
    secondary: 'bg-linen text-ink font-semibold hover:bg-white border border-transparent',
    ghost: 'bg-transparent text-muted hover:text-linen hover:bg-white/5',
    glass: 'glass text-linen hover:bg-white/10',
    outline: 'bg-transparent border border-hairline text-linen hover:border-amber/60 hover:text-amber',
}

export const buttonSizes = {
    sm: 'h-9 px-4 text-xs tracking-wide',
    md: 'h-11 px-6 text-sm tracking-wide',
    lg: 'h-14 px-9 text-[15px] tracking-wide',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {

        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none',
                    buttonVariants[variant],
                    buttonSizes[size],
                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading ? (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : null}
                {children}
            </button>
        )
    }
)

Button.displayName = 'Button'
