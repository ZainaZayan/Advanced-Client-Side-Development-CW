import type { ReactNode } from 'react'
import { usePageTitle } from '../hooks/usePageTitle'

interface PageHeaderProps {
  title: string
  description?: string
  /** Links or buttons shown below the text. */
  children?: ReactNode
}

function PageHeader({ title, description, children }: PageHeaderProps) {
  usePageTitle(title)

  return (
    <div className="mb-4">
      <h1>{title}</h1>
      {description && <p className="lead">{description}</p>}
      {children}
    </div>
  )
}

export default PageHeader
