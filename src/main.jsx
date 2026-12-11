import { useEffect, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Contents from './Contents'
import ReciprocalLesson from './ReciprocalLesson'
import './styles.css'

const lessons = [
    { path: '/standard-number-form', title: 'Стандартний вигляд числа', Page: App },
    { path: '/reciprocal-function', title: 'Функція y = k/x, її графік і властивості', Page: ReciprocalLesson },
]

const previousPath = window.location.pathname.replace(/\/$/, '')
if (lessons.some(lesson => lesson.path === previousPath)) {
    window.history.replaceState(window.history.state, '', `/#${previousPath}`)
}

function subscribeToHashChange(update) {
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
}

function getRoute() {
    return window.location.hash.slice(1)
}

function Site() {
    const route = useSyncExternalStore(subscribeToHashChange, getRoute)
    const activeLesson = lessons.find(lesson => lesson.path === route)

    useEffect(() => {
        document.title = activeLesson?.title ?? 'Зміст'
        window.scrollTo(0, 0)
    }, [activeLesson])

    return (
        <>
            {!activeLesson && <Contents lessons={lessons} />}
            {lessons.map(({ path, Page }) => (
                <div key={path} hidden={route !== path}>
                    <Page />
                </div>
            ))}
        </>
    )
}

createRoot(document.getElementById('root')).render(<Site />)
