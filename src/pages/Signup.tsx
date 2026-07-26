import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { FormSuccess } from '../components/design-system/FormSuccess'
import { Mail, Lock, User } from 'lucide-react'

const Signup = () => {
    const [sent, setSent] = useState(false)

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Required'),
            email: Yup.string().email('Invalid email address').required('Required'),
            password: Yup.string().min(8, 'Must be at least 8 characters').required('Required'),
            confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match').required('Required'),
        }),
        onSubmit: () => {
            setSent(true)
        },
    })

    return (
        <div className="flex min-h-screen items-center justify-center bg-ink px-4 py-16 sm:px-6">
            <div className="mx-auto w-full max-w-md">
                <div className="mb-8 text-center">
                    <Eyebrow className="justify-center">Join CityHomes</Eyebrow>
                    <h1 className="mt-4 font-display text-4xl text-linen">
                        Find your <span className="italic text-amber">place.</span>
                    </h1>
                    <p className="mt-3 text-sm text-muted">
                        Already have an account?{' '}
                        <Link to="/login" className="text-amber transition-colors hover:text-amber-deep">
                            Sign in
                        </Link>
                    </p>
                </div>

                <div className="rounded-2xl border border-hairline bg-raised p-8">
                    {sent ? (
                        <FormSuccess title="Account created" message="Welcome home — your account is ready." />
                    ) : (
                        <form className="space-y-5" onSubmit={formik.handleSubmit}>
                            <Input
                                id="name"
                                type="text"
                                label="Full Name"
                                icon={<User className="h-4 w-4" />}
                                {...formik.getFieldProps('name')}
                                error={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                            />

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

                            <Input
                                id="confirmPassword"
                                type="password"
                                label="Confirm Password"
                                icon={<Lock className="h-4 w-4" />}
                                {...formik.getFieldProps('confirmPassword')}
                                error={formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : undefined}
                            />

                            <Button type="submit" className="w-full" isLoading={formik.isSubmitting}>
                                Sign up
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Signup
