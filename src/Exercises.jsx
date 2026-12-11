import { useState } from 'react'
import { identifiers, levels, practice, recallQuestions } from './lessonData'

function answerClass(selected, correct) {
    if (!selected) return 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
    return correct
        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
        : 'bg-rose-50 border-rose-400 text-rose-800'
}

export function RecallQuiz({ questions = recallQuestions, award, notify }) {
    const [answers, setAnswers] = useState({})

    function choose(question, option) {
        setAnswers(current => ({ ...current, [question.expression]: option }))
        if (option === question.correct) {
            award(`recall-${question.expression}`, 5, question.success ?? 'Правильно пригадано властивість степеня!')
        } else {
            notify(question.hint, '⚠️')
        }
    }

    return (
        <div className="grid sm:grid-cols-3 gap-4">
            {questions.map(question => {
                const selected = answers[question.expression]
                return (
                    <div key={question.expression} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <div className="font-math text-lg font-bold text-cyan-700 mb-3">{question.expression}</div>
                        <div className="space-y-2">
                            {question.options.map((option, index) => (
                                <button
                                    key={option}
                                    disabled={selected !== undefined}
                                    onClick={() => choose(question, index)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-math border transition ${answerClass(selected === index, index === question.correct)}`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export function IdentifierQuiz({ items = identifiers, award }) {
    const [answers, setAnswers] = useState({})

    function choose(item, choice) {
        setAnswers(current => ({ ...current, [item.expression]: choice }))
        if (choice === item.standard) award(`id-${item.expression}`, 4, 'Точний аналіз виразу!')
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map(item => {
                const choice = answers[item.expression]
                const correct = choice === item.standard
                const appearance = choice === undefined ? 'bg-white border-slate-200'
                    : correct ? 'bg-emerald-50 border-emerald-400' : 'bg-rose-50 border-rose-400'
                return (
                    <div key={item.expression} className={`p-4 rounded-xl border shadow-sm flex flex-col justify-between ${appearance}`}>
                        <div className="font-math text-lg font-bold text-slate-900 mb-3 text-center py-2 bg-slate-50 border border-slate-100 rounded-lg">
                            {item.expression === '4 · 10^0,5' ? <>4 · 10<sup>0,5</sup></> : item.expression}
                        </div>
                        {choice === undefined ? (
                            <div className="flex gap-2">
                                <button onClick={() => choose(item, true)} className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 text-xs font-bold border border-slate-200 transition">Так ✅</button>
                                <button onClick={() => choose(item, false)} className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-xs font-bold border border-slate-200 transition">Ні ❌</button>
                            </div>
                        ) : (
                            <p role="status" className={`mt-2 text-xs font-semibold ${correct ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {correct ? '✔️ Вірно!' : '❌ Помилка!'} {item.reason}
                            </p>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export function PracticeFilters({ filter, setFilter }) {
    const filters = [['all', 'Усі'], ...Object.entries(levels).map(([key, level]) => [key, level.label])]
    return (
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 self-start">
            {filters.map(([key, label]) => (
                <button
                    key={key}
                    onClick={() => setFilter(key)}
                    aria-pressed={filter === key}
                    className={`px-2 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition ${filter === key ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                    {label}
                </button>
            ))}
        </div>
    )
}

export function PracticeQuiz({ filter, tasks = practice, retryHint = 'Не зовсім так. Перевір мантису й показник степеня та спробуй ще раз.', award, notify }) {
    const [answers, setAnswers] = useState({})
    const visibleTasks = filter === 'all' ? tasks : tasks.filter(task => task.level === filter)

    function choose(task, option) {
        setAnswers(current => ({ ...current, [task.id]: [...(current[task.id] ?? []), option] }))
        if (option === task.correct) {
            award(task.id, task.xp, 'Завдання виконано бездоганно!')
        } else {
            notify(retryHint, '🤔')
        }
    }

    return (
        <div className="space-y-4 mb-6">
            {visibleTasks.map(task => {
                const level = levels[task.level]
                const attempts = answers[task.id] ?? []
                const solved = attempts.includes(task.correct)
                return (
                    <div key={task.id} className={`bg-white p-5 rounded-2xl border shadow-sm transition ${solved ? 'border-emerald-400' : 'border-slate-200'}`}>
                        <div className="flex items-center justify-between gap-2 mb-3">
                            <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${level.className}`}>{task.levelLabel ?? level.label}</span>
                            <span className="text-xs font-math font-bold text-amber-600">+{task.xp} XP</span>
                        </div>
                        <div className="text-slate-900 font-semibold mb-4">{task.question}</div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                            {task.options.map((option, index) => (
                                <button
                                    key={option}
                                    disabled={solved || attempts.includes(index)}
                                    onClick={() => choose(task, index)}
                                    className={`px-4 py-2.5 rounded-xl border text-left font-math text-sm transition ${answerClass(attempts.includes(index), index === task.correct)}`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                        {solved && (
                            <p role="status" className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-math">
                                ✅ Розв’язання: {task.explanation}
                            </p>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
