import { useEffect } from 'react'
import { APP_NAME } from '../utils/appName'

// sets the name on the browser tab, like "Recipes | Pinch & Simmer"
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === APP_NAME ? APP_NAME : `${title} | ${APP_NAME}`
  }, [title])
}
