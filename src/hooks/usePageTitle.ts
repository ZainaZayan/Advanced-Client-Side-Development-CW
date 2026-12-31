import { useEffect } from 'react'

const APP_NAME = 'Recipe Collection'

/** Sets the browser tab title, for example "Recipes | Recipe Collection". */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === APP_NAME ? APP_NAME : `${title} | ${APP_NAME}`
  }, [title])
}
