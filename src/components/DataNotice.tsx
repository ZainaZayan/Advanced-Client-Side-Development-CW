import { useState } from 'react'

function DataNotice() {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  return (
    <aside className="data-notice" aria-label="About your changes">
      <div className="container d-flex align-items-center justify-content-between gap-3 py-2">
        <p className="mb-0">
          This is a demonstration. Recipes you add, edit or delete are lost when you refresh the page.
        </p>
        <button
          type="button"
          className="btn-close flex-shrink-0"
          aria-label="Close notice"
          onClick={() => setVisible(false)}
        />
      </div>
    </aside>
  )
}

export default DataNotice
