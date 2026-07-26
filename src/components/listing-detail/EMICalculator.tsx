import { useState, useEffect } from 'react'
import { Button } from '../design-system/Button'

const Slider = ({ label, value, display, ...rest }: {
    label: string; value: number; display: string
} & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
        <div className="mb-2 flex justify-between">
            <label className="text-sm text-muted">{label}</label>
            <span className="font-medium text-amber">{display}</span>
        </div>
        <input type="range" value={value} {...rest} className="w-full accent-amber" />
    </div>
)

export const EMICalculator = ({ price = 5000000 }: { price?: number }) => {
    const [amount, setAmount] = useState(Math.round(price * 0.8))
    const [rate, setRate] = useState(8.5)
    const [tenure, setTenure] = useState(20)
    const [emi, setEmi] = useState(0)

    useEffect(() => {
        const r = rate / 12 / 100
        const n = tenure * 12
        const e = amount * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1))
        setEmi(Math.round(e || 0))
    }, [amount, rate, tenure])

    return (
        <div className="rounded-2xl border border-hairline bg-raised p-6">
            <h2 className="mb-6 font-display text-3xl text-linen">EMI calculator</h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-6">
                    <Slider label="Loan amount" value={amount} display={`₹${(amount / 100000).toFixed(1)} L`}
                        min={1000000} max={100000000} step={100000}
                        onChange={(e) => setAmount(Number(e.target.value))} />
                    <Slider label="Interest rate" value={rate} display={`${rate}%`}
                        min={6} max={15} step={0.1}
                        onChange={(e) => setRate(Number(e.target.value))} />
                    <Slider label="Tenure" value={tenure} display={`${tenure} years`}
                        min={1} max={30} step={1}
                        onChange={(e) => setTenure(Number(e.target.value))} />
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-hairline bg-white/3 p-6 text-center">
                    <p className="mb-2 text-sm text-muted">Estimated monthly EMI</p>
                    <p className="mb-6 font-display text-4xl text-linen">₹{emi.toLocaleString('en-IN')}</p>
                    <Button className="w-full">Check loan eligibility</Button>
                    <p className="mt-4 text-xs text-faint">
                        Rates vary with your credit score and bank policy.
                    </p>
                </div>
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
                <h3 className="mb-4 font-display text-lg text-linen">Bank offers</h3>
                <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                    {['HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank'].map((bank) => (
                        <div key={bank} className="min-w-[150px] rounded-xl border border-hairline bg-white/3 p-4 text-center transition-colors hover:border-amber/40">
                            <div className="font-medium text-linen">{bank}</div>
                            <div className="mt-1 text-xs text-amber">8.5% onwards</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
