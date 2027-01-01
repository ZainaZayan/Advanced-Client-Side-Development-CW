import { APP_NAME } from '../utils/appName'

function Footer() {
  return (
    <footer className="app-footer mt-auto">
      <div className="container">
        <p className="mb-0">
          {APP_NAME}. Built with React and TypeScript for the 5COSC026W coursework.
        </p>
      </div>
    </footer>
  )
}

export default Footer
