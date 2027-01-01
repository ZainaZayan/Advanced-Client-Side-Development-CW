import { useState } from 'react'

// tells people their changes wont be saved, they can close it
function DataNotice() {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  return (
    <aside className="data-notice" aria-label="About your changes">
      <div className="container d-flex align-items-center justify-content-between gap-3 py-2">
        <p className="mb-0">
          Heads up: favourites and recipe changes are lost when you refresh the page.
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
