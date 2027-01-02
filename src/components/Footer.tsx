import { APP_NAME } from '../utils/appName'

function Footer() {
  return (
    <footer className="app-footer mt-auto">
      <div className="container">
        <p className="app-name mb-0">{APP_NAME}</p>
      </div>
    </footer>
  )
}

export default Footer
