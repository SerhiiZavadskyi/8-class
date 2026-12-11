export const stageNames = ['Актуалізація', 'Теорія', 'Симулятор', 'Дії та одиниці', 'Практикум', 'Підсумок']
export const presets = [
  { value: '5970000', label: '5 970 000' },
  { value: '0.000042', label: '0,000042' },
  { value: '345.8', label: '345,8' },
  { value: '0.0905', label: '0,0905' },
]

export const recallQuestions = [
  { expression: '10⁻³ = ?', options: ['-30', '0,001', '-0,001'], correct: 1, hint: '10⁻³ = 1 / 10³ = 0,001.' },
  { expression: '10⁰ = ?', options: ['0', '10', '1'], correct: 2, hint: 'Будь-яке ненульове число в нульовому степені дорівнює 1.' },
  { expression: '10⁴ · 10⁻⁶ = ?', options: ['10⁻²', '10⁻¹⁰', '10²'], correct: 0, hint: 'Додай показники степенів: 4 + (−6) = −2.' },
]

export const identifiers = [
  { expression: '3,8 · 10⁵', standard: true, reason: 'Мантиса 3,8 належить проміжку [1; 10), а 5 є цілим числом.' },
  { expression: '0,72 · 10⁴', standard: false, reason: 'Мантиса 0,72 менша за 1. Правильний запис: 7,2 · 10³.' },
  { expression: '12,4 · 10⁻³', standard: false, reason: 'Мантиса 12,4 більша за 10. Правильний запис: 1,24 · 10⁻².' },
  { expression: '1 · 10⁰', standard: true, reason: 'Мантиса може дорівнювати 1, а порядок може дорівнювати 0.' },
  { expression: '9,9 · 10⁻⁷', standard: true, reason: 'Мантиса 9,9 менша за 10, а порядок −7 є цілим числом.' },
  { expression: '4 · 10^0,5', standard: false, reason: 'Порядок числа має бути цілим, а 0,5 не є цілим числом.' },
]

export const levels = {
  medium: { label: 'Середній', className: 'bg-sky-50 text-sky-700 border-sky-200' },
  sufficient: { label: 'Достатній', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  high: { label: 'Високий', className: 'bg-purple-50 text-purple-700 border-purple-200' },
}

export const practice = [
  {
    id: 'large-number', level: 'medium', xp: 5,
    question: 'Запиши 72 000 у стандартному вигляді.',
    options: ['72 · 10³', '7,2 · 10⁴', '7,2 · 10⁻⁴', '0,72 · 10⁵'], correct: 1,
    explanation: 'Кому переносимо на 4 позиції вліво: 72 000 = 7,2 · 10⁴.',
  },
  {
    id: 'small-number', level: 'medium', xp: 5,
    question: 'Запиши 0,00056 у стандартному вигляді.',
    options: ['5,6 · 10⁻⁵', '56 · 10⁻⁵', '5,6 · 10⁴', '5,6 · 10⁻⁴'], correct: 3,
    explanation: 'Кому переносимо на 4 позиції вправо: 0,00056 = 5,6 · 10⁻⁴.',
  },
  {
    id: 'number-order', level: 'medium', xp: 6,
    question: 'Визнач порядок числа 0,083.',
    options: ['−2', '−3', '2', '8'], correct: 0,
    explanation: '0,083 = 8,3 · 10⁻², тому порядок числа дорівнює −2.',
  },
  {
    id: 'millimetres', level: 'sufficient', xp: 7,
    question: 'Вирази 45 мм у метрах і запиши результат у стандартному вигляді.',
    options: ['4,5 · 10⁻³ м', '45 · 10⁻³ м', '4,5 · 10⁻² м', '4,5 · 10² м'], correct: 2,
    explanation: '45 мм = 45 · 10⁻³ м = 4,5 · 10⁻² м.',
  },
  {
    id: 'product', level: 'sufficient', xp: 8,
    question: 'Обчисли (4 · 10⁵) · (3 · 10⁻²).',
    options: ['12 · 10³', '1,2 · 10⁴', '1,2 · 10³', '1,2 · 10⁸'], correct: 1,
    explanation: 'Мантиси множимо, показники додаємо: 12 · 10³ = 1,2 · 10⁴.',
  },
  {
    id: 'quotient', level: 'sufficient', xp: 8,
    question: 'Обчисли (2,4 · 10⁻⁵) / (6 · 10⁻²).',
    options: ['4 · 10⁻³', '4 · 10⁻⁸', '0,4 · 10⁻³', '4 · 10⁻⁴'], correct: 3,
    explanation: 'Мантиси ділимо, показники віднімаємо: 0,4 · 10⁻³ = 4 · 10⁻⁴.',
  },
  {
    id: 'size-ratio', level: 'high', xp: 10,
    question: 'У скільки разів 1,5 · 10⁻⁴ м більше за 3 · 10⁻⁷ м?',
    options: ['5 · 10²', '5 · 10³', '2 · 10²', '5 · 10⁻²'], correct: 0,
    explanation: 'Відношення дорівнює (1,5 / 3) · 10³ = 5 · 10².',
  },
  {
    id: 'total-mass', level: 'high', xp: 12,
    question: 'Маса однієї частинки дорівнює 4 · 10⁻⁹ г. Знайди масу 3 · 10⁶ таких частинок у кілограмах.',
    options: ['1,2 · 10⁻² кг', '1,2 · 10⁻⁶ кг', '1,2 · 10⁻⁵ кг', '1,2 · 10⁻⁸ кг'], correct: 2,
    explanation: 'Маса всіх частинок дорівнює 12 · 10⁻³ г = 1,2 · 10⁻² г = 1,2 · 10⁻⁵ кг.',
  },
]

export const MAX_XP = recallQuestions.length * 5 + identifiers.length * 4 + presets.length * 5
  + practice.reduce((total, task) => total + task.xp, 0)

export const ranks = [
  { min: 90, title: 'Експерт зі степенів', level: 'Високий', comment: 'Ти впевнено працюєш зі стандартним виглядом числа й розв’язуєш складні задачі.' },
  { min: 60, title: 'Досвідчений дослідник', level: 'Достатній', comment: 'Ти добре визначаєш порядок числа. Потренуйся застосовувати стандартний вигляд у складніших задачах.' },
  { min: 30, title: 'Допитливий дослідник', level: 'Середній', comment: 'Основи вже засвоєно. Повернися до симулятора, щоб закріпити зв’язок між напрямом зсуву коми та знаком показника.' },
  { min: 0, title: 'Дослідник-початківець', level: 'Початковий', comment: 'Почни з повторення степенів числа 10 і потренуйся визначати мантису та порядок числа.' },
]
