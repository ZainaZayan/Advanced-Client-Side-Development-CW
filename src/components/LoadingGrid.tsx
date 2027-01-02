const SHAPES = [1, 2, 3, 4]

// grey shapes the same size as the recipes, so the page doesnt jump when they load
function LoadingGrid() {
  return (
    <div role="status">
      <span className="visually-hidden">Loading recipes…</span>
      <div className="row row-cols-2 row-cols-md-4 recipe-grid" aria-hidden="true">
        {SHAPES.map((shape) => (
          <div key={shape} className="col">
            <div className="loading-photo" />
            <div className="loading-text" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default LoadingGrid
