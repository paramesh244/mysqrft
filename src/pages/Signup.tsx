// import React from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Mail, Lock, User } from 'lucide-react'

const Signup = () => {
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
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2))
        },
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold text-slate-900">Create an account</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Already have an account? <Link to="/login" className="font-medium text-brand-primary hover:text-brand-secondary">Sign in</Link>
                    </p>
                </div>

                <div className="bg-white py-8 px-4 shadow-soft rounded-2xl sm:px-10 border border-slate-100">
                    <form className="space-y-6" onSubmit={formik.handleSubmit}>
                        <Input
                            id="name"
                            type="text"
                            label="Full Name"
                            icon={<User className="w-4 h-4" />}
                            {...formik.getFieldProps('name')}
                            error={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                        />

                        <Input
                            id="email"
                            type="email"
                            label="Email Address"
                            icon={<Mail className="w-4 h-4" />}
                            {...formik.getFieldProps('email')}
                            error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
                        />

                        <Input
                            id="password"
                            type="password"
                            label="Password"
                            icon={<Lock className="w-4 h-4" />}
                            {...formik.getFieldProps('password')}
                            error={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
                        />

                        <Input
                            id="confirmPassword"
                            type="password"
                            label="Confirm Password"
                            icon={<Lock className="w-4 h-4" />}
                            {...formik.getFieldProps('confirmPassword')}
                            error={formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : undefined}
                        />

                        <Button type="submit" className="w-full" isLoading={formik.isSubmitting}>
                            Sign up
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup
