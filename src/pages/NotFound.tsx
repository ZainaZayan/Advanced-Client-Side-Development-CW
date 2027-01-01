import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      description="There is no page at this address. It may have been typed incorrectly."
    >
      <Link className="btn btn-primary" to="/">
        Go to the home page
      </Link>
    </PageHeader>
  )
}

export default NotFound
