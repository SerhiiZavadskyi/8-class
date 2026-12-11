import { useEffect, useId, useRef, useState } from 'react'
import { EXPLORATION_XP } from './reciprocalData'

const controlPoints = [-6, -3, -2, -1, 1, 2, 3, 6]
const coefficients = [-8, -4, 2, 6, 12]
const pointXValues = Array.from({ length: 32 }, (_, index) => (index < 16 ? index - 16 : index - 15) / 2)
const kValues = Array.from({ length: 24 }, (_, index) => index < 12 ? index - 12 : index - 11)

function formatNumber(value) {
    return Number(value.toFixed(2)).toLocaleString('uk-UA')
}

function drawHyperbola(canvas, k, x, size) {
    const context = canvas.getContext('2d')
    if (!context) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = canvas.height = Math.round(size * dpr)
    context.scale(dpr, dpr)

    const center = size / 2
    const y = k / x
    const range = Math.max(10, Math.ceil(Math.abs(y)) + 1)
    const scale = center / range
    const pixelX = value => center + value * scale
    const pixelY = value => center - value * scale

    context.strokeStyle = '#e2e8f0'
    context.beginPath()
    for (let i = -range; i <= range; i++) {
        const horizontal = pixelX(i)
        const vertical = pixelY(i)
        context.moveTo(horizontal, 0)
        context.lineTo(horizontal, size)
        context.moveTo(0, vertical)
        context.lineTo(size, vertical)
    }
    context.stroke()

    context.strokeStyle = '#334155'
    context.lineWidth = 2
    context.beginPath()
    context.moveTo(0, center)
    context.lineTo(size - 2, center)
    context.moveTo(size - 10, center - 5)
    context.lineTo(size - 2, center)
    context.lineTo(size - 10, center + 5)
    context.moveTo(center, size)
    context.lineTo(center, 2)
    context.moveTo(center - 5, 10)
    context.lineTo(center, 2)
    context.lineTo(center + 5, 10)
    context.stroke()

    context.textAlign = 'center'
    context.fillStyle = '#94a3b8'
    context.font = '700 18px Inter, sans-serif'
    context.fillText('I', size * 0.75, size * 0.25)
    context.fillText('II', size * 0.25, size * 0.25)
    context.fillText('III', size * 0.25, size * 0.75)
    context.fillText('IV', size * 0.75, size * 0.75)
    context.fillStyle = '#0f172a'
    context.font = '700 12px JetBrains Mono, monospace'
    context.fillText('x', size - 10, center + 17)
    context.fillText('y', center + 12, 14)
    context.fillText('0', center - 9, center + 14)
    context.fillText('1', pixelX(1), center + 14)
    context.fillText('1', center - 9, pixelY(1) - 3)

    context.strokeStyle = k > 0 ? '#0284c7' : '#e11d48'
    context.lineWidth = 3
    const firstX = Math.abs(k) / range
    for (const sign of [-1, 1]) {
        context.beginPath()
        context.moveTo(pixelX(sign * firstX), pixelY(k / (sign * firstX)))
        for (let step = 1; step <= 400; step++) {
            const branchX = sign * (firstX + (range - firstX) * step / 400)
            context.lineTo(pixelX(branchX), pixelY(k / branchX))
        }
        context.stroke()
    }

    const pointX = pixelX(x)
    const pointY = pixelY(y)
    context.strokeStyle = '#059669'
    context.lineWidth = 1.5
    context.setLineDash([4, 4])
    context.beginPath()
    context.moveTo(pointX, center)
    context.lineTo(pointX, pointY)
    context.lineTo(center, pointY)
    context.stroke()
    context.setLineDash([])

    context.beginPath()
    context.arc(pointX, pointY, 5, 0, Math.PI * 2)
    context.fillStyle = '#059669'
    context.fill()
    context.strokeStyle = '#fff'
    context.stroke()
    context.fillStyle = '#065f46'
    context.fillText('M', pointX + (x > 0 ? -13 : 13), pointY + (y > 0 ? 16 : -9))
}

function HyperbolaGraph({ k, x, quadrants }) {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        function redraw() {
            const size = canvas.clientWidth
            if (size > 0) drawHyperbola(canvas, k, x, size)
        }

        const observer = new ResizeObserver(redraw)
        observer.observe(canvas)
        redraw()
        return () => observer.disconnect()
    }, [k, x])

    return (
        <div className="lg:col-span-7 bg-white rounded-2xl border-2 border-slate-200 shadow-inner overflow-hidden relative mx-auto w-full max-w-[480px]">
            <canvas
                ref={canvasRef}
                className="block w-full aspect-square"
                role="img"
                aria-label={`Графік y = ${k} / x у чвертях ${quadrants}. Точка M(${formatNumber(x)}; ${formatNumber(k / x)}).`}
            />
            <div className="absolute top-3 left-3 bg-white/90 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-math text-slate-700 shadow-sm">
                Координатні чверті: <strong className={k > 0 ? 'text-cyan-700' : 'text-rose-700'}>{quadrants}</strong>
            </div>
        </div>
    )
}

export default function HyperbolaLab({ award }) {
    const [k, setK] = useState(6)
    const [x, setX] = useState(2)
    const kId = useId()
    const xId = useId()
    const quadrants = k > 0 ? 'I та III' : 'II та IV'
    const appearance = k > 0 ? 'bg-cyan-50 border-cyan-200 text-cyan-950' : 'bg-rose-50 border-rose-200 text-rose-950'

    function chooseK(value) {
        setK(value)
        const sign = value > 0 ? 'k > 0' : 'k < 0'
        award(`explore-${sign}`, EXPLORATION_XP, `Досліджено випадок ${sign}!`)
    }

    return (
        <>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Лабораторія гіперболи: <span className="font-math text-cyan-700">y = {k} / x</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-6">
                Змінюй коефіцієнт <strong className="font-math text-pink-600">k</strong> і рухай точку M, щоб дослідити вітки гіперболи.
            </p>
            <div className="grid lg:grid-cols-12 gap-6 items-start mb-6">
                <HyperbolaGraph k={k} x={x} quadrants={quadrants} />

                <div className="lg:col-span-5 min-w-0 space-y-4">
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <label htmlFor={kId} className="text-sm font-bold">Коефіцієнт <span className="font-math text-pink-600">k</span></label>
                            <output htmlFor={kId} className="font-math text-xl font-black text-pink-600 bg-white px-3 py-0.5 rounded-lg border border-slate-200">{k}</output>
                        </div>
                        <input
                            id={kId}
                            type="range"
                            min={0}
                            max={kValues.length - 1}
                            value={kValues.indexOf(k)}
                            aria-valuetext={String(k)}
                            onChange={event => chooseK(kValues[event.target.valueAsNumber])}
                            className="w-full accent-cyan-600 cursor-pointer mb-3"
                        />
                        <div className="flex flex-wrap gap-1.5">
                            {coefficients.map(value => (
                                <button
                                    key={value}
                                    onClick={() => chooseK(value)}
                                    aria-pressed={k === value}
                                    className={`px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-math font-bold ${value > 0 ? 'text-cyan-700 hover:bg-cyan-50' : 'text-rose-700 hover:bg-rose-50'}`}
                                >
                                    k = {value}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <label htmlFor={xId} className="text-sm font-bold">Абсциса точки <span className="font-math text-emerald-700">M(x; y)</span></label>
                            <output htmlFor={xId} className="font-math text-sm font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                                M({formatNumber(x)}; {formatNumber(k / x)})
                            </output>
                        </div>
                        <input
                            id={xId}
                            type="range"
                            min={0}
                            max={pointXValues.length - 1}
                            value={pointXValues.indexOf(x)}
                            aria-valuetext={formatNumber(x)}
                            onChange={event => setX(pointXValues[event.target.valueAsNumber])}
                            className="w-full accent-emerald-600 cursor-pointer"
                        />
                        <p className="text-xs text-slate-500 mt-2">
                            Добуток координат кожної точки гіперболи дорівнює <strong className="font-math text-slate-800">x · y = k</strong>.
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                        <table className="w-full text-center font-math text-xs border-collapse">
                            <caption className="text-left text-xs font-bold uppercase text-slate-500 mb-2">Таблиця контрольних точок</caption>
                            <tbody>
                                <tr className="bg-slate-100 border-b border-slate-200">
                                    <th scope="row" className="p-1.5 border-r border-slate-200">x</th>
                                    {controlPoints.map(value => <td key={value} className="p-1.5">{value}</td>)}
                                </tr>
                                <tr className="font-bold text-cyan-700">
                                    <th scope="row" className="p-1.5 border-r border-slate-200 bg-slate-50">y</th>
                                    {controlPoints.map(value => <td key={value} className="p-1.5">{formatNumber(k / value)}</td>)}
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${appearance}`}>
                        <strong>Висновок при k = {k}:</strong> Вітки гіперболи лежать у <strong>{quadrants} чвертях</strong>.
                        На кожному з проміжків <span className="font-math">(−∞; 0)</span> і <span className="font-math">(0; +∞)</span> функція <strong>{k > 0 ? 'спадає' : 'зростає'}</strong>.
                    </p>
                </div>
            </div>
        </>
    )
}
