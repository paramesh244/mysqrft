import React from 'react'
import { cn } from './Button' // Reusing cn

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    icon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, icon, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-xs font-medium uppercase tracking-[0.14em] text-muted mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-faint">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        className={cn(
                            'w-full rounded-xl border bg-white/3 px-4 py-3 text-sm text-linen transition-all duration-200 placeholder:text-faint focus:bg-white/5 focus:outline-none focus:border-amber/60 focus:ring-4 focus:ring-amber/10',
                            icon ? 'pl-11' : '',
                            error ? 'border-red-400/70 focus:border-red-400 focus:ring-red-500/10' : 'border-hairline',
                            className
                        )}
                        {...props}
                    />
                </div>
                {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
            </div>
        )
    }
)

Input.displayName = 'Input'
