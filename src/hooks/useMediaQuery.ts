import { useEffect, useState } from 'react'

/**
 * Reactive media-query hook. The initial value is read synchronously from
 * `matchMedia` so the very first render already matches the viewport. This
 * avoids a false→true flip that would remount layout-sensitive subtrees
 * (e.g. the GSAP-pinned LayersScroll) and crash React's reconciler with a
 * `removeChild` error.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )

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
