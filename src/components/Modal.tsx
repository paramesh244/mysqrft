import { X } from 'lucide-react'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface ModalProps {
    isOpen: boolean
    onClose: () => void
    children: React.ReactNode
    title?: string
}

export const Modal = ({ isOpen, onClose, children, title }: ModalProps) => {
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset'
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
        if (isOpen) window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = 'unset'
            window.removeEventListener('keydown', onKey)
        }
    }, [isOpen, onClose])

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div
                        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={title}
                        className="glass-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hairline shadow-deep"
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {title && (
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-surface/80 px-6 py-4 backdrop-blur-md">
                                <h2 className="font-display text-2xl text-linen">{title}</h2>
                                <button
                                    onClick={onClose}
                                    aria-label="Close"
                                    className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-linen"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        )}
                        <div className="p-6">{children}</div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
