import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface FormSuccessProps {
    title?: string
    message?: string
}

/**
 * Shared confirmation panel shown in place of a form after a successful
 * submit — replaces the old alert() calls with something calm and on-brand.
 */
export const FormSuccess = ({
    title = 'Request received',
    message = "Thank you — one of our home advisors will reach out shortly.",
}: FormSuccessProps) => (
    <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center py-8 text-center"
    >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber/15 text-amber glow-amber">
            <Check className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl text-linen">{title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{message}</p>
    </motion.div>
)
