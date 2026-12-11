import { useEffect, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Contents from './Contents'
import './styles.css'

const lessonPath = '/standard-number-form'
const lessonHash = `#${lessonPath}`
const lessonHref = `/${lessonHash}`

// Keep old lesson bookmarks on the canonical SPA URL.
if (window.location.pathname.replace(/\/$/, '') === lessonPath) {
    window.history.replaceState(window.history.state, '', lessonHref)
}

function subscribeToHashChange(update) {
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
}

function isLessonRoute() {
    return window.location.hash === lessonHash
}

function Site() {
    const showLesson = useSyncExternalStore(subscribeToHashChange, isLessonRoute)

    useEffect(() => {
        document.title = showLesson ? 'Стандартний вигляд числа' : 'Зміст'
        window.scrollTo(0, 0)
    }, [showLesson])

    return (
        <>
            {!showLesson && <Contents lessonHref={lessonHref} />}
            <div hidden={!showLesson}>
                <App />
            </div>
        </>
    )
}

createRoot(document.getElementById('root')).render(<Site />)
