import { useEffect, useState } from 'react'

/** Reactive media-query hook. Defaults to false during SSR/first paint. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/** True on coarse-pointer / narrow viewports where heavy effects should degrade. */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 768px)')
}
