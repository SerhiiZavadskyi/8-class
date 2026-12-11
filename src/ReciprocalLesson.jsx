import { IdentifierQuiz, PracticeFilters, PracticeQuiz, RecallQuiz } from './Exercises'
import HyperbolaLab from './HyperbolaLab'
import { LessonNavigation, LessonToast, useLessonProgress } from './lessonProgress'
import { MAX_XP, identifiers, practiceTasks, ranks, recallQuestions, stageNames } from './reciprocalData'

export default function ReciprocalLesson() {
    const { stage, filter, setFilter, toast, lessonRun, xp, award, notify, switchStage, resetAllProgress } = useLessonProgress()
    const rank = ranks.find(item => xp >= item.min)

    return (
      <>
        <div className="cyber-grid" aria-hidden="true" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-5 sm:py-8">

            <a href="/#" className="mb-4 inline-flex rounded-md text-sm font-semibold text-cyan-800 hover:underline">← До змісту</a>

            <header className="glass-panel rounded-3xl p-4 sm:p-6 mb-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl font-black text-white shadow-md shrink-0 border border-cyan-300 font-math">
                        k/x
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider bg-cyan-50 text-cyan-700 rounded-md border border-cyan-200">
                                Алгебра • 8 клас НУШ
                            </span>
                            <span className="px-2.5 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-md border border-indigo-200">
                                Раціональні вирази та функції
                            </span>
                        </div>
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Функція y = k/x, її графік і властивості
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200">
                    <div>
                        <div className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">Статус дослідника</div>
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

            <LessonNavigation stageNames={stageNames} stage={stage} switchStage={switchStage} />

            <main>

                <section hidden={stage !== 1} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-200 font-bold text-xs uppercase tracking-wider">
                            Етап 1 • Актуалізація та життєві ситуації
                        </span>
                        <span className="text-xs text-slate-500">Міжпредметні зв'язки (STEM)</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                        Що таке обернена пропорційність у реальному житті?
                    </h2>
                    <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed">
                        У 6 класі ви вивчали обернено пропорційні величини: <strong>якщо одна величина збільшується у кілька разів, то інша зменшується у стільки ж разів</strong>. У 8 класі ми описуємо цю залежність алгебраїчною функцією!
                    </p>

                    <div className="grid md:grid-cols-3 gap-4 mb-8">
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-cyan-400 shadow-sm transition">
                            <div className="text-xs font-bold text-cyan-600 uppercase mb-1">Фізика • Механіка</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Час руху та швидкість</div>
                            <div className="font-math text-base bg-slate-50 p-2.5 rounded-xl text-cyan-700 font-bold border border-slate-200 mb-2 text-center">
                                t = S / v
                            </div>
                            <p className="text-xs text-slate-600">
                                Відстань між Києвом і Тернополем S = 420 км. Чим швидше їде поїзд (v), тим менше часу (t) він витратить: <span className="font-math font-bold text-slate-800">t = 420 / v</span>.
                            </p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-purple-400 shadow-sm transition">
                            <div className="text-xs font-bold text-purple-600 uppercase mb-1">Фізика (8 клас) • Електрика</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Закон Ома для ділянки кола</div>
                            <div className="font-math text-base bg-slate-50 p-2.5 rounded-xl text-purple-700 font-bold border border-slate-200 mb-2 text-center">
                                I = U / R
                            </div>
                            <p className="text-xs text-slate-600">
                                При сталій напрузі U = 220 В сила струму (I) обернено пропорційна опору провідника (R): <span className="font-math font-bold text-slate-800">I = 220 / R</span>.
                            </p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 shadow-sm transition">
                            <div className="text-xs font-bold text-emerald-600 uppercase mb-1">Геометрія (8 клас) • Площа</div>
                            <div className="font-bold text-slate-900 text-lg mb-2">Сторони прямокутника</div>
                            <div className="font-math text-base bg-slate-50 p-2.5 rounded-xl text-emerald-700 font-bold border border-slate-200 mb-2 text-center">
                                b = S / a
                            </div>
                            <p className="text-xs text-slate-600">
                                Якщо площа прямокутника дорівнює 24 см², то його висота b залежить від основи a за формулою <span className="font-math font-bold text-slate-800">b = 24 / a</span>.
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                            <span className="text-cyan-600">⚡</span> Бліц-перевірка опорних знань (+5 XP за кожну відповідь)
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Пригадай основні поняття про функцію та область допустимих значень (ОДЗ):
                        </p>

                        <RecallQuiz key={lessonRun} questions={recallQuestions} award={award} notify={notify} />
                    </div>

                    <div className="flex justify-end">
                        <button onClick={() => switchStage(2)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition">
                            Перейти до означення та гіперболи →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 2} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-xs uppercase tracking-wider">
                            Етап 2 • Опорний конспект
                        </span>
                        <span className="text-xs text-slate-500">Обернена пропорційність</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                        Означення оберненої пропорційності
                    </h2>

                    <div className="bg-slate-50 rounded-2xl p-6 border-l-4 border-cyan-600 border-y border-r border-slate-200 mb-6">
                        <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-4">
                            <strong className="text-slate-900">Оберненою пропорційністю</strong> називають функцію, яку можна задати формулою вигляду:
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4 bg-white rounded-xl border border-slate-200 shadow-sm mb-4">
                            <div className="font-math text-3xl sm:text-4xl font-extrabold text-slate-900">
                                y = <span className="text-pink-600">k</span> / <span className="text-cyan-600">x</span>
                            </div>
                            <div className="hidden sm:block h-12 w-px bg-slate-200"></div>
                            <div className="text-sm sm:text-base text-slate-700 text-center sm:text-left">
                                де <span className="font-math text-cyan-700 font-bold">x</span> — незалежна змінна (аргумент),<br />
                                <span className="font-math text-pink-600 font-bold">k</span> — задане число, причому <span className="font-math font-bold text-slate-900">k ≠ 0</span> (коефіцієнт оберненої пропорційності).
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
                            <div className="bg-white p-4 rounded-xl border border-slate-200">
                                <div className="font-bold text-cyan-700 mb-1">📈 Назва графіка — ГІПЕРБОЛА</div>
                                <p>Графік функції <span className="font-math font-bold">y = k/x</span> складається з двох симетричних кривих, які називають <strong>вітками гіперболи</strong>. Вони нескінченно наближаються до осей координат, але <strong>ніколи їх не перетинають</strong>!</p>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-slate-200">
                                <div className="font-bold text-amber-700 mb-1">⚠️ Чому k ≠ 0 та x ≠ 0?</div>
                                <p>Якщо <span className="font-math">k = 0</span>, отримаємо <span className="font-math">y = 0</span> (пряма, вісь абсцис). А <span className="font-math">x ≠ 0</span>, бо ділити на нуль не можна, тому точка <span className="font-math">(0; 0)</span> не належить графіку.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-cyan-50/50 rounded-2xl p-6 border border-cyan-200 mb-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                            🔍 Тренажер-розпізнавач: «Чи є функція оберненою пропорційністю?»
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Уважно подивися, де знаходиться змінна <span className="font-math font-bold">x</span> — у чисельнику чи в знаменнику! За кожну правильну відповідь отримаєш +4 XP:
                        </p>

                        <IdentifierQuiz key={lessonRun} items={identifiers} award={award} />
                    </div>

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(1)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(3)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition">
                            Відкрити інтерактивний графопобудовник →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 3} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-bold text-xs uppercase tracking-wider">
                            Етап 3 • Інтерактивне дослідження
                        </span>
                        <span className="text-xs text-slate-500">Динамічна координатна площина</span>
                    </div>

                    <HyperbolaLab key={lessonRun} award={award} />

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(2)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(4)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 font-bold text-white shadow-md transition">
                            Систематизувати властивості функції →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 4} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 font-bold text-xs uppercase tracking-wider">
                            Етап 4 • Систематизація знань
                        </span>
                        <span className="text-xs text-slate-500">Головна шпаргалка 8-класника</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                        Властивості функції y = k / x залежно від знака k
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mb-6">
                        Порівняй поведінку функції при додатних та від'ємних значеннях коефіцієнта <span className="font-math font-bold text-pink-600">k</span>:
                    </p>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm mb-8">
                        <table className="w-full text-left border-collapse bg-white text-sm">
                            <thead>
                                <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                                    <th className="p-4 font-extrabold w-1/3">Властивість функції</th>
                                    <th className="p-4 font-extrabold text-cyan-700 w-1/3 border-l border-slate-200">Якщо k &gt; 0 (напр., y = 6/x)</th>
                                    <th className="p-4 font-extrabold text-rose-700 w-1/3 border-l border-slate-200">Якщо k &lt; 0 (напр., y = -6/x)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-slate-700">
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">1. Область визначення D(y)</td>
                                    <td className="p-4 font-math border-l border-slate-200" colspan="2">
                                        Усі числа, крім нуля: <strong className="text-slate-900">x ≠ 0</strong>, або <strong className="text-slate-900">(-∞; 0) ∪ (0; +∞)</strong>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">2. Область значень E(y)</td>
                                    <td className="p-4 font-math border-l border-slate-200" colspan="2">
                                        Усі числа, крім нуля: <strong className="text-slate-900">y ≠ 0</strong>, або <strong className="text-slate-900">(-∞; 0) ∪ (0; +∞)</strong>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">3. Нулі функції та перетин з осями</td>
                                    <td className="p-4 border-l border-slate-200" colspan="2">
                                        <strong>Нулів немає</strong>. Графік не перетинає ні вісь Ox, ні вісь Oy.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">4. Розташування графіка</td>
                                    <td className="p-4 border-l border-slate-200">
                                        У <strong className="text-cyan-700">I та III</strong> координатних чвертях
                                    </td>
                                    <td className="p-4 border-l border-slate-200">
                                        У <strong className="text-rose-700">II та IV</strong> координатних чвертях
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">5. Знакосталість (знак y)</td>
                                    <td className="p-4 border-l border-slate-200 font-math text-xs sm:text-sm">
                                        y &gt; 0 при x &gt; 0<br />
                                        y &lt; 0 при x &lt; 0
                                    </td>
                                    <td className="p-4 border-l border-slate-200 font-math text-xs sm:text-sm">
                                        y &gt; 0 при x &lt; 0<br />
                                        y &lt; 0 при x &gt; 0
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold text-slate-900 bg-slate-50/60">6. Зростання / Спадання</td>
                                    <td className="p-4 border-l border-slate-200">
                                        <strong className="text-cyan-700">Спадає</strong> на кожному з проміжків <span className="font-math">(-∞; 0)</span> і <span className="font-math">(0; +∞)</span>
                                    </td>
                                    <td className="p-4 border-l border-slate-200">
                                        <strong className="text-rose-700">Зростає</strong> на кожному з проміжків <span className="font-math">(-∞; 0)</span> і <span className="font-math">(0; +∞)</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-2xl mb-6">
                        <div className="font-extrabold text-amber-900 text-base mb-1">
                            ⚠️ Типова помилка на контрольній роботі!
                        </div>
                        <p className="text-sm text-amber-800 leading-relaxed">
                            Не можна писати, що функція <span className="font-math font-bold">y = 6/x</span> спадає на всій області визначення <span className="font-math">(-∞; 0) ∪ (0; +∞)</span>! Перевір: при <span className="font-math">x = -2</span> маємо <span className="font-math">y = -3</span>, а при більшому <span className="font-math">x = 2</span> маємо більше <span className="font-math">y = 3</span>. Тому обов'язково вказуємо слово <strong>«на кожному з проміжків окремо»</strong>: <span className="font-math font-bold">(-∞; 0)</span> і <span className="font-math font-bold">(0; +∞)</span>!
                        </p>
                    </div>

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(3)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(5)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-bold text-white shadow-md transition">
                            Перейти до практикуму (8 завдань) →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 5} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-xs uppercase tracking-wider">
                            Етап 5 • Закріплення знань та вмінь
                        </span>
                        <span className="text-xs text-slate-500">Рівні навчальних досягнень НУШ</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                Тренувальний полігон (8 завдань)
                            </h2>
                            <p className="text-slate-600 text-sm">
                                Обирай рівень складності, розв'язуй задачі та отримуй детальні пояснення.
                            </p>
                        </div>

                        <PracticeFilters filter={filter} setFilter={setFilter} />
                    </div>

                    <PracticeQuiz key={lessonRun} filter={filter} tasks={practiceTasks} retryHint="Не зовсім так. Перевір формулу та спробуй ще раз." award={award} notify={notify} />

                    <div className="flex justify-between">
                        <button onClick={() => switchStage(4)} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-slate-700 transition">
                            ← Назад
                        </button>
                        <button onClick={() => switchStage(6)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 font-bold text-white shadow-md transition">
                            Завершити урок та підбити підсумки →
                        </button>
                    </div>
                </section>

                <section hidden={stage !== 6} className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="inline-block px-3 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-bold text-xs uppercase tracking-wider mb-4">
                        Етап 6 • Рефлексія та оцінювання
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8 items-center">

                        <div className="bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 rounded-3xl border-2 border-cyan-300 shadow-md text-center">
                            <div className="text-5xl mb-3">🏆</div>
                            <h2 className="text-2xl font-black text-slate-900 mb-1">Картка навчальних досягнень</h2>
                            <p className="text-slate-500 text-sm mb-6">Тема: «Функція y = k/x, її графік і властивості» (8 клас)</p>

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

                            <div className="text-sm text-slate-700 bg-cyan-50/70 p-4 rounded-2xl border border-cyan-200 mb-6 text-left"><strong>{rank.heading}</strong> {rank.comment}</div>

                            <button onClick={resetAllProgress} className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-700 border border-slate-300 transition">
                                🔄 Пройти урок ще раз
                            </button>
                        </div>

                        <div>
                            <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                                Самооцінювання за критеріями НУШ:
                            </h3>
                            <p className="text-sm text-slate-600 mb-4">
                                Познач уміння, якими ти впевнено володієш після уроку:
                            </p>

                            <div className="space-y-3 mb-6" key={lessonRun}>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Розпізнаю обернену пропорційність серед інших функцій та вказую її коефіцієнт <span className="font-math font-bold text-pink-600">k</span>.</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Визначаю координатні чверті, у яких розташовані вітки гіперболи, залежно від знака <span className="font-math font-bold">k</span>.</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Умію знаходити коефіцієнт <span className="font-math font-bold">k = x · y</span> за координатами точки, що належить графіку.</span>
                                </label>
                                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:border-cyan-400 transition">
                                    <input type="checkbox" className="mt-1 w-4 h-4 accent-cyan-600 rounded" />
                                    <span className="text-sm text-slate-700">Застосовую властивості спадання/зростання функції <span className="font-math font-bold">y = k/x</span> для порівняння значень функції.</span>
                                </label>
                            </div>

                            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
                                <div className="font-bold text-indigo-800 text-sm mb-1">📚 Дослідницьке домашнє завдання:</div>
                                <p className="text-xs text-slate-700 leading-relaxed">
                                    Побудуй в одній системі координат графіки функцій <span className="font-math font-bold">y = 8 / x</span> та <span className="font-math font-bold">y = x + 2</span>. Знайди координати точок їх перетину графічно і перевір результат алгебраїчно (розв'язавши рівняння <span className="font-math font-bold">8 / x = x + 2</span>).
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
        <LessonToast toast={toast} />
      </>
    )
}
