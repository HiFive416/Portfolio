import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

function useScrollToTop() {
    const { key, state, pathname, search } = useLocation()
    const previous = useRef({ pathname, search })

    useEffect(() => {
        const searchOnly = previous.current.pathname === pathname && previous.current.search !== search
        previous.current = { pathname, search }
        const navigationState = state as { scrollTo?: unknown } | null
        if (searchOnly || typeof navigationState?.scrollTo === 'string') return
        window.scrollTo({ top: 0, behavior: 'auto' })
    }, [key, state, pathname, search])
}

export default useScrollToTop
