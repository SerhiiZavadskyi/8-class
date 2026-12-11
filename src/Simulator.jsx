import { useState } from 'react'
import { presets } from './lessonData'

function parseDecimal(value) {
    const normalized = value.trim().replace(/\s/g, '').replace(',', '.')
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) return null

    const [whole, fraction = ''] = normalized.split('.')
    const allDigits = whole + fraction
    const firstDigit = allDigits.search(/[1-9]/)
    if (firstDigit === -1 || allDigits.length > 24) return null

    const digits = allDigits.slice(firstDigit).replace(/0+$/, '')
    const order = whole.length - firstDigit - 1
    return { digits, order, key: `${digits}e${order}` }
}

const scoredPresets = new Set(presets.map(preset => parseDecimal(preset.value).key))

function formatMantissa(digits, decimalPosition) {
    if (decimalPosition <= 0) return `0,${'0'.repeat(-decimalPosition)}${digits}`
    if (decimalPosition >= digits.length) return digits.padEnd(decimalPosition, '0')
    return `${digits.slice(0, decimalPosition)},${digits.slice(decimalPosition)}`
}

const shiftClass = 'px-3 sm:px-5 py-3 rounded-xl bg-white hover:bg-slate-100 active:scale-95 disabled:opacity-50 font-bold text-slate-800 border border-slate-300 transition shadow-sm'
const bannerClass = 'mt-5 p-3.5 rounded-xl text-sm border'

export default function Simulator({ award, notify }) {
    const [number, setNumber] = useState(() => parseDecimal(presets[0].value))
    const [input, setInput] = useState('')
    const [exponent, setExponent] = useState(0)
    const mantissa = formatMantissa(number.digits, number.order - exponent + 1)
    const minExponent = Math.min(0, number.order) - 1
    const maxExponent = Math.max(0, number.order) + 1

    function load(value) {
        const parsed = parseDecimal(value)
        if (!parsed) {
            notify('Введи додатне десяткове число (до 24 цифр).', '⚠️')
            return
        }
        setNumber(parsed)
        setExponent(0)
    }

    function shift(change) {
        const next = exponent + change
        setExponent(next)
        if (next === number.order && scoredPresets.has(number.key)) {
            award(`sim-${number.key}`, 5, 'Стандартний вигляд знайдено!')
        }
    }

    return (
        <>
            <div className="flex flex-col lg:flex-row gap-3 mb-3">
                <div className="flex flex-wrap gap-2 flex-1">
                    {presets.map(preset => (
                        <button key={preset.value} onClick={() => load(preset.value)} className="px-3 py-2 rounded-xl bg-white hover:bg-cyan-50 border border-slate-300 text-xs sm:text-sm font-math shadow-sm transition">
                            {preset.label}
                        </button>
                    ))}
                </div>
                <form className="flex gap-2" onSubmit={event => {
                    event.preventDefault()
                    load(input)
                }}>
                    <input aria-label="Власне число" inputMode="decimal" value={input} onChange={event => setInput(event.target.value)} placeholder="Напр. 0,0025 або 8400" className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm font-math focus:outline-none focus:border-cyan-500 min-w-0 w-44 sm:w-52 shadow-sm" />
                    <button type="submit" className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 font-bold text-sm text-white shadow-sm transition">Задати</button>
                </form>
            </div>
            <p className="text-xs text-slate-500 mb-6">Знайди стандартний вигляд кожного із чотирьох запропонованих чисел і отримай по 5 XP.</p>

            <div className="bg-slate-50 rounded-3xl p-4 sm:p-8 border-2 border-cyan-200 text-center mb-6 active-glow">
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Поточний запис числа</div>
                <div aria-hidden="true" className="flex items-center justify-center flex-wrap gap-1 my-4 min-h-[72px]">
                    {[...mantissa].map((digit, index) => (
                        <span key={index} className={digit === ','
                            ? 'w-7 h-12 rounded-xl bg-amber-500 text-white font-math text-3xl font-black flex items-center justify-center shadow-md mx-0.5 scale-110'
                            : 'digit-card w-10 sm:w-12 h-12 sm:h-14 rounded-xl bg-white border border-slate-300 shadow-sm font-math text-2xl sm:text-3xl font-bold flex items-center justify-center'}>
                            {digit}
                        </span>
                    ))}
                </div>
                <div className="inline-flex flex-wrap justify-center items-center gap-3 bg-white px-3 sm:px-6 py-3 rounded-2xl border border-slate-200 shadow-sm mt-2 max-w-full">
                    <span className="text-slate-500 text-sm">Запис:</span>
                    <span className="font-math text-xl sm:text-3xl font-extrabold break-all">
                        <span className="text-amber-600">{mantissa}</span> · <span className="text-cyan-600">10<sup className="text-pink-600">{exponent}</sup></span>
                    </span>
                </div>
                <div aria-live="polite">
                    {exponent === number.order && (
                        <p className={`${bannerClass} font-bold bg-emerald-50 text-emerald-800 border-emerald-300`}>
                            ✅ Отримано стандартний вигляд числа! Умова <span className="font-math">1 ≤ {mantissa} &lt; 10</span> виконана. Порядок числа <span className="font-math">n = {exponent}</span>.
                        </p>
                    )}
                    {exponent < number.order && (
                        <p className={`${bannerClass} bg-amber-50 text-amber-900 border-amber-300`}>⚠️ Мантиса більша за 10 або дорівнює 10. Перемісти кому вліво.</p>
                    )}
                    {exponent > number.order && (
                        <p className={`${bannerClass} bg-pink-50 text-pink-900 border-pink-300`}>⚠️ Мантиса менша за 1. Перемісти кому вправо.</p>
                    )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-6">
                    <button onClick={() => shift(1)} disabled={exponent === maxExponent} className={shiftClass}>⬅ Кома вліво (n + 1)</button>
                    <button onClick={() => shift(-1)} disabled={exponent === minExponent} className={shiftClass}>Кома вправо (n − 1) ➡</button>
                </div>
            </div>
        </>
    )
}
