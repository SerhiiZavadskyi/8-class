import { useEffect, useState } from 'react'
import { IdentifierQuiz, PracticeFilters, PracticeQuiz, RecallQuiz } from './Exercises'
import Simulator from './Simulator'
import { MAX_XP, ranks, stageNames } from './lessonData'

function navClass(active) {
    const base = 'min-w-0 py-2.5 px-1 sm:px-3 rounded-xl font-semibold text-xs sm:text-sm transition-all'
    const appearance = active
        ? 'bg-cyan-600 text-white shadow-md'
        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 shadow-sm'
    return `${base} ${appearance}`
}

export default function App() {
    const [stage, setStage] = useState(1)
    const [filter, setFilter] = useState('all')
    const [points, setPoints] = useState({})
    const [toast, setToast] = useState(null)
    const [lessonRun, setLessonRun] = useState(0)
    const xp = Object.values(points).reduce((total, score) => total + score, 0)
    const rank = ranks.find(item => xp >= item.min)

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

    return (
      <>
        <div className="cyber-grid" aria-hidden="true" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-5 sm:py-8">

            <a href="/#" className="mb-4 inline-flex rounded-md text-sm font-semibold text-cyan-800 hover:underline">
                ← До змісту
            </a>

            <header className="glass-panel rounded-3xl p-4 sm:p-6 mb-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-black text-white shadow-md shrink-0 border border-cyan-300">
                        10<sup className="text-sm">n</sup>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-cyan-50 text-cyan-700 rounded-md border border-cyan-200">
                                Алгебра • 8 клас НУШ
                            </span>
                            <span className="px-2.5 py-0.5 text-xs font-semibold bg-purple-50 text-purple-700 rounded-md border border-purple-200">
                                Степінь із цілим показником
                            </span>
                        </div>
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Стандартний вигляд числа
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200">
                    <div>
                        <div className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">Рівень досягнень</div>
                        <div className="text-sm font-bold text-cyan-700">{rank.title}</div>
                    </div>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <div className="text-center">
                        <div className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">Бали (XP)</div>
                        <div className="text-xl font-black text-amber-600 font-math">
                            {xp} <span className="text-sm font-sans font-normal text-slate-500">/ {MAX_XP}</span>
                        </div>
                    </div>
                </div>
            </header>

            <nav className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6" aria-label="Етапи уроку">
                {stageNames.map((name, index) => (
                    <button key={name} onClick={() => switchStage(index + 1)} aria-current={stage === index + 1 ? "step" : undefined} className={navClass(stage === index + 1)}>
                        {index + 1}. {name}
                    </button>
                ))}
            </nav>

            <main>

                <section hidden={stage !== 1} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-200 font-bold text-xs uppercase tracking-wider">
                            Етап 1 • Актуалізація та проблема
                        </span>
                        <span className="text-xs text-slate-500">Час: ~5 хв</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                        Навіщо алгебрі «наукова нотація» (Scientific Notation)?
                    </h2>
                    <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed">
                        У курсі фізики, хімії та астрономії 8 класу ми постійно стикаємося з константами, які неможливо зручно записати у звичайному десятковому вигляді:
                    </p>

                    <div className="grid md:grid-cols-3 gap-4 mb-8">
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-cyan-400 shadow-sm transition">
                            <div className="text-xs font-bold text-cyan-600 uppercase mb-1">Астрономія</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Швидкість світла у вакуумі</div>
                            <div className="font-math text-sm bg-slate-50 p-2.5 rounded-xl text-emerald-700 font-semibold border border-slate-200 mb-2">
                                c ≈ 300 000 000 м/с
                            </div>
                            <div className="text-xs text-slate-500">Короткий запис: <span className="font-math text-slate-900 font-bold">3 · 10⁸ м/с</span></div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-purple-400 shadow-sm transition">
                            <div className="text-xs font-bold text-purple-600 uppercase mb-1">Хімія (8 клас)</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Стала Авогадро (N<sub>A</sub>)</div>
                            <div className="font-math text-sm bg-slate-50 p-2.5 rounded-xl text-amber-700 font-semibold border border-slate-200 mb-2 break-all">
                                602 200 000 000 000 000 000 000 моль⁻¹
                            </div>
                            <div className="text-xs text-slate-500">Короткий запис: <span className="font-math text-slate-900 font-bold">6,022 · 10²³ моль⁻¹</span></div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-pink-400 shadow-sm transition">
                            <div className="text-xs font-bold text-pink-600 uppercase mb-1">Фізика (8 клас)</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Елементарний заряд (e)</div>
                            <div className="font-math text-sm bg-slate-50 p-2.5 rounded-xl text-pink-700 font-semibold border border-slate-200 mb-2 break-all">
                                0,00000000000000000016 Кл
                            </div>
                            <div className="text-xs text-slate-500">Короткий запис: <span className="font-math text-slate-900 font-bold">1,6 · 10⁻¹⁹ Кл</span></div>
                        </div>
                    </div>

                    <div className="bg-slate-50/90 rounded-2xl p-6 border border-slate-200 mb-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                            <span className="text-cyan-600">⚡</span> Пригадай попередню тему: «Степінь із цілим від'ємним показником»
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Вибери правильні значення для степенів числа 10 (за кожну правильну відповідь +5 XP):
                        </p>

                        <RecallQuiz key={lessonRun} award={award} notify={notify} />
                    </div>

                    <div className="flex justify-end">
                        <button onClick={() => switchStage(2)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition flex items-center gap-2">
                            <span>Перейти до означення та правил</span> <span>→</span>
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 2} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-xs uppercase tracking-wider">
                            Етап 2 • Формування нових знань
                        </span>
                        <span className="text-xs text-slate-500">Опорний конспект</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                        Означення стандартного вигляду числа
                    </h2>

                    <div className="bg-slate-50 rounded-2xl p-6 border-l-4 border-cyan-600 border-y border-r border-slate-200 mb-6">
                        <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-4">
                            <strong className="text-slate-900">Стандартним виглядом числа</strong> називають його запис у вигляді:
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-4 bg-white rounded-xl border border-slate-200 shadow-sm mb-4">
                            <div className="font-math text-3xl sm:text-4xl font-extrabold text-slate-900">
                                <span className="text-amber-600">a</span> · <span className="text-cyan-600">10<sup className="text-pink-600">n</sup></span>
                            </div>
                            <div className="hidden sm:block h-10 w-px bg-slate-200"></div>
                            <div className="text-sm sm:text-base font-math text-slate-700 text-center sm:text-left">
                                де <span className="text-amber-600 font-bold">1 ≤ a &lt; 10</span>,<br />
                                а <span className="text-pink-600 font-bold">n ∈ ℤ</span> (n — ціле число)
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
                            <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                                <span className="text-amber-600 font-bold">Число a</span> (значуща частина, або <em>мантиса</em>) містить <strong className="text-slate-900">рівно одну значущу цифру</strong> (не нуль!) перед десятковою комою.
                            </div>
                            <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                                <span className="text-pink-600 font-bold">Число n</span> називають <strong className="text-slate-900">порядком числа</strong>. Порядок показує, наскільки великим або малим є число.
                            </div>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">Алгоритм запису додатного числа у стандартному вигляді:</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm">
                            <div className="font-bold text-emerald-700 mb-2 flex items-center gap-2">
                                <span>📈</span> Якщо число ≥ 10 (велике)
                            </div>
                            <p className="text-sm text-slate-600 mb-3">
                                Переносимо кому <strong className="text-slate-900">ліворуч</strong> так, щоб перед нею залишилася одна цифра (від 1 до 9). Кількість кроків — це <strong className="text-slate-900">додатний</strong> порядок <span className="font-math text-emerald-700 font-bold">n &gt; 0</span>.
                            </p>
                            <div className="bg-slate-50 p-3 rounded-xl font-math text-sm text-slate-800 border border-slate-200">
                                48 500 = <span className="text-amber-600 font-bold">4,85</span> · 10<sup className="text-emerald-600 font-bold">4</sup><br />
                                <span className="text-xs text-slate-500">Кома перенесена на 4 позиції ліворуч → порядок 4</span>
                            </div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-pink-200 shadow-sm">
                            <div className="font-bold text-pink-700 mb-2 flex items-center gap-2">
                                <span>📉</span> Якщо 0 &lt; число &lt; 1 (мале)
                            </div>
                            <p className="text-sm text-slate-600 mb-3">
                                Переносимо кому <strong className="text-slate-900">праворуч</strong> до першої ненульової цифри. Кількість кроків зі знаком «мінус» — це <strong className="text-slate-900">від'ємний</strong> порядок <span className="font-math text-pink-700 font-bold">n &lt; 0</span>.
                            </p>
                            <div className="bg-slate-50 p-3 rounded-xl font-math text-sm text-slate-800 border border-slate-200">
                                0,00072 = <span className="text-amber-600 font-bold">7,2</span> · 10<sup className="text-pink-600 font-bold">-4</sup><br />
                                <span className="text-xs text-slate-500">Кома перенесена на 4 позиції праворуч → порядок -4</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-cyan-50/50 rounded-2xl p-6 border border-cyan-200 mb-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                            🔍 Перевір розуміння означення: «Сортувальник виразів»
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Натискай на картки нижче, щоб визначити, чи записано число у <strong className="text-slate-900">стандартному вигляді</strong> (перевіряй умову <span className="font-math text-amber-700 font-bold">1 ≤ a &lt; 10</span>):
                        </p>

                        <IdentifierQuiz key={lessonRun} award={award} />
                    </div>

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(1)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(3)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition">
                            Відкрити симулятор зсуву коми →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 3} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-bold text-xs uppercase tracking-wider">
                            Етап 3 • Інтерактивне дослідження
                        </span>
                        <span className="text-xs text-slate-500">Візуалізація порядку числа</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                        Лабораторія: «Зсув коми та порядок числа»
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mb-6">
                        Обери число або введи власне. Переміщуй кому ліворуч чи праворуч і спостерігай, як змінюється мантиса <span className="font-math text-amber-600 font-bold">a</span> та порядок <span className="font-math text-pink-600 font-bold">n</span>, щоб значення виразу залишалося незмінним!
                    </p>

                    <Simulator key={lessonRun} award={award} notify={notify} />

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(2)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(4)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition">
                            Дії над числами та переведення одиниць →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 4} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 font-bold text-xs uppercase tracking-wider">
                            Етап 4 • Поглиблення (Рівень Б та В)
                        </span>
                        <span className="text-xs text-slate-500">Типові завдання НУШ 8 класу</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                        1. Переведення одиниць вимірювання у СІ
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mb-5">
                        У задачах фізики та хімії часто потрібно перевести величину в основні одиниці системи СІ та записати у стандартному вигляді. Натискай на вкладки, щоб розібрати типові випадки:
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs text-cyan-600 font-bold">Кіло- (км, кг, кВт)</div>
                            <div className="font-math text-lg font-bold text-slate-900 my-1">1 км = 10³ м</div>
                            <div className="text-xs text-slate-500 font-math">4,5 км = 4,5 · 10³ м</div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs text-emerald-600 font-bold">Санти- / Мілі- (см, мм)</div>
                            <div className="font-math text-lg font-bold text-slate-900 my-1">1 мм = 10⁻³ м</div>
                            <div className="text-xs text-slate-500 font-math">8 мм = 8 · 10⁻³ м</div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs text-amber-600 font-bold">Мікро- (мкм)</div>
                            <div className="font-math text-lg font-bold text-slate-900 my-1">1 мкм = 10⁻⁶ м</div>
                            <div className="text-xs text-slate-500 font-math">25 мкм = 2,5 · 10⁻⁵ м</div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs text-pink-600 font-bold">Нано- (нм)</div>
                            <div className="font-math text-lg font-bold text-slate-900 my-1">1 нм = 10⁻⁹ м</div>
                            <div className="text-xs text-slate-500 font-math">500 нм = 5 · 10⁻⁷ м</div>
                        </div>
                    </div>

                    <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                        2. Увага на «пастку» при множенні та діленні! ⚠️
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mb-4">
                        Коли ми множимо два числа у стандартному вигляді, добуток мантис може виявитися <strong className="text-slate-900">більшим або рівним 10</strong> (або меншим за 1 при діленні). Тоді результат <strong className="text-slate-900">обов'язково</strong> треба знову привести до стандартного вигляду!
                    </p>

                    <div className="grid md:grid-cols-2 gap-5 mb-6">
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs font-bold uppercase text-cyan-600 mb-2">Приклад 1 • Множення</div>
                            <div className="font-math text-base sm:text-lg text-slate-900 font-bold mb-3">
                                (4 · 10⁵) · (3,5 · 10⁻²)
                            </div>
                            <ol className="text-sm text-slate-700 space-y-2 font-math bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                <li>1) (4 · 3,5) · (10⁵ · 10⁻²) = <span className="text-rose-600 font-bold">14</span> · 10³</li>
                                <li className="text-xs font-sans text-rose-600 font-semibold">⚠️ 14 ≥ 10 — це ще НЕ стандартний вигляд!</li>
                                <li>2) Замінюємо 14 = 1,4 · 10¹:</li>
                                <li className="text-emerald-700 font-bold">1,4 · 10¹ · 10³ = 1,4 · 10⁴</li>
                            </ol>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="text-xs font-bold uppercase text-purple-600 mb-2">Приклад 2 • Ділення</div>
                            <div className="font-math text-base sm:text-lg text-slate-900 font-bold mb-3">
                                (1,8 · 10⁻³) : (6 · 10⁴)
                            </div>
                            <ol className="text-sm text-slate-700 space-y-2 font-math bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                                <li>1) (1,8 : 6) · (10⁻³ : 10⁴) = <span className="text-rose-600 font-bold">0,3</span> · 10⁻⁷</li>
                                <li className="text-xs font-sans text-rose-600 font-semibold">⚠️ 0,3 &lt; 1 — це ще НЕ стандартний вигляд!</li>
                                <li>2) Замінюємо 0,3 = 3 · 10⁻¹:</li>
                                <li className="text-emerald-700 font-bold">3 · 10⁻¹ · 10⁻⁷ = 3 · 10⁻⁸</li>
                            </ol>
                        </div>
                    </div>

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(3)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(5)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-bold text-white shadow-md transition">
                            Перейти до інтерактивного практикуму →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 5} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs uppercase tracking-wider">
                            Етап 5 • Закріплення знань та вмінь
                        </span>
                        <span className="text-xs text-slate-500">Диференційовані завдання НУШ</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                Тренувальний полігон (8 завдань)
                            </h2>
                            <p className="text-slate-600 text-sm">
                                Виконуй завдання різних рівнів складності та заробляй бали XP.
                            </p>
                        </div>
                        <PracticeFilters filter={filter} setFilter={setFilter} />
                    </div>

                    <PracticeQuiz key={lessonRun} filter={filter} award={award} notify={notify} />

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(4)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(6)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 font-bold text-white shadow-md transition">
                            Завершити урок і переглянути результати →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 6} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="inline-block px-3 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-bold text-xs uppercase tracking-wider mb-4">
                        Етап 6 • Рефлексія та оцінювання
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                        <div className="bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 rounded-3xl border-2 border-cyan-300 shadow-md text-center relative overflow-hidden">
                            <div className="text-5xl mb-3">🎓</div>
                            <h2 className="text-2xl font-black text-slate-900 mb-1">Картка навчальних досягнень</h2>
                            <p className="text-slate-500 text-sm mb-6">Тема: «Стандартний вигляд числа» (8 клас)</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                                    <div className="text-xs text-slate-500 uppercase font-bold">Набрано балів</div>
                                    <div className="text-3xl font-black text-amber-600 font-math mt-1">{xp} / {MAX_XP}</div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                                    <div className="text-xs text-slate-500 uppercase font-bold">Рівень НУШ</div>
                                    <div className="text-lg font-extrabold text-cyan-700 mt-2">{rank.level}</div>
                                </div>
                            </div>

                            <div className="text-sm text-slate-700 bg-cyan-50/70 p-4 rounded-2xl border border-cyan-200 mb-6 text-left">{rank.comment}</div>

                            <button onClick={resetAllProgress} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-700 border border-slate-300 transition">
                                🔄 Пройти тренажер ще раз
                            </button>
                        </div>

                        <div>
                            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                                Самооцінювання: «Чи вмію я це робити?»
                            </h3>
                            <p className="text-sm text-slate-600 mb-4">
                                Відміть пункти, які ти впевнено засвоїв(ла) на сьогоднішньому уроці:
                            </p>

                            <div className="space-y-3 mb-6" key={lessonRun}>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Розрізняю, чи записано число у стандартному вигляді (<span className="font-math text-amber-700 font-bold">1 ≤ a &lt; 10</span>).</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Вмію визначати порядок числа <span className="font-math text-pink-700 font-bold">n</span> для великих та малих чисел.</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Можу переводити одиниці вимірювання (мм, мкм, нм, км, т) у СІ у стандартному вигляді.</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Вмію множити та ділити числа у стандартному вигляді й приводити відповідь до стандарту.</span>
                                </label>
                            </div>

                            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
                                <div className="font-bold text-indigo-800 text-sm mb-1">📚 Творче домашнє завдання (на вибір):</div>
                                <p className="text-xs text-slate-700 leading-relaxed">
                                    Знайди в підручнику фізики або хімії 8 класу <strong>3 фізичні чи хімічні сталі</strong>, випиши їх у зошит, вкажи для кожної мантису <span className="font-math font-bold">a</span> та порядок числа <span className="font-math font-bold">n</span>, і порівняй, у скільки разів найбільша з них більша за найменшу.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>


        <div role="status" className="fixed bottom-5 left-5 right-5 z-50 pointer-events-none sm:left-auto">
            {toast && (
                <div className="px-5 py-3.5 rounded-2xl bg-white border border-cyan-300 text-slate-900 font-semibold text-sm shadow-xl flex items-center gap-3">
                    <span aria-hidden="true">{toast.icon}</span>
                    <span>{toast.message}</span>
                </div>
            )}
        </div>
      </>
    )
}
