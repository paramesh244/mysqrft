import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { FormSuccess } from '../components/design-system/FormSuccess'
import { Mail, Lock } from 'lucide-react'

const Login = () => {
    const [sent, setSent] = useState(false)

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Required'),
            password: Yup.string().required('Required'),
        }),
        onSubmit: () => {
            setSent(true)
        },
    })

    return (
        <div className="flex min-h-screen items-center justify-center bg-ink px-4 py-16 sm:px-6">
            <div className="mx-auto w-full max-w-md">
                <div className="mb-8 text-center">
                    <Eyebrow className="justify-center">Welcome back</Eyebrow>
                    <h1 className="mt-4 font-display text-4xl text-linen">
                        Come <span className="italic text-amber">home.</span>
                    </h1>
                    <p className="mt-3 text-sm text-muted">
                        New here?{' '}
                        <Link to="/signup" className="text-amber transition-colors hover:text-amber-deep">
                            Create an account
                        </Link>
                    </p>
                </div>

                <div className="rounded-2xl border border-hairline bg-raised p-8">
                    {sent ? (
                        <FormSuccess title="Signed in" message="Welcome back — taking you to your homes." />
                    ) : (
                        <>
                            <form className="space-y-5" onSubmit={formik.handleSubmit}>
                                <Input
                                    id="email"
                                    type="email"
                                    label="Email Address"
                                    icon={<Mail className="h-4 w-4" />}
                                    {...formik.getFieldProps('email')}
                                    error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
                                />

                                <Input
                                    id="password"
                                    type="password"
                                    label="Password"
                                    icon={<Lock className="h-4 w-4" />}
                                    {...formik.getFieldProps('password')}
                                    error={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
                                />

                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 text-muted">
                                        <input
                                            id="remember-me"
                                            name="remember-me"
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-hairline bg-white/3 text-amber accent-amber focus:ring-amber/40"
                                        />
                                        Remember me
                                    </label>
                                    <a href="#" className="text-amber transition-colors hover:text-amber-deep">
                                        Forgot password?
                                    </a>
                                </div>

                                <Button type="submit" className="w-full" isLoading={formik.isSubmitting}>
                                    Sign in
                                </Button>
                            </form>

                            <div className="mt-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-hairline" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase tracking-[0.2em]">
                                        <span className="bg-raised px-3 text-faint">Or continue with</span>
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-2 gap-3">
                                    <Button variant="outline" className="w-full">Google</Button>
                                    <Button variant="outline" className="w-full">GitHub</Button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Login
