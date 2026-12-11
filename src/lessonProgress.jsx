import { useEffect, useState } from 'react'

function navClass(active) {
    const base = 'min-w-0 py-2.5 px-1 sm:px-3 rounded-xl font-semibold text-xs sm:text-sm transition-all'
    const appearance = active
        ? 'bg-cyan-600 text-white shadow-md'
        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 shadow-sm'
    return `${base} ${appearance}`
}

export function useLessonProgress() {
    const [stage, setStage] = useState(1)
    const [filter, setFilter] = useState('all')
    const [points, setPoints] = useState({})
    const [toast, setToast] = useState(null)
    const [lessonRun, setLessonRun] = useState(0)
    const xp = Object.values(points).reduce((total, score) => total + score, 0)

    useEffect(() => {
        if (!toast) return
        const timer = window.setTimeout(() => setToast(null), 3200)
        return () => window.clearTimeout(timer)
    }, [toast])

    function notify(message, icon = '✨') {
        setToast({ message, icon })
    }

    function award(id, score, message) {
        if (id in points) return
        setPoints(current => ({ ...current, [id]: score }))
        notify(message)
    }

    function switchStage(next) {
        setStage(next)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function resetAllProgress() {
        setPoints({})
        setFilter('all')
        setLessonRun(run => run + 1)
        switchStage(1)
        notify('Прогрес скинуто. Можна проходити урок заново!', '🔄')
    }

    return { stage, filter, setFilter, toast, lessonRun, xp, award, notify, switchStage, resetAllProgress }
}

export function LessonNavigation({ stageNames, stage, switchStage }) {
    return (
        <nav className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6" aria-label="Етапи уроку">
            {stageNames.map((name, index) => (
                <button key={name} onClick={() => switchStage(index + 1)} aria-current={stage === index + 1 ? "step" : undefined} className={navClass(stage === index + 1)}>
                    {index + 1}. {name}
                </button>
            ))}
        </nav>
    )
}

export function LessonToast({ toast }) {
    return (
        <div role="status" className="fixed bottom-5 left-5 right-5 z-50 pointer-events-none sm:left-auto">
            {toast && (
                <div className="px-5 py-3.5 rounded-2xl bg-white border border-cyan-300 text-slate-900 font-semibold text-sm shadow-xl flex items-center gap-3">
                    <span aria-hidden="true">{toast.icon}</span>
                    <span>{toast.message}</span>
                </div>
            )}
        </div>
    )
}
