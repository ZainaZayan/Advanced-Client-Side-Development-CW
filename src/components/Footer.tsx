import { APP_NAME } from '../utils/appName'

function Footer() {
  return (
    <footer className="app-footer mt-auto">
      <div className="container">
        <p className="mb-0">{APP_NAME}: good food, one pinch at a time.</p>
      </div>
    </footer>
  )
}

export default Footer
