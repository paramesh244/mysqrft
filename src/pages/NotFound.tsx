import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { buttonVariants, buttonSizes, cn } from '../components/design-system/Button'

const NotFound = () => (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <Eyebrow className="justify-center">Lost your way</Eyebrow>
        <h1 className="mt-6 font-display text-6xl text-linen md:text-8xl">
            No home <span className="italic text-amber">here.</span>
        </h1>
        <p className="mt-5 max-w-md text-muted">
            The page you're looking for has moved on. Let's get you back to somewhere warm.
        </p>
        <Link
            to="/"
            className={cn(
                'mt-10 inline-flex items-center gap-2 rounded-full',
                buttonVariants['primary'],
                buttonSizes['lg']
            )}
        >
            Back home
            <ArrowUpRight className="h-4 w-4" />
        </Link>
    </div>
)

export default NotFound
