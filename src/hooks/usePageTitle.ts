import { useEffect } from 'react'
import { APP_NAME } from '../utils/appName'

/** Sets the browser tab title, for example "Recipes | Recipe Collection". */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === APP_NAME ? APP_NAME : `${title} | ${APP_NAME}`
  }, [title])
}
