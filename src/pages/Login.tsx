// import React from 'react'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Mail, Lock } from 'lucide-react'

const Login = () => {
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Required'),
            password: Yup.string().required('Required'),
        }),
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2))
        },
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold text-slate-900">Welcome back</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Or <Link to="/signup" className="font-medium text-brand-primary hover:text-brand-secondary">create a new account</Link>
                    </p>
                </div>

                <div className="bg-white py-8 px-4 shadow-soft rounded-2xl sm:px-10 border border-slate-100">
                    <form className="space-y-6" onSubmit={formik.handleSubmit}>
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

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-slate-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-medium text-brand-primary hover:text-brand-secondary">
                                    Forgot your password?
                                </a>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" isLoading={formik.isSubmitting}>
                            Sign in
                        </Button>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-slate-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <Button variant="outline" className="w-full">Google</Button>
                            <Button variant="outline" className="w-full">GitHub</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
